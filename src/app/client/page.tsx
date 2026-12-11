/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { listVideos } from "@/lib/portal-db";
import { fmtDate, instagramCode, instagramPermalink, kstToday, thumbOf } from "@/lib/video";
import { ReelGrid } from "@/components/portal/ReelGrid";
import { logoutAction } from "@/app/login/actions";

export const metadata: Metadata = {
  title: "우리 업체 영상 | 노바스튜디오",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

// 고객 전용: 본인 업체 영상만 보여줍니다 (세션의 user id 로만 조회)
export default async function ClientPage() {
  const u = await currentUser();
  if (!u) redirect("/login");
  if (u.role === "admin") redirect("/admin");
  if (u.must_change) redirect("/account/password");

  const videos = await listVideos(u.id);
  const ym = kstToday().slice(0, 7); // 한국 시간 기준 이번 달
  const thisMonth = videos.filter((v) => v.uploaded_at.startsWith(ym)).length;
  const remain = u.contract_qty != null ? Math.max(0, u.contract_qty - videos.length) : null;
  const newest = videos[0]?.id;
  // 인스타 릴스는 공식 미리보기로, 나머지는 썸네일 카드로
  const reels = videos.flatMap((v) => {
    const code = instagramCode(v.url);
    return code ? [{ id: v.id, title: v.title, uploaded_at: v.uploaded_at, permalink: instagramPermalink(code) }] : [];
  });
  const others = videos.filter((v) => !instagramCode(v.url));
  const stats: [string, string | number, boolean?][] = [
    ["전체 영상", videos.length],
    ["이번 달", thisMonth, true],
  ];
  if (u.contract_qty != null) stats.push(["계약 수량", u.contract_qty], ["남은 수량", remain ?? 0]);
  if (u.next_upload) stats.push(["다음 업로드 예정", fmtDate(u.next_upload).slice(5)]);

  return (
    <div className="admin">
      <header className="admin-top">
        <span className="admin-brand">
          NOVA <span>클라이언트</span>
        </span>
        <span className="admin-who">
          {u.company || u.username} · <Link href="/account/password">비밀번호 변경</Link> ·{" "}
          <form action={logoutAction} className="inline-form">
            <button type="submit" className="link-btn">
              로그아웃
            </button>
          </form>
        </span>
      </header>
      <main className="admin-main">
        <section className="pc-hello">
          <p className="idx">
            <b>/</b>Dashboard
          </p>
          <h1 className="pc-title">
            {u.company || u.username} 님, 지금까지 <em>{videos.length}편</em>이 올라갔어요.
          </h1>
        </section>
        <section className="admin-stats" aria-label="현황">
          {stats.map(([k, v, hl]) => (
            <div key={k} className={hl ? "is-new" : undefined}>
              <small>{k}</small>
              <b>{v}</b>
            </div>
          ))}
        </section>
        {videos.length === 0 && (
          <>
            <h2 className="pc-h2">업로드된 영상</h2>
            <p className="admin-empty">아직 등록된 영상이 없어요. 업로드되면 여기에 바로 표시됩니다.</p>
          </>
        )}
        {reels.length > 0 && (
          <>
            <h2 className="pc-h2">
              인스타 릴스 <small>{reels.length}편</small>
            </h2>
            <ReelGrid reels={reels} newestId={newest} />
          </>
        )}
        {others.length > 0 && (
          <>
          <h2 className="pc-h2">
            {reels.length > 0 ? "그 밖의 영상" : "업로드된 영상"} <small>{others.length}편</small>
          </h2>
          <ul className="pc-grid">
            {others.map((v) => {
              const th = thumbOf(v.url);
              return (
                <li key={v.id}>
                  <a className="pc-card" href={v.url} target="_blank" rel="noopener noreferrer">
                    <div className="pc-thumb">
                      {th ? <img src={th} alt="" loading="lazy" /> : <span className="pc-ph">{v.channel || "VIDEO"}</span>}
                      {v.id === newest && <span className="pc-new">NEW</span>}
                    </div>
                    <div className="pc-meta">
                      <b>{v.title || v.channel || "영상"}</b>
                      <span>
                        {fmtDate(v.uploaded_at)}
                        {v.channel && ` · ${v.channel}`}
                      </span>
                    </div>
                    <span className="pc-link">영상 보기 →</span>
                  </a>
                </li>
              );
            })}
          </ul>
          </>
        )}
      </main>
    </div>
  );
}
