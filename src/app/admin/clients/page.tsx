import Link from "next/link";
import { getAdmin } from "@/lib/access";
import { listClients } from "@/lib/portal-db";
import { formatKST } from "@/lib/inquiry";
import { CreateClientForm } from "@/components/admin/PortalForms";

export const dynamic = "force-dynamic";

export default async function ClientsPage({ searchParams }: PageProps<"/admin/clients">) {
  if (!(await getAdmin())) return null;
  const sp = await searchParams;
  let clients: Awaited<ReturnType<typeof listClients>> = [];
  let dbMissing = false;
  try {
    clients = await listClients();
  } catch {
    dbMissing = true;
  }
  const now = new Date().toISOString();
  return (
    <main className="admin-main">
      {dbMissing && (
        <p className="admin-flash admin-warn" role="alert">
          고객 포털 DB 표가 아직 없습니다. Cloudflare D1 콘솔에서 0004 SQL을 먼저 실행해주세요.
        </p>
      )}
      {sp.deleted && <p className="admin-flash">고객 계정과 등록 영상을 삭제했습니다.</p>}
      <div className="admin-cols pa-cols">
        <section>
          <h1 className="pc-h2 pa-h1">고객 계정 <small>{clients.length}곳</small></h1>
          {clients.length === 0 ? (
            <p className="admin-empty">아직 만든 고객 계정이 없어요. 오른쪽에서 만들어주세요.</p>
          ) : (
            <table className="admin-table pa-table">
              <thead>
                <tr>
                  <th>업체명</th>
                  <th>아이디</th>
                  <th>영상</th>
                  <th>계약</th>
                  <th>최근 로그인</th>
                  <th>
                    <span className="sr-only">관리</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => {
                  const locked = Boolean(c.locked_until) && c.locked_until > now;
                  return (
                    <tr key={c.id}>
                      <td>
                        {c.company}
                        {locked && <span className="st st-fail">잠김</span>}
                      </td>
                      <td>{c.username}</td>
                      <td>{c.videos}</td>
                      <td>{c.contract_qty != null ? `${c.contract_qty}편` : "-"}</td>
                      <td>{c.last_login ? formatKST(c.last_login) : c.must_change ? "첫 로그인 전" : "-"}</td>
                      <td>
                        <Link href={`/admin/clients/${c.id}`}>관리 →</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
        <aside>
          <CreateClientForm />
        </aside>
      </div>
    </main>
  );
}
