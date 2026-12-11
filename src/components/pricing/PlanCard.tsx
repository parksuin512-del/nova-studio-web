import { pricingPromo, type PricingPlan } from "@/content/site";
import { PlanButton } from "./PlanButton";

// 패키지 카드 1장. 세 카드가 같은 구조라 가격·버튼 위치가 나란히 맞습니다.
export function PlanCard({ p }: { p: PricingPlan }) {
  return (
    <li className={`plan${p.recommended ? " is-pick" : ""}`}>
      <div className="plan-top">
        <p className="plan-badge-row">{p.recommended && <span className="plan-badge">RECOMMENDED</span>}</p>
        <h3 className="plan-name">{p.name}</h3>
        <p className="plan-tag">{p.tagline}</p>
        <p className="plan-desc">{p.desc}</p>
      </div>
      <div className="plan-price">
        {/* 정상가 줄은 모든 카드에 자리를 잡아 가격 높이를 맞춥니다 */}
        <p className="plan-list">
          {pricingPromo && <span className="plan-promo">{pricingPromo}</span>}
          {p.listPrice && (
            <>
              <s>
                <span className="sr-only">정상가 </span>
                {p.listPrice}
              </s>
              <span className="plan-off">{p.discount}</span>
            </>
          )}
        </p>
        <p className="plan-amount">
          <b>{p.price}</b>
          <span>만원</span>
        </p>
        <p className="plan-count">
          {p.count} <span>· {p.perUnit}</span>
        </p>
      </div>
      <ul className="plan-feat">
        {p.bonus && (
          <li className="plan-bonus">
            <span className="plan-free">무료</span>
            {p.bonus}
          </li>
        )}
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <PlanButton plan={p.formLabel} className={`btn ${p.recommended ? "btn--blue" : "btn--line"} plan-btn`}>
        제작 문의하기 <span className="arr">→</span>
      </PlanButton>
    </li>
  );
}
