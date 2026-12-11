import { caseStudies, clients, customProject, pricingNotes, pricingPlans } from "@/content/site";
import { PlanCard } from "./pricing/PlanCard";
import { PlanButton } from "./pricing/PlanButton";

// PRICING: 작업물·과정·성과 다음, 문의폼 바로 앞. 내용은 site.ts 의 pricingPlans 에서 수정
export function Pricing() {
  const no = caseStudies.length || clients.length ? "/07" : "/06";
  return (
    <section className="sec pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="wrap">
        <p className="idx">
          <b>{no}</b>Pricing — Service Plan
        </p>
        <h2 className="h2" id="pricing-title">
          브랜드에 맞는 콘텐츠 제작 플랜.
        </h2>
        <p className="lead pricing-lead">
          무엇을 찍을지 고민하지 마세요. 콘텐츠 기획부터 촬영, 편집, 업로드까지 노바스튜디오가 함께합니다.
        </p>
        <ul className="plans">
          {pricingPlans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </ul>
        <div className="plan-custom">
          <div>
            <p className="plan-custom-en">Custom Project</p>
            <h3>{customProject.title}</h3>
            <p>{customProject.text}</p>
          </div>
          <PlanButton plan={customProject.formLabel} className="btn btn--line">
            {customProject.button} <span className="arr">→</span>
          </PlanButton>
        </div>
        <ul className="plan-notes">
          {pricingNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
