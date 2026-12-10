import { Logo } from "./Logo";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="foot-top">
          <p className="lead" style={{ maxWidth: 380 }}>
            기획, 대본, 촬영, 편집, 채널 운영.
            <br />
            콘텐츠가 필요한 순간에 노바스튜디오가 있습니다.
          </p>
          <nav aria-label="하단 메뉴">
            <div>
              <b>MENU</b>
              {nav.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
            </div>
            <div>
              <b>SOCIAL</b>
              {site.social.map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
        <a href="#top" className="giant" aria-label="맨 위로">
          <Logo alt="NOVA STUDIO" />
        </a>
        <div className="legal">
          <p>
            <span>{site.name}</span>
            <span>{site.legal.owner}</span>
            <span>{site.legal.bizNo}</span>
            <span>{site.legal.email}</span>
          </p>
          <p>
            {/* TODO: /privacy 페이지 */}
            <span>
              <a href="#footer">개인정보처리방침</a>
            </span>
            <span>© 2026 NOVA STUDIO</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
