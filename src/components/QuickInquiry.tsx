"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Turnstile } from "./Turnstile";
import { planOptions, site } from "@/content/site";

/** 다른 곳(모바일 하단 버튼 등)에서 문의 리모컨을 열 때 쓰는 이벤트 */
export const QUICK_OPEN_EVENT = "nova:quick-open";

type Field = "name" | "phone" | "agree";

// 우측 하단 '프로젝트 문의하기' 버튼 → 펼쳐지는 간단 문의 리모컨. 접수는 메인 문의폼과 같은 /api/inquiry 사용
export function QuickInquiry() {
  const [open, setOpen] = useState(false);
  const [hideLauncher, setHideLauncher] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [captchaFail, setCaptchaFail] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const needCaptcha = Boolean(site.turnstileSiteKey);

  const close = useCallback(() => {
    setOpen(false);
    launcher.current?.focus();
  }, []);

  // 열기 이벤트 + Esc 닫기
  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open && close();
    window.addEventListener(QUICK_OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(QUICK_OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // 열리면 첫 칸으로 포커스
  useEffect(() => {
    if (open)
      panel.current
        ?.querySelector<HTMLInputElement>("input[name=name]")
        ?.focus();
  }, [open]);

  // 메인 문의폼·푸터가 보이는 동안은 버튼을 숨김 (같은 폼이 두 개 보이지 않게)
  useEffect(() => {
    const targets = ["contact", "footer"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!targets.length) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) =>
        e.isIntersecting ? seen.add(e.target) : seen.delete(e.target),
      );
      setHideLauncher(seen.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending) return;
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e: Partial<Record<Field, string>> = {};
    const phone = String(fd.get("phone") ?? "").replace(/[^0-9]/g, "");
    if (!String(fd.get("name") ?? "").trim()) e.name = "이름을 적어주세요.";
    if (phone.length < 9 || phone.length > 11)
      e.phone = "연락 가능한 번호를 적어주세요.";
    if (!fd.get("agree")) e.agree = "개인정보 수집·이용에 동의해주세요.";
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus(null);
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    if (needCaptcha && !token) {
      setStatus(
        captchaFail
          ? "스팸 방지 확인이 끝나지 않았습니다. 새로고침하거나 카카오톡으로 문의해주세요."
          : "스팸 방지 확인이 끝날 때까지 잠시만 기다려주세요.",
      );
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          plan: fd.get("plan"),
          message: fd.get("message"),
          services: [],
          agree: Boolean(fd.get("agree")),
          website: fd.get("website"),
          turnstile: token,
        }),
      });
      const out = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };
      if (res.ok && out.ok) {
        form.reset();
        setDone(true);
      } else {
        if (out.errors) setErrors(out.errors as Partial<Record<Field, string>>);
        setStatus(out.message ?? "입력 내용을 다시 확인해주세요.");
      }
    } catch {
      setStatus(
        "네트워크 문제로 보내지 못했습니다. 잠시 후 다시 시도해주세요.",
      );
    } finally {
      setSending(false);
      setToken("");
      setResetKey((k) => k + 1);
    }
  }

  const inv = (k: Field) =>
    errors[k]
      ? { "aria-invalid": true as const, "aria-describedby": `q-${k}-err` }
      : {};
  const err = (k: Field) =>
    errors[k] ? (
      <span className="err" id={`q-${k}-err`}>
        {errors[k]}
      </span>
    ) : null;

  return (
    <div
      className={`qi${open ? " is-open" : ""}${hideLauncher && !open ? " is-hidden" : ""}`}
    >
      <div
        className={open ? "qi-panel" : undefined}
        id="quick-inquiry"
        role={open ? "dialog" : undefined}
        aria-label={open ? "프로젝트 문의" : undefined}
        ref={panel}
      >
        <button
          type="button"
          className="qi-head"
          onClick={() => (open ? close() : setOpen(true))}
          aria-expanded={open}
          ref={launcher}
        >
          <span className="qi-arrow" aria-hidden="true">
            ↗
          </span>
          <span className="qi-title">
            <small>NOVA STUDIO</small>
            <b>프로젝트 문의하기</b>
          </span>
          <span
            className={`qi-toggle ${open ? "qi-minus" : "qi-plus"}`}
            aria-hidden="true"
          />
          <span className="sr-only">
            {open ? "문의 창 닫기" : "문의 창 열기"}
          </span>
        </button>
        {open && (
          <div className="qi-body">
            {done ? (
              <div className="qi-done" role="status">
                <h3>문의가 접수됐습니다.</h3>
                <p>영업일 기준 1~2일 안에 연락드리겠습니다.</p>
                <button
                  type="button"
                  className="btn btn--line"
                  onClick={() => {
                    setDone(false);
                    close();
                  }}
                >
                  닫기
                </button>
              </div>
            ) : (
              <>
                <h3 className="qi-lead">좋은 콘텐츠, 여기서 시작해요.</h3>
                <p className="qi-sub">
                  짧게 남겨주시면 상황을 듣고 맞는 방향을 안내드릴게요.
                </p>
                <form
                  className="qi-form"
                  noValidate
                  onSubmit={onSubmit}
                  aria-label="간단 문의"
                >
                  <div className="qi-row">
                    <div className="f">
                      <label htmlFor="q-name">
                        이름 <i className="req">*</i>
                      </label>
                      <input
                        id="q-name"
                        name="name"
                        placeholder="성함 또는 담당자명"
                        autoComplete="name"
                        maxLength={50}
                        {...inv("name")}
                      />
                      {err("name")}
                    </div>
                    <div className="f">
                      <label htmlFor="q-phone">
                        연락처 <i className="req">*</i>
                      </label>
                      <input
                        id="q-phone"
                        name="phone"
                        placeholder="010-0000-0000"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={20}
                        {...inv("phone")}
                      />
                      {err("phone")}
                    </div>
                  </div>
                  <div className="f">
                    <label htmlFor="q-plan">
                      희망 패키지 <span className="opt">(선택)</span>
                    </label>
                    <select id="q-plan" name="plan" defaultValue="">
                      <option value="">아직 모르겠어요</option>
                      {planOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="f">
                    <label htmlFor="q-message">문의 내용</label>
                    <textarea
                      id="q-message"
                      name="message"
                      placeholder="어떤 영상이 필요하신지 편하게 적어주세요."
                      maxLength={2000}
                    />
                  </div>
                  <label className="agree qi-agree">
                    <input type="checkbox" name="agree" {...inv("agree")} />
                    <span>
                      <i className="req">*</i> 개인정보 수집·이용 동의{" "}
                      <a href="/privacy" target="_blank">
                        보기
                      </a>
                    </span>
                  </label>
                  {err("agree")}
                  {needCaptcha && (
                    <Turnstile
                      siteKey={site.turnstileSiteKey}
                      onToken={(t) => {
                        setToken(t);
                        if (t) setCaptchaFail(false);
                      }}
                      onFail={() => setCaptchaFail(true)}
                      resetKey={resetKey}
                    />
                  )}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hp"
                    aria-hidden="true"
                  />
                  {status && (
                    <p className="qi-status" role="alert">
                      {status}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="btn btn--blue qi-submit"
                    disabled={sending}
                  >
                    {sending ? "보내는 중…" : "문의 보내기"}{" "}
                    <span className="arr">→</span>
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
