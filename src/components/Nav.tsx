"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav } from "@/content/site";

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // 메뉴가 열린 동안 뒤 화면 스크롤 막기 (iOS 대응으로 html 에도 적용) + 하단 고정 버튼 숨김용 클래스
    document.body.style.overflow = open ? "hidden" : "";
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap">
        <Link href="/#top" className="logo" aria-label="노바스튜디오 처음으로" onClick={close}>
          <Logo alt="NOVA" />
        </Link>
        <nav aria-label="주 메뉴" className="desktop">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/#contact" className="btn btn--blue btn--s">
          프로젝트 문의
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className="mobile-menu" id="mobile-menu">
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={close} tabIndex={open ? 0 : -1}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <Link href="/#contact" className="btn btn--blue" onClick={close} tabIndex={open ? 0 : -1}>
          프로젝트 문의 <span className="arr">→</span>
        </Link>
      </div>
    </header>
  );
}
