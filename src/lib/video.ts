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
