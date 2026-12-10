// 페이지 전체에서 영상은 한 번에 하나만 재생되도록 관리합니다.
let current: HTMLVideoElement | null = null;

export function playOnly(v: HTMLVideoElement, opts: { muted: boolean }) {
  if (current && current !== v) current.pause();
  current = v;
  v.muted = opts.muted;
  return v.play();
}

export function stopAll() {
  current?.pause();
  current = null;
}
