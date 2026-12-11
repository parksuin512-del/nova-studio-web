import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/access";
import { adminCount, currentUser } from "@/lib/auth";
import { logoutAction } from "@/app/login/actions";
import { AdminTabs } from "@/components/admin/AdminTabs";

export const metadata: Metadata = {
  title: "관리자 | 노바스튜디오",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const [who, me] = await Promise.all([getAdmin(), currentUser()]);
  if (!who) {
    // 고객 계정이면 고객 화면으로, 아니면 로그인으로
    redirect(me?.role === "client" ? "/client" : "/login");
  }
  if (me?.role === "admin" && me.must_change) redirect("/account/password");
  // Cloudflare 로그인으로 들어왔고 아직 자체 관리자 계정이 없으면 만들기 안내
  const needSetup = !me && (await adminCount()) === 0;

  return (
    <div className="admin">
      <header className="admin-top">
        <Link href="/admin" className="admin-brand">
          NOVA <span>관리자</span>
        </Link>
        <AdminTabs />
        <span className="admin-who">
          {who === "local-dev" ? "로컬 테스트" : who}
          {me && (
            <>
              {" "}
              · <Link href="/account/password">비밀번호 변경</Link> ·{" "}
              <form action={logoutAction} className="inline-form">
                <button type="submit" className="link-btn">
                  로그아웃
                </button>
              </form>
            </>
          )}
        </span>
      </header>
      {needSetup && (
        <p className="admin-flash admin-warn admin-setup-note">
          아직 노바스튜디오 관리자 계정이 없습니다. <Link href="/admin/setup">관리자 계정 만들기 →</Link>
        </p>
      )}
      {children}
    </div>
  );
}
