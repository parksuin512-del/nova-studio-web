// 영상 링크 도우미 (브라우저·서버 공용)

export const VIDEO_CHANNELS = ["유튜브 쇼츠", "유튜브", "인스타 릴스", "틱톡", "기타"] as const;

/** 유튜브 링크에서 영상 ID 추출 (shorts, watch, youtu.be, embed) */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host === "youtube.com") {
      if (u.pathname === "/watch") id = u.searchParams.get("v");
      else {
        const m = u.pathname.match(/^\/(shorts|embed|live)\/([^/?#]+)/);
        if (m) id = m[2];
      }
    }
    return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** 썸네일 주소: 유튜브만 자동, 나머지는 null (기본 이미지 표시) */
export function thumbOf(url: string): string | null {
  const id = youtubeId(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

/** https 링크만 허용 */
export function safeUrl(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

/** YYYY-MM-DD 형식 확인 */
export function isDate(s: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
}

export const fmtDate = (s: string) => (isDate(s) ? s.replace(/-/g, ".") : s);

/** 한국 시간 기준 오늘 (YYYY-MM-DD) */
export const kstToday = () => new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10);

/** 인스타그램 게시물 코드 추출 (reel, reels, p, tv) */
export function instagramCode(url: string): string | null {
  try {
    const u = new URL(url);
    if (!/(^|\.)instagram\.com$/.test(u.hostname)) return null;
    const m = u.pathname.match(/^\/(?:[A-Za-z0-9._]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]{5,40})/);
    return m ? m[2] : null;
  } catch {
    return null;
  }
}

/** 공식 임베드용 정규 주소 */
export const instagramPermalink = (code: string) => `https://www.instagram.com/reel/${code}/`;

/** 주소로 채널 자동 판별 */
export function channelOf(url: string): (typeof VIDEO_CHANNELS)[number] {
  if (instagramCode(url)) return "인스타 릴스";
  if (youtubeId(url)) return /\/shorts\//.test(url) ? "유튜브 쇼츠" : "유튜브";
  try {
    if (/(^|\.)tiktok\.com$/.test(new URL(url).hostname)) return "틱톡";
  } catch {}
  return "기타";
}

/** 저장용 주소 정리: 인스타는 추적 파라미터를 떼고 정규 주소로 (중복 판별용) */
export function normalizeUrl(raw: string): string | null {
  const url = safeUrl(raw);
  if (!url) return null;
  const ig = instagramCode(url);
  return ig ? instagramPermalink(ig) : url;
}
