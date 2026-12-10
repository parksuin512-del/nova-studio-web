/* eslint-disable @next/next/no-img-element */
import { steps } from "@/content/site";

export function Process() {
  return (
    <section className="sec process" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <p className="idx">
          <b>/03</b>Process &amp; Service
        </p>
        <h2 className="h2" id="process-title">
          한 팀이 처음부터
          <br />
          끝까지 맡습니다
        </h2>
        <ol className="steps">
          {steps.map((s) => (
            <li className="step" key={s.no}>
              <span className="no">{s.no}</span>
              <h3>{s.ko}</h3>
              <span className="en">{s.en}</span>
              <p>{s.text}</p>
              <div className="frame">
                <img src={s.image} alt={s.alt} width={506} height={900} loading="lazy" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
