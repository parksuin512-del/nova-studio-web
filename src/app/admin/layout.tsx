import type { Metadata } from "next";
import Link from "next/link";
import { getAdmin } from "@/lib/access";

export const metadata: Metadata = {
  title: "문의 관리 | 노바스튜디오",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const who = await getAdmin();
  if (!who) {
    return (
      <main className="admin admin-denied">
        <h1>접근 권한이 없습니다</h1>
        <p>관리자 계정으로 로그인한 뒤 다시 열어주세요.</p>
        <Link href="/">홈페이지로</Link>
      </main>
    );
  }
  return (
    <div className="admin">
      <header className="admin-top">
        <Link href="/admin" className="admin-brand">
          NOVA <span>문의 관리</span>
        </Link>
        <span className="admin-who">{who === "local-dev" ? "로컬 테스트" : who}</span>
      </header>
      {children}
    </div>
  );
}
