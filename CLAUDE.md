# 노바스튜디오 홈페이지 — 작업 규칙

@AGENTS.md

## 프로젝트
- 노바스튜디오(NOVA STUDIO) 공식 홈페이지. 숏폼 기획·대본·촬영·편집·SNS 운영 스튜디오.
- 기획서: https://claude.ai/artifact/Rvy2CoD2kvENSf8XdnexFi
- 디자인 시스템 v1 (승인): https://claude.ai/artifact/FdHTTv8TKF72MwgbqNWn8L
- 승인 시안 v1.2 (캔버스): https://claude.ai/artifact/FhUTsqbiYAiCYNB6TztDhB

## 진행 원칙 (노바 지시, 반드시 지킴)
- 기획 → 디자인 시스템 → 개발 → 테스트 → 배포 순서. 노바 승인 없이 다음 주요 단계로 넘어가지 않는다.
- 승인된 디자인·기능을 임의로 바꾸지 않는다. 바꿔야 하면 이유를 설명하고 먼저 묻는다.
- 불필요하게 복잡한 기술은 넣지 않는다. 로딩 속도와 SEO를 항상 고려한다.
- 외부 서비스 가입, 유료 결제, 실제 배포는 반드시 사전 승인.
- 오류는 원인 분석 + 해결안을 같이 제시. 주요 변경은 docs/CHANGELOG.md에 기록.
- 모든 커뮤니케이션·주석 설명은 한국어.

## 스택
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- 배포: Cloudflare Workers (OpenNext). 개발·테스트 중 무료 플랜, 오픈 직전 $5 유료 전환 (노바 결정 2026-12-10)
- 예정(B 단계): Cloudflare D1(문의 DB) + Cloudflare Access(관리자 로그인) + Turnstile(스팸) + Resend(알림 메일). Supabase 대신 D1·Access로 결정 (노바 2026-12-10). 각 가입·설정은 승인 후
- `cacheComponents`는 Workers에서 요청이 멈춰서 꺼 둠. 다시 켜지 말 것.

## 디자인 규칙 (요약, 상세는 디자인 시스템 문서)
- 토큰은 `src/app/globals.css`의 `@theme`만 사용. 임의 색상·크기 추가 금지.
- 블루 #0B65FE는 버튼 면·사선·밑줄에만. 파란 글자는 `blue-ink`(#4C8DFF).
- 한글 Pretendard(자체 호스팅), 영문 라벨·숫자 Montserrat. 한글엔 자간 넓히기 금지.
- 굵기는 700·600·400만 (Black 900 금지, 노바 지시). 메인 문구 72px(모바일 34px), 선언문 42px, 본문 17px, 보조 텍스트 11px 기준.
- 직각(버튼 2px), 칩·태그만 pill. 스크롤 등장 애니메이션 없음.
- 그림자 사용 가능 (2026-12-10 노바가 "그림자 없음" 규칙 해제). 어두운 배경이라 블루 글로우나 넓게 퍼지는 그림자 위주로, 강조 요소에만.
- 로고는 `public/brand/`의 원본 추출 SVG만 사용. 다시 그리지 말 것.
- 분위기용 사진·이미지는 실제 작업물이 아니어도 됨 (노바 2026-12-11). 작업물(Work) 목록은 노바가 준 영상만. 얼굴 나오는 분은 게시 동의 받은 작업만. 가짜 고객사·수치는 계속 금지

## 구조
- `src/content/site.ts` — 메인 페이지 문구·작업물·수치 (관리자 기능 전까지 여기서 수정)
- `src/components/` — 섹션별 컴포넌트 (Nav, Hero, Work, About, Services, Process, Results, Contact, Footer, MobileCta, Logo), `work/` 작업물 카드·모달·필터
- 페이지: `/` 메인, `/work` 전체 작업물, `/privacy` 개인정보처리방침(초안), `/admin` 문의 관리(Access 보호)
- 문의: `src/app/api/inquiry/route.ts`, 규칙 `src/lib/inquiry.ts`, 관리자 DB `src/lib/admin-db.ts`, 관리자 인증 `src/lib/access.ts`, DB 스키마 `migrations/`
- 비밀값(TURNSTILE_SECRET_KEY, RESEND_API_KEY)은 git 에 넣지 않고 Cloudflare Secret 으로만. 로컬은 `.dev.vars` (예시 `.dev.vars.example`)
- 더미 금지: 실제 자료가 없는 값은 `site.ts`에서 비워 두면 화면에서 숨겨짐
- `public/images/` — WebP 이미지 (긴 변 900px, 히어로 1440px)

## 명령어
- `npm run dev` 로컬 개발 / `npm run build` Next 빌드
- `npm run preview` Cloudflare 런타임으로 로컬 미리보기
- `npx wrangler d1 migrations apply nova-inquiries --local` 로컬 DB 준비 (원격 적용은 노바 승인 후 `--remote`)
- `npm run deploy` 배포 — **노바 승인 없이 실행 금지**
