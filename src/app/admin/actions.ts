"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/access";
import { deleteInquiries, deleteInquiry, isStatus, updateInquiry } from "@/lib/admin-db";

async function requireAdmin() {
  const who = await getAdmin();
  if (!who) throw new Error("권한이 없습니다.");
}

function idOf(fd: FormData) {
  const id = Number(fd.get("id"));
  if (!Number.isInteger(id) || id <= 0) throw new Error("잘못된 요청입니다.");
  return id;
}

export async function setStatus(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  const status = fd.get("status");
  if (!isStatus(status)) throw new Error("잘못된 상태 값입니다.");
  await updateInquiry(id, { status });
  revalidatePath("/admin");
  revalidatePath(`/admin/${id}`);
}

export async function saveMemo(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  await updateInquiry(id, { memo: String(fd.get("memo") ?? "") });
  revalidatePath(`/admin/${id}`);
}

export async function removeInquiry(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  if (fd.get("confirm") !== "yes") throw new Error("삭제 확인에 체크해주세요.");
  await deleteInquiry(id);
  revalidatePath("/admin");
  redirect("/admin?deleted=1");
}

/** 목록에서 체크한 문의 일괄 삭제 (관리자만) */
const MAX_BULK = 100;
export async function removeInquiries(fd: FormData) {
  await requireAdmin();
  const ids = [...new Set(fd.getAll("ids").map(Number))];
  if (ids.length === 0) throw new Error("삭제할 문의를 선택해주세요.");
  if (ids.length > MAX_BULK) throw new Error(`한 번에 ${MAX_BULK}건까지 삭제할 수 있습니다.`);
  if (!ids.every((id) => Number.isInteger(id) && id > 0)) throw new Error("잘못된 요청입니다.");
  const n = await deleteInquiries(ids);
  revalidatePath("/admin");
  // 보던 검색 조건은 유지
  const back = new URLSearchParams();
  const q = String(fd.get("q") ?? "").slice(0, 50);
  const status = fd.get("status");
  if (q) back.set("q", q);
  if (isStatus(status)) back.set("status", status);
  back.set("deleted", String(n));
  redirect(`/admin?${back}`);
}
