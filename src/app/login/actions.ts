"use server";
import { redirect } from "next/navigation";
import { currentUser, login, logout, passwordProblem, setPassword, verifyPassword, type User } from "@/lib/auth";

export type FormState = { message?: string } | undefined;

const home = (u: Pick<User, "role" | "must_change">) => (u.must_change ? "/account/password" : u.role === "admin" ? "/admin" : "/client");

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const username = String(fd.get("username") ?? "");
  const password = String(fd.get("password") ?? "");
  if (!username.trim() || !password) return { message: "아이디와 비밀번호를 입력해주세요." };
  const r = await login(username, password.slice(0, 100));
  if (!r.ok) return { message: r.message };
  redirect(home(r.user));
}

export async function logoutAction() {
  await logout();
  redirect("/login");
}

export async function changePasswordAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const u = await currentUser();
  if (!u) redirect("/login");
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  if (!(await verifyPassword(u.id, current))) return { message: "현재 비밀번호가 맞지 않습니다." };
  const p = passwordProblem(next);
  if (p) return { message: p };
  if (next !== confirm) return { message: "새 비밀번호 두 칸이 서로 다릅니다." };
  if (next === current) return { message: "지금과 다른 비밀번호로 정해주세요." };
  await setPassword(u.id, next, false);
  // 비밀번호를 바꾸면 세션이 모두 끊기므로 새 비밀번호로 다시 로그인
  const r = await login(u.username, next);
  if (!r.ok) redirect("/login");
  redirect(home(r.user));
}
