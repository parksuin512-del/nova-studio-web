"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Work } from "@/content/site";
import { playOnly, stopAll } from "@/lib/player";

type Props = {
  items: Work[];
  index: number | null;
  onChange: (i: number | null) => void;
};

// 작업물 상세 재생 (네이티브 dialog: Esc 닫기, 포커스 가두기 기본 제공)
export function WorkModal({ items, index, onChange }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const w = index === null ? null : items[index];

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (w && !d.open) d.showModal();
    if (!w && d.open) d.close();
  }, [w]);

  useEffect(() => {
    const v = vid.current;
    if (!w || !v) return;
    v.currentTime = 0;
    playOnly(v, { muted: false }).catch(() => {
      // 소리 재생이 막히면 무음으로라도 재생
      playOnly(v, { muted: true }).catch(() => {});
    });
  }, [w]);

  const close = () => {
    stopAll();
    onChange(null);
  };
  const go = (dir: 1 | -1) => {
    if (index === null) return;
    onChange((index + dir + items.length) % items.length);
  };

  return (
    <dialog
      ref={dlg}
      className="work-modal"
      aria-labelledby="wm-title"
      onClose={close}
      onClick={(e) => e.target === dlg.current && close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {w && (
        <div className="wm-body">
          <div className={`wm-player r-${w.ratio === "16:9" ? "wide" : "tall"}`}>
            <video ref={vid} key={w.video} src={w.video} poster={w.image} controls playsInline loop preload="metadata" />
          </div>
          <div className="wm-info">
            <p className="idx">
              <b>{String(index! + 1).padStart(2, "0")}</b>
              {w.type}
            </p>
            <h2 id="wm-title">{w.title}</h2>
            <dl>
              {w.client && (
                <>
                  <dt>고객사</dt>
                  <dd>{w.client}</dd>
                </>
              )}
              <dt>주제</dt>
              <dd>{w.sub}</dd>
              <dt>유형</dt>
              <dd>{w.type}</dd>
              {w.roles && w.roles.length > 0 && (
                <>
                  <dt>담당</dt>
                  <dd>{w.roles.join(" · ")}</dd>
                </>
              )}
              {w.views && (
                <>
                  <dt>조회수</dt>
                  <dd>{w.views}</dd>
                </>
              )}
            </dl>
            <div className="wm-nav">
              <button type="button" className="arrow" aria-label="이전 작업" onClick={() => go(-1)}>
                ←
              </button>
              <button type="button" className="arrow" aria-label="다음 작업" onClick={() => go(1)}>
                →
              </button>
              <Link href="/#contact" className="btn btn--blue" onClick={close}>
                비슷한 영상 문의 <span className="arr">→</span>
              </Link>
            </div>
          </div>
          <button type="button" className="wm-close" aria-label="닫기" onClick={close}>
            ×
          </button>
        </div>
      )}
    </dialog>
  );
}
