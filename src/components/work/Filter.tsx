"use client";
import { workCategories, workTypes, type Work, type WorkCategory, type WorkType } from "@/content/site";

export type FilterValue = "전체" | WorkType;

// 작업물이 없는 유형은 탭을 숨깁니다 (예: 롱폼 작업물 등록 전)
export function availableFilters(items: Work[]): FilterValue[] {
  return ["전체", ...workTypes.filter((t) => items.some((w) => w.type === t))];
}

export type CategoryValue = "전체" | WorkCategory;

// 현재 유형 안에 작업물이 있는 업종만
export function availableCategories(items: Work[]): CategoryValue[] {
  const cats = workCategories.filter((c) => items.some((w) => w.category === c));
  return cats.length ? ["전체", ...cats] : [];
}

// 2단 필터: 유형(숏폼 등) 아래 업종(세무사 등)
export function CategoryFilter({ items, value, onChange }: { items: Work[]; value: CategoryValue; onChange: (v: CategoryValue) => void }) {
  const cats = availableCategories(items);
  if (cats.length < 2) return null;
  return (
    <div className="filter filter--sub" role="group" aria-label="업종">
      {cats.map((c) => (
        <button key={c} type="button" aria-pressed={value === c} onClick={() => onChange(c)}>
          {c}
          <small>{c === "전체" ? items.length : items.filter((w) => w.category === c).length}</small>
        </button>
      ))}
    </div>
  );
}

export function Filter({ items, value, onChange }: { items: Work[]; value: FilterValue; onChange: (v: FilterValue) => void }) {
  return (
    <div className="filter" role="group" aria-label="작업 유형">
      {availableFilters(items).map((f) => (
        <button key={f} type="button" aria-pressed={value === f} onClick={() => onChange(f)}>
          {f}
          <small>{f === "전체" ? items.length : items.filter((w) => w.type === f).length}</small>
        </button>
      ))}
    </div>
  );
}
