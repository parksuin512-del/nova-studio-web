// 관리자 전용 DB 함수. 모든 호출 전에 getAdmin() 으로 권한을 확인해야 합니다.
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { STATUSES, type Inquiry, type Status } from "./inquiry";

type Row = Omit<Inquiry, "services"> & { services: string };
const toInquiry = (r: Row): Inquiry => ({ ...r, services: safeArr(r.services) });
function safeArr(s: string): string[] {
  try {
    const v = JSON.parse(s);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

async function db() {
  const { env } = await getCloudflareContext({ async: true });
  return env.DB;
}

const COLS = "id, created_at, name, company, phone, email, services, quantity, budget, message, status, memo, updated_at, notify, plan";

export const isStatus = (v: unknown): v is Status => (STATUSES as readonly string[]).includes(String(v));

export type ListQuery = { q?: string; status?: string; page?: number };
export const PAGE_SIZE = 30;

function where({ q, status }: ListQuery) {
  const conds: string[] = [];
  const args: unknown[] = [];
  if (status && isStatus(status)) {
    conds.push("status = ?");
    args.push(status);
  }
  const term = (q ?? "").trim().slice(0, 50);
  if (term) {
    const like = `%${term.replace(/[%_\\]/g, (m) => `\\${m}`)}%`;
    const fields = ["name", "company", "email", "message", "memo"];
    const parts = fields.map((f) => `${f} LIKE ? ESCAPE '\\'`);
    args.push(...fields.map(() => like));
    const digits = term.replace(/[^0-9]/g, "");
    if (digits.length >= 3) {
      parts.push("phone LIKE ?");
      args.push(`%${digits}%`);
    }
    conds.push(`(${parts.join(" OR ")})`);
  }
  return { sql: conds.length ? `WHERE ${conds.join(" AND ")}` : "", args };
}

export async function listInquiries(query: ListQuery) {
  const d = await db();
  const { sql, args } = where(query);
  const page = Math.max(1, Math.floor(query.page ?? 1));
  const [rows, total] = await Promise.all([
    d
      .prepare(`SELECT ${COLS} FROM inquiries ${sql} ORDER BY created_at DESC, id DESC LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`)
      .bind(...args)
      .all<Row>(),
    d.prepare(`SELECT COUNT(*) AS n FROM inquiries ${sql}`).bind(...args).first<{ n: number }>(),
  ]);
  return { items: rows.results.map(toInquiry), total: total?.n ?? 0, page };
}

export async function getCounts() {
  const d = await db();
  const rows = await d.prepare("SELECT status, COUNT(*) AS n FROM inquiries GROUP BY status").all<{ status: Status; n: number }>();
  const today = await d
    .prepare(
      // 한국 시간 기준 오늘 0시 이후 접수
      "SELECT COUNT(*) AS n FROM inquiries WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%SZ', date('now','+9 hours'), '-9 hours')",
    )
    .first<{ n: number }>();
  const by = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>;
  for (const r of rows.results) if (isStatus(r.status)) by[r.status] = r.n;
  const total = Object.values(by).reduce((a, b) => a + b, 0);
  return { total, today: today?.n ?? 0, by };
}

export async function getInquiry(id: number) {
  const r = await (await db()).prepare(`SELECT ${COLS} FROM inquiries WHERE id = ?`).bind(id).first<Row>();
  return r ? toInquiry(r) : null;
}

export async function updateInquiry(id: number, patch: { status?: Status; memo?: string }) {
  const d = await db();
  if (patch.status) {
    await d.prepare("UPDATE inquiries SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ','now') WHERE id = ?").bind(patch.status, id).run();
  }
  if (patch.memo !== undefined) {
    await d
      .prepare("UPDATE inquiries SET memo = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%SZ','now') WHERE id = ?")
      .bind(patch.memo.slice(0, 5000), id)
      .run();
  }
}

/** 메일 알림이 실패했거나 건너뛴 문의 수 */
export async function countNotifyFailed() {
  const r = await (await db())
    .prepare("SELECT COUNT(*) AS n FROM inquiries WHERE notify IN ('failed','skipped')")
    .first<{ n: number }>();
  return r?.n ?? 0;
}

export async function deleteInquiry(id: number) {
  await (await db()).prepare("DELETE FROM inquiries WHERE id = ?").bind(id).run();
}

/** 여러 건 한 번에 삭제. 호출 전에 id 검증(양의 정수, 최대 100개)을 마쳐야 합니다. */
export async function deleteInquiries(ids: number[]) {
  if (ids.length === 0) return 0;
  const marks = ids.map(() => "?").join(",");
  const r = await (await db()).prepare(`DELETE FROM inquiries WHERE id IN (${marks})`).bind(...ids).run();
  return r.meta.changes ?? ids.length;
}

export async function allForExport(query: ListQuery) {
  const d = await db();
  const { sql, args } = where(query);
  const rows = await d.prepare(`SELECT ${COLS} FROM inquiries ${sql} ORDER BY created_at DESC, id DESC`).bind(...args).all<Row>();
  return rows.results.map(toInquiry);
}
