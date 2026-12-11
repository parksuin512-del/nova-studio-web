// 관리자 인증: Cloudflare Access 가 1차로 막고, 서버에서 Access 토큰(JWT)을 한 번 더 검증합니다.
import { headers } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { currentUser } from "./auth";

type Jwk = JsonWebKey & { kid: string };
let certCache: { at: number; keys: Jwk[] } | null = null;

function b64urlToBytes(s: string) {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "="));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

async function getKeys(team: string): Promise<Jwk[]> {
  if (certCache && Date.now() - certCache.at < 10 * 60 * 1000) return certCache.keys;
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error("Access 인증서 조회 실패");
  const { keys } = (await res.json()) as { keys: Jwk[] };
  certCache = { at: Date.now(), keys };
  return keys;
}

async function verify(token: string, team: string, aud: string): Promise<string | null> {
  const [h, p, s] = token.split(".");
  if (!h || !p || !s) return null;
  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h))) as { kid?: string; alg?: string };
  if (header.alg !== "RS256") return null;
  const jwk = (await getKeys(team)).find((k) => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlToBytes(s), new TextEncoder().encode(`${h}.${p}`));
  if (!ok) return null;
  const claims = JSON.parse(new TextDecoder().decode(b64urlToBytes(p))) as {
    aud?: string | string[];
    exp?: number;
    iss?: string;
    email?: string;
  };
  const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!auds.includes(aud)) return null;
  if (!claims.exp || claims.exp * 1000 < Date.now()) return null;
  if (claims.iss !== `https://${team}`) return null;
  return claims.email ?? null;
}

/** 관리자면 아이디(자체 로그인) 또는 이메일(Cloudflare Access)을, 아니면 null. */
export async function getAdmin(): Promise<string | null> {
  const u = await currentUser();
  if (u?.role === "admin") return u.username;
  return getAccessEmail();
}

/** Cloudflare Access 로 인증된 관리자 이메일. 설정이 비어 있으면 무조건 거부(로컬 개발 예외). */
export async function getAccessEmail(): Promise<string | null> {
  const { env } = await getCloudflareContext({ async: true });
  const h = await headers();
  // 로컬 테스트 전용: .dev.vars 에 ADMIN_DEV_BYPASS=1 이고 localhost 로 접속한 경우만 통과
  const host = (h.get("host") ?? "").split(":")[0];
  if (env.ADMIN_DEV_BYPASS === "1" && (host === "localhost" || host === "127.0.0.1")) return "local-dev";
  const team = env.ACCESS_TEAM_DOMAIN;
  const aud = env.ACCESS_AUD;
  if (!team || !aud) return null;
  const token = h.get("cf-access-jwt-assertion");
  if (!token) return null;
  try {
    const email = await verify(token, team, aud);
    if (!email) return null;
    const allowed = String(env.ADMIN_EMAILS || "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    return allowed.includes(email.toLowerCase()) ? email : null;
  } catch {
    return null;
  }
}
