"use client";

import { useState, type FormEvent } from "react";
import { budgets, caseStudies, clients, fit, quantities, services, site } from "@/content/site";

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
  const no = caseStudies.length || clients.length ? "/06" : "/05";

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (sending) return; // 중복 제출 방지
    const form = ev.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus(null);
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setSending(true);
    // TODO(B 단계): /api/inquiry 로 전송 → D1 저장 + Turnstile 서버 검증 + 알림 메일
    setStatus("지금은 미리보기 버전이라 문의가 실제로 접수되지 않습니다. 접수 기능은 다음 단계에서 연결됩니다.");
    setSending(false);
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
          {status && (
            <p className="form-status" role="status">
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
