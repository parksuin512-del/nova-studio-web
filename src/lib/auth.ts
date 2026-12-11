// 자체 로그인: 비밀번호 해시(PBKDF2), 세션 쿠키, 로그인 잠금. 서버에서만 사용
import { cookies, headers } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { sha256 } from "./inquiry";

export type Role = "admin" | "client";
export type User = {
  id: number;
  username: string;
  role: Role;
  company: string;
  contract_qty: number | null;
  next_upload: string;
  must_change: number;
  failed: number;
  locked_until: string;
  last_login: string;
  created_at: string;
};

export const SESSION_COOKIE = "nova_s";
const SESSION_DAYS = 7;
// 무료 플랜 CPU 한도(10ms)를 고려한 반복 횟수. 해시에 횟수를 함께 저장해 나중에 올릴 수 있음
const ITER = 50_000;
const MAX_FAIL = 5;
const LOCK_MIN = 15;
export const USER_COLS =
  "id, username, role, company, contract_qty, next_upload, must_change, failed, locked_until, last_login, created_at";

const enc = new TextEncoder();
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u));
const unb64 = (s: string): Uint8Array<ArrayBuffer> => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const isoNow = () => new Date().toISOString();

async function derive(pw: string, salt: Uint8Array<ArrayBuffer>, iter: number) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256);
  return new Uint8Array(bits);
}

export async function hashPassword(pw: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2$${ITER}$${b64(salt)}$${b64(await derive(pw, salt, ITER))}`;
}

async function checkPassword(pw: string, stored: string) {
  const [alg, it, s, h] = stored.split("$");
  if (alg !== "pbkdf2" || !it || !s || !h) return false;
  const got = await derive(pw, unb64(s), Number(it));
  const want = unb64(h);
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got[i] ^ want[i];
  return diff === 0;
}

/** 비밀번호 규칙: 8자 이상, 영문과 숫자 포함 */
export function passwordProblem(pw: string) {
  if (pw.length < 8) return "비밀번호는 8자 이상으로 해주세요.";
  if (pw.length > 100) return "비밀번호가 너무 깁니다.";
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return "영문과 숫자를 함께 넣어주세요.";
  return null;
}

/** 아이디 규칙: 영문 소문자·숫자·-_ 4~30자 */
export function usernameProblem(u: string) {
  if (!/^[a-z0-9_-]{4,30}$/.test(u)) return "아이디는 영문 소문자·숫자·-·_ 로 4~30자입니다.";
  return null;
}

/** 임시 비밀번호 (헷갈리는 글자 제외, 영문·숫자 최소 1개씩) */
export function tempPassword() {
  const abc = "abcdefghjkmnpqrstuvwxyz";
  const num = "23456789";
  const all = abc + abc.toUpperCase() + num;
  const r = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(r.slice(0, 10), (n) => all[n % all.length]).join("") + abc[r[10] % abc.length] + num[r[11] % num.length];
}

export async function db() {
  const { env } = await getCloudflareContext({ async: true });
  return env.DB;
}

async function ipHash() {
  const ip = (await headers()).get("cf-connecting-ip") ?? "";
  return ip ? sha256(`nova-auth|${ip}`) : "";
}

export type LoginResult = { ok: true; user: User } | { ok: false; message: string };

export async function login(usernameRaw: string, pw: string): Promise<LoginResult> {
  const d = await db();
  const username = usernameRaw.trim().toLowerCase().slice(0, 30);
  const ip = await ipHash();
  const fail = "아이디 또는 비밀번호가 맞지 않습니다.";

  // 같은 IP 에서 15분간 20번 넘게 실패하면 잠시 차단
  if (ip) {
    const since = new Date(Date.now() - 15 * 60_000).toISOString();
    const r = await d
      .prepare("SELECT COUNT(*) AS n FROM auth_log WHERE ip_hash = ? AND ok = 0 AND at > ?")
      .bind(ip, since)
      .first<{ n: number }>();
    if ((r?.n ?? 0) >= 20) return { ok: false, message: "로그인 시도가 너무 많습니다. 15분 뒤 다시 시도해주세요." };
  }

  const row = await d
    .prepare(`SELECT ${USER_COLS}, pw_hash FROM users WHERE username = ?`)
    .bind(username)
    .first<User & { pw_hash: string }>();
  const log = (ok: boolean) =>
    d.prepare("INSERT INTO auth_log (username, ok, ip_hash, at) VALUES (?, ?, ?, ?)").bind(username, ok ? 1 : 0, ip, isoNow()).run();

  if (!row) {
    await hashPassword(pw); // 없는 아이디도 비슷한 시간이 걸리게
    await log(false);
    return { ok: false, message: fail };
  }
  if (row.locked_until && row.locked_until > isoNow()) {
    await log(false);
    return { ok: false, message: `비밀번호를 ${MAX_FAIL}번 틀려 잠긴 계정입니다. ${LOCK_MIN}분 뒤 다시 시도하거나 담당자에게 알려주세요.` };
  }
  if (!(await checkPassword(pw, row.pw_hash))) {
    const failed = row.failed + 1;
    const lock = failed >= MAX_FAIL ? new Date(Date.now() + LOCK_MIN * 60_000).toISOString() : "";
    await d.prepare("UPDATE users SET failed = ?, locked_until = ? WHERE id = ?").bind(lock ? 0 : failed, lock, row.id).run();
    await log(false);
    return { ok: false, message: lock ? `비밀번호를 ${MAX_FAIL}번 틀려 ${LOCK_MIN}분간 잠겼습니다.` : fail };
  }

  // 성공: 세션 발급 (쿠키엔 토큰, DB엔 토큰 해시)
  const token = b64(crypto.getRandomValues(new Uint8Array(32))).replace(/[+/=]/g, "");
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await d.batch([
    d.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(await sha256(token), row.id, expires.toISOString()),
    d.prepare("UPDATE users SET failed = 0, locked_until = '', last_login = ? WHERE id = ?").bind(isoNow(), row.id),
    d.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(isoNow()),
  ]);
  await log(true);
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/", expires });
  const user: User = {
    id: row.id,
    username: row.username,
    role: row.role,
    company: row.company,
    contract_qty: row.contract_qty,
    next_upload: row.next_upload,
    must_change: row.must_change,
    failed: 0,
    locked_until: "",
    last_login: isoNow(),
    created_at: row.created_at,
  };
  return { ok: true, user };
}

/** 현재 로그인한 사용자 (없으면 null) */
export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  try {
    const cols = USER_COLS.split(", ")
      .map((c) => `u.${c}`)
      .join(", ");
    const u = await (await db())
      .prepare(`SELECT ${cols} FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?`)
      .bind(await sha256(token), isoNow())
      .first<User>();
    return u ?? null;
  } catch {
    return null; // 테이블이 아직 없을 때 등
  }
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    try {
      await (await db()).prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(token)).run();
    } catch {
      // 세션이 이미 없으면 무시
    }
  }
  jar.delete(SESSION_COOKIE);
}

/** 비밀번호 저장. 바뀌면 그 계정의 다른 로그인은 모두 끊음 */
export async function setPassword(userId: number, pw: string, mustChange: boolean) {
  const d = await db();
  await d.batch([
    d
      .prepare("UPDATE users SET pw_hash = ?, must_change = ?, failed = 0, locked_until = '' WHERE id = ?")
      .bind(await hashPassword(pw), mustChange ? 1 : 0, userId),
    d.prepare("DELETE FROM sessions WHERE user_id = ?").bind(userId),
  ]);
}

export async function verifyPassword(userId: number, pw: string) {
  const r = await (await db()).prepare("SELECT pw_hash FROM users WHERE id = ?").bind(userId).first<{ pw_hash: string }>();
  return r ? checkPassword(pw, r.pw_hash) : false;
}

/** 관리자 계정 수 (테이블이 없으면 -1) */
export async function adminCount() {
  try {
    const r = await (await db()).prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'").first<{ n: number }>();
    return r?.n ?? 0;
  } catch {
    return -1;
  }
}
