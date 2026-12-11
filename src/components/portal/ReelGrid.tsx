"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { fmtDate } from "@/lib/video";

type Reel = { id: number; title: string; uploaded_at: string; permalink: string };
type Instgrm = { Embeds: { process: () => void } };

const STEP = 9; // 인스타 미리보기는 무거워서 9개씩 나눠 불러옵니다
const processEmbeds = () => (window as unknown as { instgrm?: Instgrm }).instgrm?.Embeds.process();

/** 인스타 릴스: 인스타 공식 임베드(embed.js)로 실제 영상 화면을 보여줍니다. 토큰·가입 불필요, 공개 게시물만 표시 */
export function ReelGrid({ reels, newestId }: { reels: Reel[]; newestId?: number }) {
  const [shown, setShown] = useState(STEP);
  useEffect(() => {
    processEmbeds();
  }, [shown]);
  return (
    <>
      <ul className="pc-reels">
        {reels.slice(0, shown).map((r) => (
          <li key={r.id} className="pc-reel">
            <div className="pc-reel-meta">
              {r.id === newestId && <span className="pc-new pc-new--inline">NEW</span>}
              <span>{fmtDate(r.uploaded_at)}</span>
              {r.title && <b>{r.title}</b>}
            </div>
            <blockquote className="instagram-media" data-instgrm-permalink={r.permalink} data-instgrm-version="14">
              <a href={r.permalink} target="_blank" rel="noopener noreferrer">
                인스타그램에서 보기 →
              </a>
            </blockquote>
          </li>
        ))}
      </ul>
      {reels.length > shown && (
        <button type="button" className="btn btn--line pc-more" onClick={() => setShown((n) => n + STEP)}>
          릴스 더 보기 ({reels.length - shown}개 남음)
        </button>
      )}
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={processEmbeds} />
    </>
  );
}
