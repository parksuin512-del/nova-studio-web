"use client";

import { useActionState } from "react";
import { changePasswordAction, loginAction } from "@/app/login/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form className="pl-form" action={action}>
      <div className="f">
        <label htmlFor="l-user">아이디</label>
        <input id="l-user" name="username" placeholder="전달받은 아이디" autoComplete="username" autoCapitalize="none" maxLength={30} required />
      </div>
      <div className="f">
        <label htmlFor="l-pw">비밀번호</label>
        <input id="l-pw" name="password" type="password" placeholder="비밀번호" autoComplete="current-password" maxLength={100} required />
      </div>
      {state?.message && (
        <p className="pl-err" role="alert">
          {state.message}
        </p>
      )}
      <button className="btn btn--blue pl-btn" type="submit" disabled={pending}>
        {pending ? "확인 중…" : "로그인"} <span className="arr">→</span>
      </button>
    </form>
  );
}

export function PasswordForm({ first }: { first: boolean }) {
  const [state, action, pending] = useActionState(changePasswordAction, undefined);
  return (
    <form className="pl-form" action={action}>
      <div className="f">
        <label htmlFor="p-cur">{first ? "전달받은 임시 비밀번호" : "현재 비밀번호"}</label>
        <input id="p-cur" name="current" type="password" autoComplete="current-password" maxLength={100} required />
      </div>
      <div className="f">
        <label htmlFor="p-new">새 비밀번호</label>
        <input id="p-new" name="next" type="password" autoComplete="new-password" placeholder="영문+숫자 8자 이상" maxLength={100} required />
      </div>
      <div className="f">
        <label htmlFor="p-cf">새 비밀번호 확인</label>
        <input id="p-cf" name="confirm" type="password" autoComplete="new-password" maxLength={100} required />
      </div>
      {state?.message && (
        <p className="pl-err" role="alert">
          {state.message}
        </p>
      )}
      <button className="btn btn--blue pl-btn" type="submit" disabled={pending}>
        {pending ? "저장 중…" : "비밀번호 바꾸기"} <span className="arr">→</span>
      </button>
    </form>
  );
}
