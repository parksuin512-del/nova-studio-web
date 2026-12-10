/* eslint-disable @next/next/no-img-element */
import { works } from "@/content/site";

export function Work() {
  return (
    <section className="sec" id="work" aria-labelledby="work-title">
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
          {/* TODO: /work 목록 페이지가 생기면 링크 교체 */}
          <a href="#work" className="more">
            전체 작업 보기 <span aria-hidden="true">→</span>
          </a>
        </div>
        <ul className="work-grid">
          {works.map((w) => (
            <li key={w.title}>
              <a href={w.href} className="case">
                <div className="frame frame--shade">
                  <img src={w.image} alt={`${w.title} 썸네일`} width={506} height={900} loading="lazy" />
                  <span className="tc">{w.duration}</span>
                  <span className="play" aria-hidden="true" />
                </div>
                <div className="meta">
                  <h3>{w.title}</h3>
                  <span>{w.sub}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
