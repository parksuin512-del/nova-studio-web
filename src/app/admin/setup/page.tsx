import { redirect } from "next/navigation";
import { getAccessEmail } from "@/lib/access";
import { adminCount } from "@/lib/auth";
import { SetupForm } from "@/components/admin/PortalForms";

export const dynamic = "force-dynamic";

// 첫 관리자 계정 만들기: Cloudflare 로그인 상태이고 관리자 계정이 하나도 없을 때만 열림
export default async function AdminSetup() {
  const [email, n] = await Promise.all([getAccessEmail(), adminCount()]);
  if (n > 0) redirect("/admin");
  return (
    <main className="admin-main">
      <div className="pl-card pa-setup">
        <p className="idx">
          <b>/</b>Admin setup
        </p>
        <h1 className="pl-title">관리자 계정 만들기</h1>
        {n < 0 ? (
          <p className="pl-err">고객 포털 DB 표가 아직 없습니다. Cloudflare D1 콘솔에서 0004 SQL을 먼저 실행해주세요.</p>
        ) : !email ? (
          <p className="pl-err">Cloudflare 관리자 로그인으로 들어온 상태에서만 만들 수 있어요.</p>
        ) : (
          <>
            <p className="pl-sub">
              앞으로 /login 에서 이 아이디로 들어옵니다. 만들고 나면 이 화면은 다시 열리지 않아요.
            </p>
            <SetupForm />
          </>
        )}
      </div>
    </main>
  );
}
