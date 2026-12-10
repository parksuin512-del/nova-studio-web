/* eslint-disable @next/next/no-img-element */
export function About() {
  return (
    <section className="statement" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <p className="idx">
          <b>/02</b>About Nova
        </p>
        <h2 id="about-title" className="big">
          잘 찍는 것보다
          <br />
          <span className="mute">중요한 건,</span> <span className="hl">끝까지</span>
          <br />
          보게 만드는 것.
        </h2>
        <div className="row">
          <div className="portrait frame">
            <img
              src="/images/bts-2.webp"
              alt="야외 인터뷰 촬영 현장에서 카메라를 확인하는 노바스튜디오 대표"
              width={676}
              height={900}
              loading="lazy"
            />
          </div>
          <div>
            <p>
              조회수는 첫 3초에서, 문의는 마지막 10초에서 갈립니다. 그래서 카메라를 들기 전에 이 두 지점부터
              설계합니다.
            </p>
            <p>
              외주 편집자에게 넘기고 끝나는 구조가 아닙니다. 기획한 사람이 직접 찍고, 직접 편집하고, 올린 뒤의
              반응까지 봅니다.
            </p>
            <div className="sign">
              <span className="slash" />
              <span>
                노바스튜디오 대표 <small>· 기획 · 촬영 · 편집</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
