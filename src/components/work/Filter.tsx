"use client";
import { workTypes, type Work, type WorkType } from "@/content/site";

export type FilterValue = "전체" | WorkType;

// 작업물이 없는 유형은 탭을 숨깁니다 (예: 롱폼 작업물 등록 전)
export function availableFilters(items: Work[]): FilterValue[] {
  return ["전체", ...workTypes.filter((t) => items.some((w) => w.type === t))];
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
