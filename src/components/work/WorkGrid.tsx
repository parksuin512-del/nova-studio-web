"use client";
import { useEffect, useMemo, useState } from "react";
import { works } from "@/content/site";
import { WorkCard } from "./WorkCard";
import { WorkModal } from "./WorkModal";
import { Filter, availableFilters, type FilterValue } from "./Filter";

// 전체 포트폴리오: ?type=숏폼 처럼 주소로 필터를 지정할 수 있습니다 (정적 페이지 유지)
export function WorkGrid() {
  const [filter, setFilter] = useState<FilterValue>("전체");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type") as FilterValue | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 주소의 필터 값을 처음 한 번 반영
    if (t && availableFilters(works).includes(t)) setFilter(t);
  }, []);

  const change = (f: FilterValue) => {
    setFilter(f);
    const url = f === "전체" ? "/work" : `/work?type=${encodeURIComponent(f)}`;
    window.history.replaceState(null, "", url);
  };

  const list = useMemo(() => (filter === "전체" ? works : works.filter((w) => w.type === filter)), [filter]);

  return (
    <>
      <Filter items={works} value={filter} onChange={change} />
      <ul className="work-grid" aria-label="작업물 목록">
        {list.map((w, i) => (
          <li key={w.video}>
            <WorkCard w={w} onOpen={() => setOpen(i)} eager={i < 4} />
          </li>
        ))}
      </ul>
      <WorkModal items={list} index={open} onChange={setOpen} />
    </>
  );
}
