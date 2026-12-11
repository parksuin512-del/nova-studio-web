// 문의 접수 API: 서버 검증 → 스팸 확인(Turnstile) → 중복·횟수 제한 → D1 저장 → 알림 메일
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { formatPhone, parseInquiry, sha256, type InquiryInput } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

async function verifyTurnstile(secret: string, token: string, ip: string) {
  const fd = new FormData();
  fd.append("secret", secret);
  fd.append("response", token);
  if (ip) fd.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: fd });
  if (!res.ok) return false;
  const out = (await res.json()) as { success?: boolean };
  return out.success === true;
}

type NotifyResult = "sent" | "failed" | "skipped";

async function notify(env: CloudflareEnv, id: number, d: InquiryInput): Promise<NotifyResult> {
  if (!env.RESEND_API_KEY || !env.NOTIFY_EMAIL) {
    console.warn(`알림 메일 건너뜀 #${id}: ${!env.RESEND_API_KEY ? "RESEND_API_KEY 없음" : "NOTIFY_EMAIL 없음"}`);
    return "skipped";
  }
  const lines = [
    `새 문의가 접수됐습니다. (#${id})`,
    "",
    `이름: ${d.name}`,
    `회사/채널: ${d.company || "-"}`,
    `연락처: ${formatPhone(d.phone)}`,
    `이메일: ${d.email || "-"}`,
    `희망 패키지: ${d.plan || "-"}`,
    `서비스: ${d.services.join(", ") || "-"}`,
    `수량: ${d.quantity || "-"} / 예산: ${d.budget || "-"}`,
    "",
    d.message || "(내용 없음)",
    "",
    "관리자 페이지에서 상태를 관리하세요: /admin",
  ];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "노바스튜디오 홈페이지 <onboarding@resend.dev>",
      to: [env.NOTIFY_EMAIL],
      subject: `[홈페이지 문의] ${d.company || d.name} 님`,
      text: lines.join("\n"),
    }),
  });
  // 개인정보가 로그에 남지 않도록 번호와 상태 코드만 기록
  if (!res.ok) {
    // Resend 오류 문구에 메일 주소가 섞일 수 있어 가린 뒤 기록
    const why = (await res.text()).replace(/[^\s@"()]+@[^\s@"()]+/g, "***").slice(0, 300);
    console.error(`알림 메일 실패 #${id} status=${res.status} ${why}`);
    return "failed";
  }
  console.log(`알림 메일 발송 완료 #${id}`);
  return "sent";
}

export async function POST(req: Request) {
  const { env } = await getCloudflareContext({ async: true });

  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "요청 형식이 올바르지 않습니다." }, 400);
  }

  // 봇이 채우는 숨은 칸: 채워져 있으면 성공처럼 응답하고 저장하지 않음
  if (String(raw.website ?? "")) return json({ ok: true });

  const { data, errors } = parseInquiry(raw);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 422);

  const ip = req.headers.get("cf-connecting-ip") ?? "";

  // 스팸 방지: 비밀키가 설정된 환경에서는 반드시 통과해야 함
  if (!env.TURNSTILE_SECRET_KEY) console.warn("스팸 검사 건너뜀: TURNSTILE_SECRET_KEY 없음");
  if (env.TURNSTILE_SECRET_KEY) {
    const token = String(raw.turnstile ?? "");
    if (!token || !(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, token, ip))) {
      return json({ ok: false, message: "스팸 방지 확인에 실패했습니다. 잠시 후 다시 시도해주세요." }, 403);
    }
  }

  const dedup = await sha256(`${data.phone}|${data.message}`);
  const ipHash = ip ? await sha256(`nova|${ip}`) : "";

  // 같은 연락처·내용이 10분 안에 다시 오면 새로 저장하지 않음
  const dup = await env.DB.prepare(
    "SELECT id FROM inquiries WHERE dedup_key = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%SZ','now','-10 minutes') LIMIT 1",
  )
    .bind(dedup)
    .first<{ id: number }>();
  if (dup) return json({ ok: true, duplicate: true });

  // 같은 IP 에서 1시간에 20건 넘게 오면 제한 (통신사 공용 IP 고려해 5→20, 노바 승인 2026-12-11)
  if (ipHash) {
    const cnt = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM inquiries WHERE ip_hash = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%SZ','now','-1 hour')",
    )
      .bind(ipHash)
      .first<{ n: number }>();
    if ((cnt?.n ?? 0) >= 20) {
      return json({ ok: false, message: "짧은 시간에 문의가 많이 접수됐습니다. 잠시 후 다시 시도해주세요." }, 429);
    }
  }

  const row = await env.DB.prepare(
    `INSERT INTO inquiries (name, company, phone, email, services, quantity, budget, message, dedup_key, ip_hash)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
  )
    .bind(data.name, data.company, data.phone, data.email, JSON.stringify(data.services), data.quantity, data.budget, data.message, dedup, ipHash)
    .first<{ id: number }>();

  if (!row) return json({ ok: false, message: "접수 중 문제가 생겼습니다. 잠시 후 다시 시도해주세요." }, 500);

  // 희망 패키지는 따로 기록: DB에 plan 칸이 아직 없어도 문의 접수는 실패하지 않게
  if (data.plan) {
    try {
      await env.DB.prepare("UPDATE inquiries SET plan = ? WHERE id = ?").bind(data.plan, row.id).run();
    } catch {
      console.error(`희망 패키지 기록 실패 #${row.id} (plan 칸 확인 필요)`);
    }
  }

  // 응답 전에 메일까지 처리 (백그라운드 처리 시 중간에 끊기는 경우를 배제). 메일이 실패해도 접수는 성공
  let result: NotifyResult = "failed";
  try {
    result = await notify(env, row.id, data);
  } catch (e) {
    console.error(`알림 메일 오류 #${row.id}: ${e instanceof Error ? e.message : String(e)}`);
  }
  // 결과 기록은 실패해도 접수에 영향 없음
  try {
    await env.DB.prepare("UPDATE inquiries SET notify = ? WHERE id = ?").bind(result, row.id).run();
  } catch {
    console.error(`알림 결과 기록 실패 #${row.id}`);
  }
  return json({ ok: true });
}
