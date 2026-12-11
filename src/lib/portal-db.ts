// 고객 포털 DB 함수. 관리자 함수는 호출 전에 반드시 getAdmin() 확인, 고객 함수는 본인 id 로만 호출
import { db, USER_COLS, type User } from "./auth";

export type ClientRow = User & { videos: number };
export type ClientVideo = { id: number; user_id: number; title: string; url: string; channel: string; uploaded_at: string };

export async function listClients() {
  const cols = USER_COLS.split(", ")
    .map((c) => `u.${c}`)
    .join(", ");
  const r = await (await db())
    .prepare(
      `SELECT ${cols}, (SELECT COUNT(*) FROM client_videos v WHERE v.user_id = u.id) AS videos FROM users u WHERE u.role = 'client' ORDER BY u.company COLLATE NOCASE, u.id`,
    )
    .all<ClientRow>();
  return r.results;
}

export async function getClient(id: number) {
  return (await db()).prepare(`SELECT ${USER_COLS} FROM users WHERE id = ? AND role = 'client'`).bind(id).first<User>();
}

export async function usernameTaken(username: string) {
  return Boolean(await (await db()).prepare("SELECT 1 FROM users WHERE username = ?").bind(username).first());
}

export async function createUser(u: { username: string; pwHash: string; role: "admin" | "client"; company: string; contractQty: number | null; nextUpload: string; mustChange: boolean }) {
  const r = await (await db())
    .prepare(
      "INSERT INTO users (username, pw_hash, role, company, contract_qty, next_upload, must_change) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id",
    )
    .bind(u.username, u.pwHash, u.role, u.company, u.contractQty, u.nextUpload, u.mustChange ? 1 : 0)
    .first<{ id: number }>();
  return r?.id ?? 0;
}

export async function updateClient(id: number, p: { company: string; contractQty: number | null; nextUpload: string }) {
  await (await db())
    .prepare("UPDATE users SET company = ?, contract_qty = ?, next_upload = ? WHERE id = ? AND role = 'client'")
    .bind(p.company, p.contractQty, p.nextUpload, id)
    .run();
}

export async function unlockUser(id: number) {
  await (await db()).prepare("UPDATE users SET failed = 0, locked_until = '' WHERE id = ?").bind(id).run();
}

export async function deleteClient(id: number) {
  const d = await db();
  await d.batch([
    d.prepare("DELETE FROM client_videos WHERE user_id = ?").bind(id),
    d.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
    d.prepare("DELETE FROM users WHERE id = ? AND role = 'client'").bind(id),
  ]);
}

export async function listVideos(userId: number) {
  const r = await (await db())
    .prepare("SELECT id, user_id, title, url, channel, uploaded_at FROM client_videos WHERE user_id = ? ORDER BY uploaded_at DESC, id DESC")
    .bind(userId)
    .all<ClientVideo>();
  return r.results;
}

export async function addVideo(v: { userId: number; title: string; url: string; channel: string; uploadedAt: string }) {
  await (await db())
    .prepare("INSERT INTO client_videos (user_id, title, url, channel, uploaded_at) VALUES (?, ?, ?, ?, ?)")
    .bind(v.userId, v.title, v.url, v.channel, v.uploadedAt)
    .run();
}

/** 이 고객에게 이미 등록된 주소 목록 (중복 등록 방지) */
export async function videoUrls(userId: number) {
  const r = await (await db()).prepare("SELECT url FROM client_videos WHERE user_id = ?").bind(userId).all<{ url: string }>();
  return new Set(r.results.map((x) => x.url));
}

export async function addVideos(rows: { userId: number; title: string; url: string; channel: string; uploadedAt: string }[]) {
  if (!rows.length) return;
  const d = await db();
  await d.batch(
    rows.map((v) =>
      d.prepare("INSERT INTO client_videos (user_id, title, url, channel, uploaded_at) VALUES (?, ?, ?, ?, ?)").bind(v.userId, v.title, v.url, v.channel, v.uploadedAt),
    ),
  );
}

export async function deleteVideo(id: number, userId: number) {
  await (await db()).prepare("DELETE FROM client_videos WHERE id = ? AND user_id = ?").bind(id, userId).run();
}
