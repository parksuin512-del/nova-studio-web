import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/access";
import { getClient } from "@/lib/portal-db";
import { ClientDashboard } from "@/components/portal/ClientDashboard";

export const dynamic = "force-dynamic";

// 관리자 전용: 고객 로그인 없이 그 고객 화면을 그대로 보여줍니다 (보기만 가능)
export default async function ClientPreview({ params }: PageProps<"/admin/clients/[id]/preview">) {
  if (!(await getAdmin())) return null;
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const c = await getClient(id);
  if (!c) notFound();
  return (
    <main className="admin-main">
      <p className="admin-flash pa-preview-bar">
        <span>
          <b>고객 화면 미리보기</b> · {c.company} 님에게는 아래처럼 보여요.
        </span>
        <Link href={`/admin/clients/${id}`}>← 관리로 돌아가기</Link>
      </p>
      <ClientDashboard u={c} />
    </main>
  );
}
