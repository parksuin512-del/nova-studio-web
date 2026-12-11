"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAccessEmail, getAdmin } from "@/lib/access";
import { adminCount, hashPassword, passwordProblem, setPassword, tempPassword, usernameProblem } from "@/lib/auth";
import { addVideo, createUser, deleteClient, deleteVideo, getClient, unlockUser, updateClient, usernameTaken } from "@/lib/portal-db";
import { isDate, safeUrl, VIDEO_CHANNELS } from "@/lib/video";

export type AdminFormState = { message?: string; ok?: boolean; username?: string; temp?: string } | undefined;

async function requireAdmin() {
  if (!(await getAdmin())) throw new Error("권한이 없습니다.");
}

const str = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);
function qtyOf(fd: FormData): number | null | "bad" {
  const raw = str(fd, "contract_qty", 6);
  if (!raw) return null;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 && n <= 9999 ? n : "bad";
}
function idOf(fd: FormData, k = "id") {
  const id = Number(fd.get(k));
  if (!Number.isInteger(id) || id <= 0) throw new Error("잘못된 요청입니다.");
  return id;
}

/** 첫 관리자 계정: Cloudflare Access 로 인증된 상태 + 관리자 계정이 하나도 없을 때만 */
export async function setupAdminAction(_p: AdminFormState, fd: FormData): Promise<AdminFormState> {
  if (!(await getAccessEmail())) return { message: "Cloudflare 관리자 로그인 상태에서만 만들 수 있습니다." };
  if ((await adminCount()) !== 0) return { message: "이미 관리자 계정이 있습니다." };
  const username = str(fd, "username", 30).toLowerCase();
  const pw = String(fd.get("password") ?? "");
  const up = usernameProblem(username);
  if (up) return { message: up };
  const pp = passwordProblem(pw);
  if (pp) return { message: pp };
  if (pw !== String(fd.get("confirm") ?? "")) return { message: "비밀번호 두 칸이 서로 다릅니다." };
  await createUser({ username, pwHash: await hashPassword(pw), role: "admin", company: "노바스튜디오", contractQty: null, nextUpload: "", mustChange: false });
  redirect("/login");
}

export async function createClientAction(_p: AdminFormState, fd: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const username = str(fd, "username", 30).toLowerCase();
  const company = str(fd, "company", 60);
  const qty = qtyOf(fd);
  const next = str(fd, "next_upload", 10);
  const up = usernameProblem(username);
  if (up) return { message: up };
  if (!company) return { message: "업체명을 적어주세요." };
  if (qty === "bad") return { message: "계약 수량은 숫자로 적어주세요." };
  if (next && !isDate(next)) return { message: "다음 업로드 예정일을 확인해주세요." };
  if (await usernameTaken(username)) return { message: "이미 쓰고 있는 아이디입니다." };
  const temp = tempPassword();
  await createUser({ username, pwHash: await hashPassword(temp), role: "client", company, contractQty: qty, nextUpload: next, mustChange: true });
  revalidatePath("/admin/clients");
  return { ok: true, username, temp };
}

export async function updateClientAction(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  const qty = qtyOf(fd);
  const next = str(fd, "next_upload", 10);
  const company = str(fd, "company", 60);
  if (!company || qty === "bad" || (next && !isDate(next))) throw new Error("입력값을 확인해주세요.");
  await updateClient(id, { company, contractQty: qty, nextUpload: next });
  revalidatePath(`/admin/clients/${id}`);
  revalidatePath("/admin/clients");
}

export async function resetPasswordAction(_p: AdminFormState, fd: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const id = idOf(fd);
  const c = await getClient(id);
  if (!c) return { message: "고객을 찾을 수 없습니다." };
  const temp = tempPassword();
  await setPassword(id, temp, true);
  return { ok: true, username: c.username, temp };
}

export async function unlockAction(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  await unlockUser(id);
  revalidatePath(`/admin/clients/${id}`);
}

export async function deleteClientAction(fd: FormData) {
  await requireAdmin();
  const id = idOf(fd);
  if (fd.get("confirm") !== "yes") throw new Error("삭제 확인에 체크해주세요.");
  await deleteClient(id);
  revalidatePath("/admin/clients");
  redirect("/admin/clients?deleted=1");
}

export async function addVideoAction(_p: AdminFormState, fd: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const userId = idOf(fd, "user_id");
  const url = safeUrl(str(fd, "url", 500));
  const title = str(fd, "title", 100);
  const channel = str(fd, "channel", 20);
  const date = str(fd, "uploaded_at", 10);
  if (!url) return { message: "https:// 로 시작하는 영상 링크를 넣어주세요." };
  if (!title) return { message: "제목을 적어주세요." };
  if (!(VIDEO_CHANNELS as readonly string[]).includes(channel)) return { message: "채널을 골라주세요." };
  if (!isDate(date)) return { message: "업로드일을 확인해주세요." };
  if (!(await getClient(userId))) return { message: "고객을 찾을 수 없습니다." };
  await addVideo({ userId, title, url, channel, uploadedAt: date });
  revalidatePath(`/admin/clients/${userId}`);
  return { ok: true, message: `"${title}" 등록했어요. 고객 화면에 바로 표시됩니다.` };
}

export async function deleteVideoAction(fd: FormData) {
  await requireAdmin();
  const userId = idOf(fd, "user_id");
  await deleteVideo(idOf(fd), userId);
  revalidatePath(`/admin/clients/${userId}`);
}
