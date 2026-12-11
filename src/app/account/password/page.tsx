import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { PasswordForm } from "@/components/auth/AuthForms";
import { currentUser } from "@/lib/auth";
import { logoutAction } from "@/app/login/actions";

export const metadata: Metadata = {
  title: "비밀번호 변경 | 노바스튜디오",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function PasswordPage() {
  const u = await currentUser();
  if (!u) redirect("/login");
  const first = u.must_change === 1;
  return (
    <main className="pl-wrap">
      <div className="pl-card">
        <span className="pl-logo">
          <Logo alt="NOVA" />
        </span>
        <p className="idx">
          <b>/</b>Password
        </p>
        <h1 className="pl-title">{first ? "처음 오셨네요, 비밀번호를 바꿔주세요" : "비밀번호 변경"}</h1>
        <p className="pl-sub">
          {first ? "전달받은 임시 비밀번호 대신 본인만 아는 비밀번호로 바꿔야 이용할 수 있어요." : "바꾸면 다른 기기의 로그인은 모두 끊어집니다."}
        </p>
        <PasswordForm first={first} />
        <form action={logoutAction} className="pl-help">
          {first ? "지금 바꾸기 어렵다면 " : ""}
          <button type="submit" className="link-btn pl-out">
            로그아웃
          </button>
        </form>
      </div>
    </main>
  );
}
