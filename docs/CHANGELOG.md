# 변경 기록

## 2026-12-10 — 개발 1단계: 프로젝트 세팅 + 메인 페이지
- Next.js 16 + TypeScript + Tailwind v4 + OpenNext(Cloudflare) 세팅
- 디자인 시스템 v1 토큰 적용, Pretendard(자체 호스팅) + Montserrat(next/font)
- 승인 시안 v1.2를 그대로 메인 페이지로 구현 (히어로, Work, About, Process, Results, Contact, Footer)
- 로고를 명함 기준으로 다시 그린 SVG 패스로 교체 (원본 벡터 받으면 교체)
- 그레인: 실시간 SVG 필터 → 128px 노이즈 이미지 타일 (스크롤 성능)
- 모바일 메뉴(전체 화면), 문의 폼 입력 검증 추가. 실제 접수(DB 저장·알림)는 미연결
- 검색 노출 차단(robots noindex) 상태. 오픈 시 해제
- Cloudflare Workers 런타임에서 Cache Components 사용 시 요청 멈춤 확인 → 비활성화

### 아직 더미/임시인 것
- 성과 수치, 고객사 로고, 사업자 정보, SNS·카카오톡 링크, 히어로 쇼릴 영상, 원본 로고
