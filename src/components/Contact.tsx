"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PLAN_EVENT } from "./pricing/PlanButton";
import { Turnstile } from "./Turnstile";
import { budgets, caseStudies, clients, fit, planOptions, quantities, services, site } from "@/content/site";

type Field = "name" | "phone" | "email" | "message" | "agree";
type Errors = Partial<Record<Field, string>>;

// 브라우저 검증 (서버 검증은 B 단계에서 같은 규칙으로 한 번 더 합니다)
function validate(fd: FormData): Errors {
  const e: Errors = {};
  const name = String(fd.get("name") ?? "").trim();
  const phone = String(fd.get("phone") ?? "").replace(/[^0-9]/g, "");
  const email = String(fd.get("email") ?? "").trim();
  const message = String(fd.get("message") ?? "").trim();
  if (!name) e.name = "이름 또는 담당자명을 적어주세요.";
  if (phone.length < 9 || phone.length > 11) e.phone = "연락 가능한 번호를 적어주세요.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "이메일 주소를 확인해주세요.";
  if (message.length > 2000) e.message = "2,000자 이내로 적어주세요.";
  if (!fd.get("agree")) e.agree = "개인정보 수집·이용에 동의해주세요.";
  return e;
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const no = caseStudies.length || clients.length ? "/08" : "/07";

  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [captchaFail, setCaptchaFail] = useState(false);
  const [done, setDone] = useState(false);
  const needCaptcha = Boolean(site.turnstileSiteKey);
  // 가격표에서 누른 패키지를 '희망 패키지'에 자동 선택
  const [plan, setPlan] = useState("");
  useEffect(() => {
    const on = (e: Event) => {
      const v = String((e as CustomEvent).detail ?? "");
      if (planOptions.includes(v)) setPlan(v);
    };
    window.addEventListener(PLAN_EVENT, on);
    return () => window.removeEventListener(PLAN_EVENT, on);
  }, []);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending) return; // 중복 제출 방지
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus(null);
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    if (needCaptcha && !token) {
      setStatus(captchaFail ? "스팸 방지 확인이 끝나지 않았습니다. 아래 안내를 확인해주세요." : "스팸 방지 확인이 끝날 때까지 잠시만 기다려주세요.");
      return;
    }
    setSending(true);
    setDone(false);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          company: fd.get("company"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          services: fd.getAll("services"),
          plan: fd.get("plan"),
          quantity: fd.get("quantity"),
          budget: fd.get("budget"),
          message: fd.get("message"),
          agree: Boolean(fd.get("agree")),
          website: fd.get("website"),
          turnstile: token,
        }),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Errors };
      if (res.ok && out.ok) {
        form.reset();
        setPlan("");
        setDone(true);
        setStatus("문의가 접수됐습니다. 영업일 기준 1~2일 안에 연락드리겠습니다.");
      } else {
        if (out.errors) setErrors(out.errors);
        setStatus(out.message ?? "입력 내용을 다시 확인해주세요.");
      }
    } catch {
      setStatus("네트워크 문제로 보내지 못했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setSending(false);
      setToken("");
      setResetKey((k) => k + 1);
    }
  }

  const inv = (k: Field) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});
  const err = (k: Field) =>
    errors[k] ? (
      <span className="err" id={`${k}-err`}>
        {errors[k]}
      </span>
    ) : null;

  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <p className="idx">
            <b>{no}</b>Contact
          </p>
          <h2 className="h2" id="contact-title">
            좋은 콘텐츠의 시작,
            <br />
            함께 이야기해 볼까요?
          </h2>
          <p className="note">
            어떤 영상을 만들어야 할지 아직 정하지 못하셨더라도 괜찮습니다. 브랜드에 맞는 콘텐츠 방향부터 함께
            고민하겠습니다.
          </p>
          <ul className="fit">
            {fit.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {site.kakaoUrl && (
            <a href={site.kakaoUrl} className="kakao" target="_blank" rel="noopener noreferrer">
              카카오톡으로 먼저 물어보기 <span aria-hidden="true">→</span>
            </a>
          )}
        </div>

        <form className="form" aria-label="프로젝트 문의" noValidate onSubmit={onSubmit}>
          <div className="f">
            <label htmlFor="f-name">
              이름 / 담당자명 <i className="req">*</i>
            </label>
            <input id="f-name" name="name" placeholder="홍길동" autoComplete="name" maxLength={50} {...inv("name")} />
            {err("name")}
          </div>
          <div className="f">
            <label htmlFor="f-company">회사 / 채널명</label>
            <input id="f-company" name="company" placeholder="회사명 또는 채널명" autoComplete="organization" maxLength={80} />
          </div>
          <div className="f">
            <label htmlFor="f-phone">
              연락처 <i className="req">*</i>
            </label>
            <input
              id="f-phone"
              name="phone"
              placeholder="휴대폰 번호"
              inputMode="tel"
              autoComplete="tel"
              maxLength={20}
              {...inv("phone")}
            />
            {err("phone")}
          </div>
          <div className="f">
            <label htmlFor="f-email">
              이메일 <span className="opt">(선택)</span>
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              maxLength={120}
              {...inv("email")}
            />
            {err("email")}
          </div>
          <div className="f f--full">
            <label htmlFor="f-plan">
              희망 패키지 <span className="opt">(선택)</span>
            </label>
            <select id="f-plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
              <option value="">선택해주세요</option>
              {planOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <fieldset className="f f--full">
            <legend>
              필요한 서비스 <span className="opt">(여러 개 선택 가능)</span>
            </legend>
            <div className="chips">
              {services.map((s) => (
                <label key={s}>
                  <input type="checkbox" name="services" value={s} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="f">
            <label htmlFor="f-qty">
              희망 제작 수량 <span className="opt">(선택)</span>
            </label>
            <select id="f-qty" name="quantity" defaultValue="">
              <option value="">선택해주세요</option>
              {quantities.map((q) => (
                <option key={q}>{q}</option>
              ))}
            </select>
          </div>
          <div className="f">
            <label htmlFor="f-budget">
              예상 예산 <span className="opt">(선택)</span>
            </label>
            <select id="f-budget" name="budget" defaultValue="">
              <option value="">선택해주세요</option>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="f f--full">
            <label htmlFor="f-message">프로젝트 상세 내용</label>
            <textarea
              id="f-message"
              name="message"
              placeholder="어떤 영상을, 언제까지, 어디에 올리실 계획인지 편하게 적어주세요. 정해진 게 없어도 괜찮습니다."
              maxLength={2000}
              {...inv("message")}
            />
            {err("message")}
          </div>
          <div className="f f--full">
            <label className="agree">
              <input type="checkbox" name="agree" {...inv("agree")} />
              <span>
                <i className="req">*</i> 개인정보 수집·이용에 동의합니다. (이름, 연락처, 이메일 등 / 상담 목적){" "}
                <a href="/privacy" target="_blank">
                  전문 보기
                </a>
              </span>
            </label>
            {err("agree")}
          </div>
          {needCaptcha && (
            <div className="f f--full">
              <Turnstile
                siteKey={site.turnstileSiteKey}
                onToken={(t) => {
                  setToken(t);
                  if (t) setCaptchaFail(false);
                }}
                onFail={() => setCaptchaFail(true)}
                resetKey={resetKey}
              />
              {captchaFail && !token && (
                <p className="captcha-help" role="status">
                  스팸 방지 확인이 보이지 않거나 끝나지 않나요? 광고 차단 기능을 잠시 끄거나 새로고침해 주세요.
                  {site.legal.email && (
                    <>
                      {" "}
                      또는 <a href={`mailto:${site.legal.email}`}>{site.legal.email}</a>로 문의해 주세요.
                    </>
                  )}
                  {site.kakaoUrl && (
                    <>
                      {" "}
                      <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer">
                        카카오톡으로 문의하기
                      </a>
                    </>
                  )}
                </p>
              )}
            </div>
          )}
          {/* 봇 차단용 숨은 칸 (사람에게는 보이지 않음) */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-website">웹사이트</label>
            <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {status && (
            <p className={`form-status${done ? " is-done" : ""}`} role="status">
              {status}
            </p>
          )}
          <div className="submit">
            <small>영업일 기준 1~2일 안에 연락드립니다.</small>
            <button className="btn btn--blue btn--l" type="submit" disabled={sending}>
              {sending ? "보내는 중…" : "문의 보내기"} <span className="arr">→</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
