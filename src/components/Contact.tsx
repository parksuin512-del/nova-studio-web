"use client";

import { useState, type FormEvent } from "react";
import { fit, services, site } from "@/content/site";

type Errors = Partial<Record<"name" | "phone" | "email" | "services" | "message" | "agree", string>>;

function validate(fd: FormData): Errors {
  const e: Errors = {};
  const name = String(fd.get("name") ?? "").trim();
  const phone = String(fd.get("phone") ?? "").replace(/[^0-9]/g, "");
  const email = String(fd.get("email") ?? "").trim();
  const message = String(fd.get("message") ?? "").trim();
  if (!name) e.name = "이름을 적어주세요.";
  if (phone.length < 9 || phone.length > 11) e.phone = "연락 가능한 번호를 적어주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "이메일 주소를 확인해주세요.";
  if (fd.getAll("services").length === 0) e.services = "필요한 작업을 하나 이상 골라주세요.";
  if (message.length < 10) e.message = "어떤 영상이 필요한지 10자 이상 적어주세요.";
  if (!fd.get("agree")) e.agree = "개인정보 수집·이용에 동의해주세요.";
  return e;
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus(null);
      const first = form.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    // TODO(개발 3단계): Supabase 저장 + Turnstile 검증 + Resend 알림 연결
    setStatus(
      `문의 접수 기능은 아직 연결 전입니다. 급하시면 ${site.legal.email} 또는 카카오톡으로 연락 주세요.`,
    );
  }

  const inv = (k: keyof Errors) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});
  const err = (k: keyof Errors) =>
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
            <b>/05</b>Contact
          </p>
          <h2 className="h2" id="contact-title">
            어떤 영상이
            <br />
            필요하신가요?
          </h2>
          <p className="note">
            모든 문의에 답하지만, 모든 프로젝트를 맡지는 않습니다. 결이 맞는 브랜드와 오래 일하고 싶어서요. 영업일
            기준 1~2일 안에 연락드립니다.
          </p>
          <ul className="fit">
            {fit.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <a href={site.kakaoUrl} className="kakao">
            카카오톡으로 먼저 물어보기 <span aria-hidden="true">→</span>
          </a>
        </div>

        <form className="form" aria-label="프로젝트 문의" noValidate onSubmit={onSubmit}>
          <div className="f">
            <label htmlFor="f-name">
              이름 <i className="req">*</i>
            </label>
            <input id="f-name" name="name" placeholder="홍길동" autoComplete="name" {...inv("name")} />
            {err("name")}
          </div>
          <div className="f">
            <label htmlFor="f-company">회사 / 채널명</label>
            <input id="f-company" name="company" placeholder="노바모터스" autoComplete="organization" />
          </div>
          <div className="f">
            <label htmlFor="f-phone">
              연락처 <i className="req">*</i>
            </label>
            <input
              id="f-phone"
              name="phone"
              placeholder="010-0000-0000"
              inputMode="tel"
              autoComplete="tel"
              {...inv("phone")}
            />
            {err("phone")}
          </div>
          <div className="f">
            <label htmlFor="f-email">
              이메일 <i className="req">*</i>
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              {...inv("email")}
            />
            {err("email")}
          </div>
          <fieldset className="f f--full" {...(errors.services ? { "aria-describedby": "services-err" } : {})}>
            <legend>
              필요한 작업 <i className="req">*</i>
            </legend>
            <div className="chips">
              {services.map((s, i) => (
                <label key={s}>
                  <input type="checkbox" name="services" value={s} defaultChecked={i === 0} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
            {err("services")}
          </fieldset>
          <div className="f f--full">
            <label htmlFor="f-message">
              프로젝트 내용 <i className="req">*</i>
            </label>
            <textarea
              id="f-message"
              name="message"
              placeholder="어떤 영상을, 언제까지, 어디에 올리실 계획인지 편하게 적어주세요."
              {...inv("message")}
            />
            {err("message")}
          </div>
          <div className="f f--full">
            <label className="agree">
              <input type="checkbox" name="agree" {...inv("agree")} />
              <span>
                개인정보 수집·이용에 동의합니다. (이름, 연락처, 이메일 / 상담 목적 / 상담 종료 후 1년 보관){" "}
                <a href="#footer">전문 보기</a>
              </span>
            </label>
            {err("agree")}
          </div>
          {status && (
            <p className="form-status" role="status">
              {status}
            </p>
          )}
          <div className="submit">
            <small>스팸 방지를 위해 Cloudflare Turnstile을 사용합니다.</small>
            <button className="btn btn--blue btn--l" type="submit">
              문의 보내기 <span className="arr">→</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
