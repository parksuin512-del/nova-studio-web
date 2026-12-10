import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* TODO: 쇼릴 루프 영상(무음, 8~12초)이 오면 <video poster> 로 교체 */}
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
          기획, 대본, 촬영, 편집, 채널 운영까지. 무엇을 말할지 함께 정하고, 현장에 찾아가 찍고, 마지막 컷까지 직접
          다듬습니다.
        </p>
        <div className="actions">
          <a href="#contact" className="btn btn--blue">
            프로젝트 문의 <span className="arr">→</span>
          </a>
          <a href="#work" className="btn btn--line">
            작업 보기
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="bar">
          <span className="rec">
            <i />
            Showreel 2026
          </span>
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
