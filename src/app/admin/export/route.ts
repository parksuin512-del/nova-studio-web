// CSV 내보내기 (엑셀에서 한글이 깨지지 않도록 BOM 포함)
import { getAdmin } from "@/lib/access";
import { allForExport } from "@/lib/admin-db";
import { formatKST, formatPhone } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

// 엑셀 수식 실행 방지 + 따옴표 처리
function cell(v: string) {
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  if (!(await getAdmin())) return new Response("권한이 없습니다.", { status: 403 });
  const u = new URL(req.url);
  const items = await allForExport({ q: u.searchParams.get("q") ?? "", status: u.searchParams.get("status") ?? "" });
  const head = ["번호", "접수 일시", "상태", "이름", "회사/채널", "연락처", "이메일", "희망 패키지", "서비스", "수량", "예산", "문의 내용", "메모"];
  const lines = [head.map(cell).join(",")];
  for (const it of items) {
    lines.push(
      [String(it.id), formatKST(it.created_at), it.status, it.name, it.company, formatPhone(it.phone), it.email, it.plan, it.services.join(" / "), it.quantity, it.budget, it.message, it.memo]
        .map(cell)
        .join(","),
    );
  }
  const date = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="nova-inquiries-${date}.csv"`,
      "cache-control": "no-store",
    },
  });
}
