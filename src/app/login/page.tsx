import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/auth/AuthForms";
import { currentUser } from "@/lib/auth";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "로그인 | 노바스튜디오",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const u = await currentUser();
  if (u) redirect(u.must_change ? "/account/password" : u.role === "admin" ? "/admin" : "/client");
  return (
    <main className="pl-wrap">
      <div className="pl-card">
        <Link href="/" className="pl-logo" aria-label="노바스튜디오 홈">
          <Logo alt="NOVA" />
        </Link>
        <p className="idx">
          <b>/</b>Client Login
        </p>
        <h1 className="pl-title">노바스튜디오 로그인</h1>
        <p className="pl-sub">전달받은 계정으로 로그인하면 우리 업체 영상 현황을 볼 수 있어요.</p>
        <LoginForm />
        <p className="pl-help">
          비밀번호를 잊으셨나요?{" "}
          {site.kakaoUrl ? (
            <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer">
              카카오톡으로 담당자에게 알려주세요.
            </a>
          ) : (
            "담당자에게 알려주세요."
          )}
        </p>
      </div>
    </main>
  );
}
