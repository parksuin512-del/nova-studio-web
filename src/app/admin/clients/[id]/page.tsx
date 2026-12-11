import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/access";
import { getClient, listVideos } from "@/lib/portal-db";
import { formatKST } from "@/lib/inquiry";
import { fmtDate } from "@/lib/video";
import { deleteClientAction, deleteVideoAction, unlockAction, updateClientAction } from "../actions";
import { AddVideoForm, ResetPasswordForm } from "@/components/admin/PortalForms";

export const dynamic = "force-dynamic";

export default async function ClientDetail({ params }: PageProps<"/admin/clients/[id]">) {
  if (!(await getAdmin())) return null;
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const c = await getClient(id);
  if (!c) notFound();
  const videos = await listVideos(id);
  const locked = Boolean(c.locked_until) && c.locked_until > new Date().toISOString();

  return (
    <main className="admin-main admin-detail">
      <Link href="/admin/clients" className="admin-back">
        ← 고객 목록
      </Link>
      <div className="pa-head">
        <h1>
          {c.company} <small>{c.username}</small>
        </h1>
        <Link href={`/admin/clients/${id}/preview`} className="btn btn--line">
          고객 화면 미리보기 →
        </Link>
      </div>
      <div className="admin-cols">
        <section>
          <h2>등록 영상 {videos.length}편</h2>
          {videos.length === 0 ? (
            <p className="admin-empty">아직 등록한 영상이 없어요.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>업로드일</th>
                  <th>제목</th>
                  <th>채널</th>
                  <th>
                    <span className="sr-only">삭제</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {videos.map((v) => (
                  <tr key={v.id}>
                    <td>{fmtDate(v.uploaded_at)}</td>
                    <td>
                      <a href={v.url} target="_blank" rel="noopener noreferrer">
                        {v.title || v.url.replace(/^https:\/\/(www\.)?/, "").slice(0, 40)}
                      </a>
                    </td>
                    <td>{v.channel}</td>
                    <td>
                      <form action={deleteVideoAction} className="inline-form">
                        <input type="hidden" name="id" value={v.id} />
                        <input type="hidden" name="user_id" value={id} />
                        <button type="submit" className="link-btn pa-del">
                          삭제
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h2>영상 등록</h2>
          <div className="pa-box">
            <AddVideoForm userId={id} />
          </div>
        </section>

        <aside>
          <h2>고객 정보</h2>
          <form action={updateClientAction} className="admin-box">
            <input type="hidden" name="id" value={id} />
            <label htmlFor="e-company">업체명</label>
            <input id="e-company" name="company" defaultValue={c.company} maxLength={60} required className="pa-input" />
            <label htmlFor="e-qty">계약 수량 (비우면 고객 화면에서 숨김)</label>
            <input id="e-qty" name="contract_qty" inputMode="numeric" defaultValue={c.contract_qty ?? ""} maxLength={4} className="pa-input" />
            <label htmlFor="e-next">다음 업로드 예정 (비우면 숨김)</label>
            <input id="e-next" name="next_upload" type="date" defaultValue={c.next_upload} className="pa-input" />
            <button type="submit" className="btn btn--blue">
              저장
            </button>
          </form>

          <h2>계정</h2>
          <div className="admin-box">
            <small>
              만든 날 {formatKST(c.created_at)} · 최근 로그인 {c.last_login ? formatKST(c.last_login) : "없음"}
              {c.must_change ? " · 첫 로그인 전(임시 비밀번호)" : ""}
            </small>
            {locked && (
              <form action={unlockAction}>
                <input type="hidden" name="id" value={id} />
                <p className="admin-flash admin-warn">비밀번호를 5번 틀려서 잠겨 있어요.</p>
                <button type="submit" className="btn btn--line">
                  잠금 풀기
                </button>
              </form>
            )}
            <ResetPasswordForm id={id} />
          </div>

          <h2>계정 삭제</h2>
          <form action={deleteClientAction} className="admin-box">
            <input type="hidden" name="id" value={id} />
            <label className="admin-check">
              <input type="checkbox" name="confirm" value="yes" required />
              <span>이 고객 계정과 등록 영상 {videos.length}편을 삭제합니다. 되돌릴 수 없어요.</span>
            </label>
            <button type="submit" className="btn btn--line pa-danger">
              계정 삭제
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}
