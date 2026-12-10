import Link from "next/link";
import { getAdmin } from "@/lib/access";
import { getCounts, listInquiries, PAGE_SIZE } from "@/lib/admin-db";
import { formatKST, formatPhone, STATUSES } from "@/lib/inquiry";

export const dynamic = "force-dynamic";

export default async function AdminList({ searchParams }: PageProps<"/admin">) {
  if (!(await getAdmin())) return null; // 레이아웃에서 안내 표시
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const page = Number(sp.page) || 1;
  const [{ items, total }, counts] = await Promise.all([listInquiries({ q, status, page }), getCounts()]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const qs = (p: Record<string, string | number>) => {
    const u = new URLSearchParams();
    const all = { q, status, ...p };
    Object.entries(all).forEach(([k, v]) => v && u.set(k, String(v)));
    const s = u.toString();
    return s ? `/admin?${s}` : "/admin";
  };

  return (
    <main className="admin-main">
      {sp.deleted && <p className="admin-flash">문의를 삭제했습니다.</p>}
      <section className="admin-stats" aria-label="문의 현황">
        <div>
          <small>전체</small>
          <b>{counts.total}</b>
        </div>
        <div className="is-new">
          <small>신규</small>
          <b>{counts.by["신규"]}</b>
        </div>
        <div>
          <small>오늘 접수</small>
          <b>{counts.today}</b>
        </div>
        <div>
          <small>상담 중</small>
          <b>{counts.by["상담 중"]}</b>
        </div>
        <div>
          <small>계약 완료</small>
          <b>{counts.by["계약 완료"]}</b>
        </div>
      </section>

      <form className="admin-filter" action="/admin">
        <input name="q" defaultValue={q} placeholder="이름, 회사, 연락처, 내용 검색" aria-label="검색어" />
        <select name="status" defaultValue={status} aria-label="상태">
          <option value="">전체 상태</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="btn btn--blue" type="submit">
          검색
        </button>
        <a className="btn btn--line" href={`/admin/export${qs({}).replace("/admin", "")}`}>
          CSV 내려받기
        </a>
      </form>

      <p className="admin-count">
        {q || status ? "검색 결과" : "전체"} {total}건
      </p>

      {items.length === 0 ? (
        <p className="admin-empty">문의가 없습니다.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">접수 일시</th>
              <th scope="col">상태</th>
              <th scope="col">이름</th>
              <th scope="col">회사/채널</th>
              <th scope="col">연락처</th>
              <th scope="col">서비스</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id}>
                <td>
                  <Link href={`/admin/${it.id}`}>{formatKST(it.created_at)}</Link>
                </td>
                <td>
                  <span className={`st st-${STATUSES.indexOf(it.status)}`}>{it.status}</span>
                </td>
                <td>
                  <Link href={`/admin/${it.id}`}>{it.name}</Link>
                </td>
                <td>{it.company || "-"}</td>
                <td>{formatPhone(it.phone)}</td>
                <td>{it.services.join(", ") || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {pages > 1 && (
        <nav className="admin-pages" aria-label="페이지">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={qs({ page: p })} aria-current={p === page ? "page" : undefined}>
              {p}
            </Link>
          ))}
        </nav>
      )}
    </main>
  );
}
