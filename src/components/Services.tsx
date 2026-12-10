import { serviceList } from "@/content/site";

export function Services() {
  return (
    <section className="sec services" id="service" aria-labelledby="service-title">
      <div className="wrap">
        <div className="svc-head">
          <div>
            <p className="idx">
              <b>/03</b>Service
            </p>
            <h2 className="h2" id="service-title">
              필요한 것만 골라
              <br />
              맡기셔도 됩니다
            </h2>
          </div>
          <p className="lead">
            제작 비용은 영상 길이, 수량, 촬영 여부에 따라 달라집니다. 상황을 들은 뒤 맞는 구성으로 안내드립니다.
          </p>
        </div>
        <ul className="svc-list">
          {serviceList.map((s, i) => (
            <li key={s.en}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <div className="name">
                <span className="en">{s.en}</span>
                <h3>{s.ko}</h3>
              </div>
              <p>{s.text}</p>
              <a href={s.link.href} className="svc-link">
                {s.link.label} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="svc-cta">
          <a href="#contact" className="btn btn--blue">
            견적 문의하기 <span className="arr">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
