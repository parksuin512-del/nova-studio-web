import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/access";
import { getInquiry } from "@/lib/admin-db";
import { formatKST, formatPhone, STATUSES } from "@/lib/inquiry";
import { removeInquiry, saveMemo, setStatus } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminDetail({ params }: PageProps<"/admin/[id]">) {
  if (!(await getAdmin())) return null;
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const it = await getInquiry(id);
  if (!it) notFound();

  const rows: [string, string][] = [
    ["접수 일시", formatKST(it.created_at)],
    ["이름 / 담당자", it.name],
    ["회사 / 채널", it.company || "-"],
    ["연락처", formatPhone(it.phone)],
    ["이메일", it.email || "-"],
    ["희망 패키지", it.plan || "-"],
    ["필요한 서비스", it.services.join(", ") || "-"],
    ["희망 수량", it.quantity || "-"],
    ["예상 예산", it.budget || "-"],
    ["알림 메일", { sent: "발송됨", failed: "실패", skipped: "설정 누락으로 안 보냄" }[it.notify] ?? "기록 없음"],
  ];

  return (
    <main className="admin-main admin-detail">
      <Link href="/admin" className="admin-back">
        ← 목록으로
      </Link>
      <h1>
        #{it.id} {it.name}
        {it.company && <small> · {it.company}</small>}
      </h1>
      <div className="admin-cols">
        <section>
          <dl className="admin-dl">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h2>문의 내용</h2>
          <p className="admin-msg">{it.message || "(내용 없음)"}</p>
          <div className="admin-quick">
            <a className="btn btn--line" href={`tel:${it.phone}`}>
              전화 걸기
            </a>
            {it.email && (
              <a className="btn btn--line" href={`mailto:${it.email}`}>
                메일 쓰기
              </a>
            )}
          </div>
        </section>
        <aside>
          <form action={setStatus} className="admin-box">
            <input type="hidden" name="id" value={it.id} />
            <label htmlFor="st">상담 상태</label>
            <select id="st" name="status" defaultValue={it.status}>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button className="btn btn--blue" type="submit">
              상태 저장
            </button>
          </form>
          <form action={saveMemo} className="admin-box">
            <input type="hidden" name="id" value={it.id} />
            <label htmlFor="memo">관리자 메모</label>
            <textarea id="memo" name="memo" defaultValue={it.memo} rows={6} placeholder="통화 내용, 견적, 다음 연락 일정 등" />
            <button className="btn btn--blue" type="submit">
              메모 저장
            </button>
            {it.updated_at && <small>마지막 수정 {formatKST(it.updated_at)}</small>}
          </form>
          <form action={removeInquiry} className="admin-box admin-del">
            <input type="hidden" name="id" value={it.id} />
            <label className="admin-check">
              <input type="checkbox" name="confirm" value="yes" required /> 이 문의를 삭제합니다 (되돌릴 수 없음)
            </label>
            <button className="btn btn--line" type="submit">
              삭제
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}
