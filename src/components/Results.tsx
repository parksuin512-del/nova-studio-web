/* eslint-disable @next/next/no-img-element */
import { caseStudy, clients } from "@/content/site";

export function Results() {
  const c = caseStudy;
  return (
    <section className="sec" id="results" aria-labelledby="results-title">
      <div className="wrap">
        <p className="idx">
          <b>/04</b>Results
        </p>
        <h2 className="h2" id="results-title">
          영상이 끝난 뒤에
          <br />
          남은 것들
        </h2>
        <div className="results-grid">
          <article className="ba">
            <p className="who">
              <b>{c.client}</b>
              {c.scope}
            </p>
            <dl>
              <dt>Before</dt>
              <dd>{c.before}</dd>
              <dt className="after">After</dt>
              <dd>{c.after}</dd>
            </dl>
            <div className="nums">
              {c.numbers.map((n) => (
                <div key={n.label}>
                  {n.value}
                  <small>{n.label}</small>
                </div>
              ))}
            </div>
          </article>
          <div className="res-side">
            <div className="frame frame--shade">
              <img src={c.image} alt={`${c.client} 대표 숏츠 썸네일`} width={506} height={900} loading="lazy" />
              <span className="tc">{c.duration}</span>
              <span className="play" aria-hidden="true" />
            </div>
          </div>
        </div>
        <ul className="clients" aria-label="함께한 고객사">
          {clients.map((name, i) => (
            <li key={i}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
