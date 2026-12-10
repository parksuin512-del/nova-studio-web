-- 문의 접수 테이블 (2차 B 단계)
CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  name TEXT NOT NULL,
  company TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  services TEXT NOT NULL DEFAULT '[]',   -- JSON 배열
  quantity TEXT NOT NULL DEFAULT '',
  budget TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT '신규' CHECK (status IN ('신규', '상담 중', '계약 완료', '상담 종료')),
  memo TEXT NOT NULL DEFAULT '',
  updated_at TEXT,
  dedup_key TEXT NOT NULL,               -- 같은 내용 연속 접수 차단용 (연락처+내용 해시)
  ip_hash TEXT NOT NULL DEFAULT ''       -- 접수 횟수 제한용 (IP 원문은 저장하지 않음)
);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries (status);
CREATE INDEX IF NOT EXISTS idx_inquiries_dedup ON inquiries (dedup_key, created_at);
CREATE INDEX IF NOT EXISTS idx_inquiries_ip ON inquiries (ip_hash, created_at);
