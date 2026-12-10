"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/access";
import { deleteInquiry, isStatus, updateInquiry } from "@/lib/admin-db";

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
