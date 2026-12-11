"use client";

import type { ReactNode } from "react";

/** 누르면 문의폼으로 부드럽게 이동하고, 폼의 '희망 패키지'에 이 값을 선택합니다. */
export const PLAN_EVENT = "nova:plan";

export function PlanButton({ plan, className, children }: { plan: string; className: string; children: ReactNode }) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: plan }))}
    >
      {children}
    </a>
  );
}
