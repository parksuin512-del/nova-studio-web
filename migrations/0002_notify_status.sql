-- 알림 메일 결과 기록: '' 기록 전(이전 문의), sent 발송, failed 실패, skipped 설정 누락으로 건너뜀
ALTER TABLE inquiries ADD COLUMN notify TEXT NOT NULL DEFAULT '';
