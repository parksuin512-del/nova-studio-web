"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import type { Work } from "@/content/site";
import { playOnly } from "@/lib/player";

// 카드: PC 마우스 호버 시 무음 미리보기, 클릭(터치 포함)하면 모달로 소리와 함께 재생
export function WorkCard({ w, onOpen, eager = false }: { w: Work; onOpen: () => void; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const preview = () => {
    const v = ref.current;
    if (!v) return;
    v.addEventListener("pause", () => setPlaying(false), { once: true });
    playOnly(v, { muted: true })
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };
  const stop = () => {
    ref.current?.pause();
    setPlaying(false);
  };

  const label = [w.client, w.title].filter(Boolean).join(" · ");

  return (
    <div
      className={`glow-card${playing ? " is-playing" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && preview()}
      onPointerLeave={(e) => e.pointerType === "mouse" && stop()}
    >
      <button type="button" className="frame" aria-label={`${label} 영상 크게 보기`} onClick={() => { stop(); onOpen(); }}>
        <img src={w.image} alt="" width={506} height={900} loading={eager ? "eager" : "lazy"} />
        <video ref={ref} src={w.video} poster={w.image} muted loop playsInline preload="none" aria-hidden="true" />
        <span className="tag">{w.type}</span>
        <span className="tc">{w.duration}</span>
        <span className="play" aria-hidden="true" />
      </button>
      <div className="meta">
        {w.client && <span className="client">{w.client}</span>}
        <h3>{w.title}</h3>
        <span>
          {w.sub}
          {w.views && <> · 조회수 {w.views}</>}
        </span>
      </div>
    </div>
  );
}
