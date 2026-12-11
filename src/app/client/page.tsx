import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { ClientDashboard } from "@/components/portal/ClientDashboard";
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
        <ClientDashboard u={u} />
      </main>
    </div>
  );
}
