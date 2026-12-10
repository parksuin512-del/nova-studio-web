"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { featuredWorks as works } from "@/content/site"; // 메인은 대표작만
import { WorkCard } from "./work/WorkCard";
import { WorkModal } from "./work/WorkModal";
import { Filter, type FilterValue } from "./work/Filter";

export function Work() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [filter, setFilter] = useState<FilterValue>("전체");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(() => (filter === "전체" ? works : works.filter((w) => w.type === filter)), [filter]);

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

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    update();
  }, [list, update]);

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
            <a href="/work" className="more">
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
        <Filter items={works} value={filter} onChange={setFilter} />
      </div>
      <ul className="slider" ref={track} onScroll={update} aria-label="작업물">
        {list.map((w, i) => (
          <li className="slide" key={w.video}>
            <WorkCard w={w} onOpen={() => setOpen(i)} />
          </li>
        ))}
      </ul>
      <WorkModal items={list} index={open} onChange={setOpen} />
    </section>
  );
}
