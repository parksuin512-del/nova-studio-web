"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { works, type Work as WorkItem } from "@/content/site";

function WorkCard({ w }: { w: WorkItem }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    setPlaying(false);
  };

  return (
    <li className="slide">
      <div
        className={`glow-card${playing ? " is-playing" : ""}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && play()}
        onPointerLeave={(e) => e.pointerType === "mouse" && stop()}
      >
        <button
          type="button"
          className="frame"
          aria-label={`${w.title} 영상 ${playing ? "멈춤" : "재생"}`}
          onClick={() => (playing ? stop() : play())}
        >
          <img src={w.image} alt="" width={506} height={900} loading="lazy" />
          <video ref={ref} src={w.video} poster={w.image} muted loop playsInline preload="none" aria-hidden="true" />
          <span className="tc">{w.duration}</span>
          <span className="play" aria-hidden="true" />
        </button>
        <div className="meta">
          <h3>{w.title}</h3>
          <span>{w.sub}</span>
        </div>
      </div>
    </li>
  );
}

export function Work() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".slide");
    const step = card ? card.offsetWidth + 20 : t.clientWidth * 0.8;
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="sec work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work-head">
          <div>
            <p className="idx">
              <b>/01</b>Selected Work
            </p>
            <h2 className="h2" id="work-title">
              결과물로 먼저
              <br />
              보여드릴게요
            </h2>
          </div>
          <div className="work-ctrl">
            {/* TODO: /work 목록 페이지가 생기면 링크 교체 */}
            <a href="#work" className="more">
              전체 작업 보기 <span aria-hidden="true">→</span>
            </a>
            <div className="arrows">
              <button type="button" className="arrow" aria-label="이전 작업" disabled={edge.start} onClick={() => move(-1)}>
                ←
              </button>
              <button type="button" className="arrow" aria-label="다음 작업" disabled={edge.end} onClick={() => move(1)}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>
      <ul className="slider" ref={track} onScroll={update} aria-label="숏츠 작업물">
        {works.map((w) => (
          <WorkCard key={w.title} w={w} />
        ))}
      </ul>
    </section>
  );
}
