import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/content/site";

export function Footer() {
  const social = site.social.filter((s) => s.href);
  const legal = [site.legal.owner, site.legal.bizNo, site.legal.email].filter(Boolean);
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
              <a href="/work">All Work</a>
            </div>
            {social.length > 0 && (
              <div>
                <b>SOCIAL</b>
                {social.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </nav>
        </div>
        <Link href="/#top" className="giant" aria-label="맨 위로">
          <Logo alt="NOVA STUDIO" />
        </Link>
        <div className="legal">
          <p>
            <span>{site.name}</span>
            {legal.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <p>
            <span>
              <a href="/privacy">개인정보처리방침</a>
            </span>
            <span>© 2026 NOVA STUDIO</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
