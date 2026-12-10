"use client";
import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loader: Promise<void> | null = null;
function loadScript() {
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("turnstile"));
    document.head.appendChild(s);
  });
  return loader;
}

// 문의폼이 화면 가까이 왔을 때만 스크립트를 불러옵니다 (첫 화면 속도 보호)
// onFail: 스크립트가 막혔거나(광고 차단 등) 오류가 나거나 15초 안에 확인이 끝나지 않으면 호출
export function Turnstile({
  siteKey,
  onToken,
  onFail,
  resetKey,
}: {
  siteKey: string;
  onToken: (t: string) => void;
  onFail?: () => void;
  resetKey: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const cb = useRef(onToken);
  const fail = useRef(onFail);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    cb.current = onToken;
    fail.current = onFail;
  }, [onToken, onFail]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        loadScript()
          .then(() => {
            if (!window.turnstile || widget.current) return;
            timer.current = setTimeout(() => fail.current?.(), 15000);
            widget.current = window.turnstile.render(el, {
              sitekey: siteKey,
              theme: "dark",
              language: "ko",
              callback: (t: string) => {
                if (timer.current) clearTimeout(timer.current);
                cb.current(t);
              },
              "expired-callback": () => cb.current(""),
              "error-callback": () => {
                cb.current("");
                fail.current?.();
              },
            });
          })
          .catch(() => {
            cb.current("");
            fail.current?.();
          });
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer.current) clearTimeout(timer.current);
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [siteKey]);

  useEffect(() => {
    if (resetKey && widget.current) window.turnstile?.reset(widget.current);
  }, [resetKey]);

  return <div ref={box} className="turnstile" />;
}
