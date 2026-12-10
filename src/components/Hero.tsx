import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* 쇼릴 영상을 받으면 <video autoPlay muted loop playsInline poster> 로 교체. 스톡 영상은 쓰지 않음 */}
      <div className="reel" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-camera.webp" alt="" width={1440} height={1440} fetchPriority="high" />
      </div>
      <div className="wrap" data-enter>
        <p className="eyebrow">
          <span className="slash" />
          {site.tagline}
        </p>
        <h1 id="hero-title">
          <em>끝까지 보게</em> 만드는
          <br />
          숏폼을 만듭니다
        </h1>
        <p className="sub">
          무엇을 말할지 고민하는 순간부터, 고객에게 전달되는 마지막 장면까지.
          <br className="br-pc" /> 기획·대본·촬영·편집·채널 운영을 함께합니다.
        </p>
        <div className="actions">
          <a href="#contact" className="btn btn--blue">
            프로젝트 문의 <span className="arr">→</span>
          </a>
          <a href="/work" className="btn btn--line">
            포트폴리오 보기
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="bar">
          <span>{site.nameEn}</span>
          <span className="svc">
            <span>Short-form</span>
            <span>YouTube</span>
            <span>Reels</span>
            <span>Commercial</span>
          </span>
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
}
