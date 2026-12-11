"use client";

import { useActionState, useRef, useEffect } from "react";
import {
  addVideoAction,
  createClientAction,
  resetPasswordAction,
  setupAdminAction,
  type AdminFormState,
} from "@/app/admin/clients/actions";
import { kstToday, VIDEO_CHANNELS } from "@/lib/video";

function Msg({ s }: { s: AdminFormState }) {
  if (!s?.message) return null;
  return (
    <p className={s.ok ? "admin-flash" : "pl-err"} role={s.ok ? "status" : "alert"}>
      {s.message}
    </p>
  );
}

/** 임시 비밀번호는 이 화면에서 한 번만 보여줍니다 */
function TempBox({ s }: { s: AdminFormState }) {
  if (!s?.temp) return null;
  return (
    <div className="pa-temp" role="status">
      <p>
        아래 정보를 고객에게 전달해주세요. <b>이 화면을 벗어나면 다시 볼 수 없어요.</b> 고객은 첫 로그인 때 비밀번호를 바꾸게 됩니다.
      </p>
      <dl>
        <dt>로그인 주소</dt>
        <dd>{typeof window !== "undefined" ? `${window.location.origin}/login` : "/login"}</dd>
        <dt>아이디</dt>
        <dd>{s.username}</dd>
        <dt>임시 비밀번호</dt>
        <dd className="pa-pw">{s.temp}</dd>
      </dl>
    </div>
  );
}

export function SetupForm() {
  const [s, action, pending] = useActionState(setupAdminAction, undefined);
  return (
    <form className="pl-form" action={action}>
      <div className="f">
        <label htmlFor="s-user">관리자 아이디</label>
        <input id="s-user" name="username" placeholder="영문 소문자·숫자 4자 이상" autoCapitalize="none" maxLength={30} required />
      </div>
      <div className="f">
        <label htmlFor="s-pw">비밀번호</label>
        <input id="s-pw" name="password" type="password" autoComplete="new-password" placeholder="영문+숫자 8자 이상" maxLength={100} required />
      </div>
      <div className="f">
        <label htmlFor="s-cf">비밀번호 확인</label>
        <input id="s-cf" name="confirm" type="password" autoComplete="new-password" maxLength={100} required />
      </div>
      <Msg s={s} />
      <button className="btn btn--blue pl-btn" type="submit" disabled={pending}>
        관리자 계정 만들기 <span className="arr">→</span>
      </button>
    </form>
  );
}

export function CreateClientForm() {
  const [s, action, pending] = useActionState(createClientAction, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (s?.ok) ref.current?.reset();
  }, [s]);
  return (
    <div className="pa-box">
      <h2 className="pc-h2">고객 계정 만들기</h2>
      <TempBox s={s} />
      <form className="pa-form-grid" action={action} ref={ref}>
        <div className="f">
          <label htmlFor="c-company">업체명 *</label>
          <input id="c-company" name="company" maxLength={60} required />
        </div>
        <div className="f">
          <label htmlFor="c-user">아이디 *</label>
          <input id="c-user" name="username" placeholder="예: client-abc" autoCapitalize="none" maxLength={30} required />
        </div>
        <div className="f">
          <label htmlFor="c-qty">계약 수량 (선택)</label>
          <input id="c-qty" name="contract_qty" inputMode="numeric" placeholder="예: 36" maxLength={4} />
        </div>
        <div className="f">
          <label htmlFor="c-next">다음 업로드 예정 (선택)</label>
          <input id="c-next" name="next_upload" type="date" />
        </div>
        {!s?.ok && <Msg s={s} />}
        <button className="btn btn--blue" type="submit" disabled={pending}>
          계정 만들고 임시 비밀번호 받기 <span className="arr">→</span>
        </button>
      </form>
    </div>
  );
}

export function ResetPasswordForm({ id }: { id: number }) {
  const [s, action, pending] = useActionState(resetPasswordAction, undefined);
  return (
    <div>
      <TempBox s={s} />
      {!s?.ok && <Msg s={s} />}
      <form action={action}>
        <input type="hidden" name="id" value={id} />
        <button className="btn btn--line" type="submit" disabled={pending}>
          임시 비밀번호 새로 발급
        </button>
      </form>
    </div>
  );
}

export function AddVideoForm({ userId }: { userId: number }) {
  const [s, action, pending] = useActionState(addVideoAction, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (s?.ok) ref.current?.reset();
  }, [s]);
  const today = kstToday();
  return (
    <form className="pa-form-grid" action={action} ref={ref}>
      <input type="hidden" name="user_id" value={userId} />
      <div className="f f--full">
        <label htmlFor="v-url">영상 링크 *</label>
        <input id="v-url" name="url" type="url" placeholder="https://youtube.com/shorts/..." maxLength={500} required />
      </div>
      <div className="f f--full">
        <label htmlFor="v-title">제목 *</label>
        <input id="v-title" name="title" placeholder="예: 말리부 검차" maxLength={100} required />
      </div>
      <div className="f">
        <label htmlFor="v-ch">채널</label>
        <select id="v-ch" name="channel" defaultValue={VIDEO_CHANNELS[0]}>
          {VIDEO_CHANNELS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="f">
        <label htmlFor="v-date">업로드일</label>
        <input id="v-date" name="uploaded_at" type="date" defaultValue={today} required />
      </div>
      <p className="pc-note f--full">유튜브 링크는 썸네일이 자동으로 붙어요. 인스타·틱톡은 기본 이미지로 표시됩니다.</p>
      <Msg s={s} />
      <button className="btn btn--blue f--full" type="submit" disabled={pending}>
        영상 등록하기 <span className="arr">→</span>
      </button>
    </form>
  );
}
