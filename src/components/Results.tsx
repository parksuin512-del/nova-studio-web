/* eslint-disable @next/next/no-img-element */
import { caseStudies, clients } from "@/content/site";

// 실제 성과 사례·고객사 로고가 등록되기 전에는 섹션 전체를 숨깁니다 (더미 노출 금지).
export function Results() {
  if (caseStudies.length === 0 && clients.length === 0) return null;
  return (
    <section className="sec" id="results" aria-labelledby="results-title">
      <div className="wrap">
        <p className="idx">
          <b>/05</b>Results
        </p>
        <h2 className="h2" id="results-title">
          영상이 끝난 뒤에
          <br />
          남은 것들
        </h2>
        {caseStudies.map((c) => (
          <div className="results-grid" key={c.client}>
            <article className="ba">
              <p className="who">
                <b>{c.client}</b>
                {c.scope}
              </p>
              <dl>
                <dt>문제</dt>
                <dd>{c.problem}</dd>
                <dt>기획 방향</dt>
                <dd>{c.direction}</dd>
                <dt>제작 콘텐츠</dt>
                <dd>{c.content}</dd>
                <dt className="after">변화</dt>
                <dd>{c.change}</dd>
              </dl>
              {c.numbers.length > 0 && (
                <div className="nums">
                  {c.numbers.map((n) => (
                    <div key={n.label}>
                      {n.value}
                      <small>{n.label}</small>
                    </div>
                  ))}
                </div>
              )}
            </article>
            <div className="res-side">
              <div className="frame frame--shade">
                <img src={c.image} alt={`${c.client} 제작 영상 장면`} width={506} height={900} loading="lazy" />
              </div>
            </div>
          </div>
        ))}
        {clients.length > 0 && (
          <ul className="clients" aria-label="함께한 고객사">
            {clients.map((c) => (
              <li key={c.name}>
                <img src={c.logo} alt={c.name} loading="lazy" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
