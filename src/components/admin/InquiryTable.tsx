"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { removeInquiries } from "@/app/admin/actions";
import type { Inquiry } from "@/lib/inquiry";
import { formatKST, formatPhone, STATUSES } from "@/lib/inquiry";

type Props = {
  items: Inquiry[];
  total: number;
  filtered: boolean;
  q: string;
  status: string;
};

function DeleteSubmit({ count }: { count: number }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn--danger" disabled={pending}>
      {pending ? "삭제 중…" : `${count}건 삭제`}
    </button>
  );
}

/** 문의 목록 + 체크박스 선택 삭제 */
export function InquiryTable({ items, total, filtered, q, status }: Props) {
  const [sel, setSel] = useState<Set<number>>(new Set());
  const allRef = useRef<HTMLInputElement>(null);
  const dlgRef = useRef<HTMLDialogElement>(null);

  // 화면에 보이는 문의 중 선택된 것만 센다 (검색·삭제로 목록이 바뀌어도 안전)
  const picked = items.filter((it) => sel.has(it.id));
  const count = picked.length;
  const allOn = items.length > 0 && count === items.length;
  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = count > 0 && !allOn;
  }, [count, allOn]);

  const toggle = (id: number) =>
    setSel((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const toggleAll = () => setSel(allOn ? new Set() : new Set(items.map((it) => it.id)));

  return (
    <>
      <div className="admin-bar">
        <p className="admin-count">
          {filtered ? "검색 결과" : "전체"} {total}건{count > 0 && <b> · {count}건 선택</b>}
        </p>
        {items.length > 0 && (
          <button type="button" className="btn btn--line admin-bulk-del" disabled={count === 0} onClick={() => dlgRef.current?.showModal()}>
            선택 삭제{count > 0 ? ` (${count})` : ""}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="admin-empty">문의가 없습니다.</p>
      ) : (
        <table className="admin-table has-check">
          <thead>
            <tr>
              <th scope="col" className="ck">
                <input ref={allRef} type="checkbox" checked={allOn} onChange={toggleAll} aria-label="이 페이지 문의 전체 선택" />
              </th>
              <th scope="col">접수 일시</th>
              <th scope="col">상태</th>
              <th scope="col">이름</th>
              <th scope="col">회사/채널</th>
              <th scope="col">연락처</th>
              <th scope="col">서비스</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className={sel.has(it.id) ? "is-sel" : undefined}>
                <td className="ck">
                  <input type="checkbox" checked={sel.has(it.id)} onChange={() => toggle(it.id)} aria-label={`${it.name} 문의 선택`} />
                </td>
                <td>
                  <Link href={`/admin/${it.id}`}>{formatKST(it.created_at)}</Link>
                </td>
                <td>
                  <span className={`st st-${STATUSES.indexOf(it.status)}`}>{it.status}</span>
                  {(it.notify === "failed" || it.notify === "skipped") && <span className="st st-fail">메일 실패</span>}
                </td>
                <td>
                  <Link href={`/admin/${it.id}`}>{it.name}</Link>
                </td>
                <td>{it.company || "-"}</td>
                <td>{formatPhone(it.phone)}</td>
                <td>
                  {it.plan && <b className="plan-tag-admin">{it.plan}</b>}
                  {it.services.join(", ") || (it.plan ? "" : "-")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* 삭제 확인창 */}
      <dialog ref={dlgRef} className="admin-dialog" aria-labelledby="del-title">
        <form action={removeInquiries}>
          <h2 id="del-title">문의 {picked.length}건을 삭제할까요?</h2>
          <p>삭제한 문의는 되돌릴 수 없습니다. 필요하면 먼저 CSV로 내려받아 두세요.</p>
          <ul>
            {picked.slice(0, 5).map((it) => (
              <li key={it.id}>
                {it.name}
                <small>
                  {it.company ? `${it.company} · ` : ""}
                  {formatKST(it.created_at)}
                </small>
              </li>
            ))}
            {picked.length > 5 && <li className="more">외 {picked.length - 5}건</li>}
          </ul>
          {picked.map((it) => (
            <input key={it.id} type="hidden" name="ids" value={it.id} />
          ))}
          <input type="hidden" name="q" value={q} />
          <input type="hidden" name="status" value={status} />
          <div className="admin-dialog-btns">
            <button type="button" className="btn btn--line" onClick={() => dlgRef.current?.close()}>
              취소
            </button>
            <DeleteSubmit count={picked.length} />
          </div>
        </form>
      </dialog>
    </>
  );
}
