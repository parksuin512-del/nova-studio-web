"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// 모바일 하단 고정 문의 버튼: 첫 화면을 지난 뒤 보이고, 문의 섹션·푸터가 보이면 숨깁니다.
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = ["contact", "footer"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Set<Element>();
    const check = () => setShow(window.scrollY > window.innerHeight * 0.6 && visible.size === 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      check();
    });
    targets.forEach((t) => io.observe(t));
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <div className={`m-cta${show ? " is-on" : ""}`} aria-hidden={!show}>
      <Link href="/#contact" className="btn btn--blue" tabIndex={show ? 0 : -1}>
        프로젝트 문의하기 <span className="arr">→</span>
      </Link>
    </div>
  );
}
