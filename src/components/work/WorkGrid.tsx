"use client";
import { useEffect, useMemo, useState } from "react";
import { works } from "@/content/site";
import { WorkCard } from "./WorkCard";
import { WorkModal } from "./WorkModal";
import { CategoryFilter, Filter, availableCategories, availableFilters, type CategoryValue, type FilterValue } from "./Filter";

// 전체 포트폴리오: ?type=숏폼&cat=세무사 처럼 주소로 필터를 지정할 수 있습니다 (정적 페이지 유지)
export function WorkGrid() {
  const [filter, setFilter] = useState<FilterValue>("전체");
  const [cat, setCat] = useState<CategoryValue>("전체");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const t = sp.get("type") as FilterValue | null;
    const c = sp.get("cat") as CategoryValue | null;
    const type = t && availableFilters(works).includes(t) ? t : "전체";
    const byType = type === "전체" ? works : works.filter((w) => w.type === type);
    /* eslint-disable react-hooks/set-state-in-effect -- 주소의 필터 값을 처음 한 번 반영 */
    setFilter(type);
    if (c && availableCategories(byType).includes(c)) setCat(c);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const sync = (f: FilterValue, c: CategoryValue) => {
    const u = new URLSearchParams();
    if (f !== "전체") u.set("type", f);
    if (c !== "전체") u.set("cat", c);
    const q = u.toString();
    window.history.replaceState(null, "", q ? `/work?${q}` : "/work");
  };
  const change = (f: FilterValue) => {
    setFilter(f);
    setCat("전체"); // 유형을 바꾸면 업종은 처음부터
    sync(f, "전체");
  };
  const changeCat = (c: CategoryValue) => {
    setCat(c);
    sync(filter, c);
  };

  const byType = useMemo(() => (filter === "전체" ? works : works.filter((w) => w.type === filter)), [filter]);
  const list = useMemo(() => (cat === "전체" ? byType : byType.filter((w) => w.category === cat)), [byType, cat]);

  return (
    <>
      <Filter items={works} value={filter} onChange={change} />
      <CategoryFilter items={byType} value={cat} onChange={changeCat} />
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
