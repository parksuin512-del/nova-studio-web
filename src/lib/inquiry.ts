// 문의 데이터 규칙: 브라우저와 서버가 같은 기준을 씁니다.
import { budgets, planOptions, quantities, services } from "@/content/site";

export const STATUSES = ["신규", "상담 중", "계약 완료", "상담 종료"] as const;
export type Status = (typeof STATUSES)[number];

export type InquiryInput = {
  name: string;
  company: string;
  phone: string;
  email: string;
  services: string[];
  quantity: string;
  budget: string;
  /** 희망 패키지 (가격표 선택값, 없으면 '') */
  plan: string;
  message: string;
};

export type Inquiry = InquiryInput & {
  id: number;
  created_at: string;
  status: Status;
  memo: string;
  updated_at: string | null;
  /** 알림 메일 결과: '' 기록 전, sent, failed, skipped */
  notify: string;
};

export type FieldErrors = Partial<Record<"name" | "phone" | "email" | "message" | "agree" | "services", string>>;

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

// 서버 검증: 허용된 값만 남기고 길이를 자릅니다.
export function parseInquiry(raw: Record<string, unknown>): { data: InquiryInput; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const phoneDigits = String(raw.phone ?? "").replace(/[^0-9]/g, "");
  const svc = Array.isArray(raw.services) ? raw.services.map(String) : [];
  const data: InquiryInput = {
    name: str(raw.name, 50),
    company: str(raw.company, 80),
    phone: phoneDigits,
    email: str(raw.email, 120),
    services: svc.filter((s) => (services as readonly string[]).includes(s)).slice(0, services.length),
    quantity: (quantities as readonly string[]).includes(String(raw.quantity)) ? String(raw.quantity) : "",
    budget: (budgets as readonly string[]).includes(String(raw.budget)) ? String(raw.budget) : "",
    plan: planOptions.includes(String(raw.plan)) ? String(raw.plan) : "",
    message: str(raw.message, 2000),
  };
  if (!data.name) errors.name = "이름 또는 담당자명을 적어주세요.";
  if (phoneDigits.length < 9 || phoneDigits.length > 11) errors.phone = "연락 가능한 번호를 적어주세요.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "이메일 주소를 확인해주세요.";
  if (String(raw.message ?? "").length > 2000) errors.message = "2,000자 이내로 적어주세요.";
  if (raw.agree !== true) errors.agree = "개인정보 수집·이용에 동의해주세요.";
  return { data, errors };
}

export function formatPhone(d: string) {
  if (d.length === 11) return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  if (d.length === 10) return d.startsWith("02") ? `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}` : `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  if (d.length === 9) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
  return d;
}

// 한국 시간 표시
export function formatKST(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}

export async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
