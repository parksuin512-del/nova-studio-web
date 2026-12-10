/* eslint-disable @next/next/no-img-element */
import { strengths } from "@/content/site";

export function About() {
  return (
    <section className="statement" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <p className="idx">
          <b>/02</b>About Nova
        </p>
        <h2 id="about-title" className="big">
          영상만 만들어드리지 않습니다.
          <br />
          <span className="mute">무엇을 말해야 하는지부터</span>
          <br />
          <span className="mute">함께 고민합니다.</span>
        </h2>
        <div className="row">
          <div className="portrait frame">
            <img
              src="/images/about-gimbal.webp"
              alt="짐벌에 올린 미러리스 카메라와 무선 마이크 수신기"
              width={676}
              height={900}
              loading="lazy"
            />
          </div>
          <ol className="strengths">
            {strengths.map((s, i) => (
              <li key={s.ko}>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.ko}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
