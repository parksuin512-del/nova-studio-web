import { compareCols, compareRows } from "@/content/site";

// WHY US: 직원 채용 · 노바스튜디오 · 외주 비교표. PC는 표, 모바일은 카드(노바스튜디오 먼저)
export function Compare() {
  return (
    <section className="sec compare" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <p className="idx">
          <b>/03</b>Why Us
        </p>
        <h2 className="h2" id="why-title">
          직원을 뽑을지, 외주를 맡길지
          <br />
          고민 중이시라면
        </h2>
        <div className="cmp" role="table" aria-label="영상 담당 채용, 노바스튜디오, 외주 비교">
          <div className="cmp-col cmp-labels" role="rowgroup" aria-hidden="true">
            <div className="cmp-head" />
            {compareRows.map((r) => (
              <div key={r} className="cmp-cell">
                {r}
              </div>
            ))}
          </div>
          {compareCols.map((c) => (
            <div key={c.ko} className={`cmp-col${c.pick ? " is-pick" : ""}`} role="rowgroup">
              <div className="cmp-head" role="columnheader">
                <h3>{c.ko}</h3>
                <span className="en">{c.en}</span>
              </div>
              {c.cells.map((v, i) => (
                <div key={compareRows[i]} className="cmp-cell" role="cell">
                  <span className="cmp-k">{compareRows[i]}</span>
                  {v}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
