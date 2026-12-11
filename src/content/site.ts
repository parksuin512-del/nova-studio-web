// 메인 페이지 콘텐츠. 관리자 기능(3차 예정) 전까지는 이 파일에서 수정합니다.
// 원칙: 실제 자료가 없으면 비워 두고, 비어 있는 항목은 화면에 나오지 않습니다. 지어낸 값을 넣지 않습니다.

export const site = {
  name: "노바스튜디오",
  nameEn: "NOVA STUDIO",
  tagline: "Creative Media Production",
  title: "노바스튜디오 | 숏폼 기획·촬영·편집 콘텐츠 제작",
  description:
    "숏폼 기획, 대본, 현장 촬영, 편집, SNS 채널 운영까지 함께하는 콘텐츠 제작 스튜디오, 노바스튜디오.",
  // 도메인 구매 전에는 미리보기 주소. canonical 은 도메인 확정 후에만 넣습니다.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova-studio-web.so0oin.workers.dev",
  // Cloudflare Turnstile 사이트 키 (공개값). 비어 있으면 위젯을 띄우지 않음
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAGpTHnCkV1Eb3ylf",
  // 실제 카카오톡 채널 주소를 받으면 입력 (빈 값이면 버튼 숨김)
  kakaoUrl: "https://pf.kakao.com/_UlxinX/chat",
  // 실제 계정 주소를 받으면 입력 (빈 값이면 숨김)
  social: [
    { label: "Instagram", href: "" },
    { label: "YouTube", href: "" },
  ],
  // 사업자 정보: 노바에게 받은 실제 값만 입력 (빈 값이면 푸터에서 숨김)
  legal: {
    owner: "",
    bizNo: "",
    email: "",
  },
};

// 다른 페이지(/work, /privacy)에서도 동작하도록 "/#..." 형태
export const nav = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Service", href: "/#service" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export const workTypes = ["숏폼", "롱폼", "광고"] as const;
export type WorkType = (typeof workTypes)[number];

// 업종 분류 (노바 요청 2026-12-11). 작업물이 없는 업종은 화면에서 숨겨짐
export const workCategories = ["세무사", "노무사", "중고차"] as const;
export type WorkCategory = (typeof workCategories)[number];

export type Work = {
  title: string;
  sub: string; // 주제
  type: WorkType;
  category?: WorkCategory; // 업종
  image: string;
  video: string;
  duration: string;
  ratio: "9:16" | "16:9";
  client?: string; // 고객사·채널명 (공개 허락 받은 경우만)
  roles?: string[]; // 담당 범위: 기획, 대본, 촬영, 편집, 운영
  views?: string; // 확인된 조회수만 (캡처로 검증된 값)
};

// 영상 속 인물의 포트폴리오 게시 동의를 받은 작업만 공개합니다.
// TODO(노바 자료): client, roles, views 는 받는 대로 입력
export const works: Work[] = [
  { title: "세무사 정보 숏츠", sub: "돈 낭비 TOP3", type: "숏폼", category: "세무사", image: "/images/w-tax-waste.webp", video: "/videos/w-tax-waste.mp4", duration: "00:28", ratio: "9:16" },
  { title: "세무사 정보 숏츠", sub: "자주 받는 질문 TOP3", type: "숏폼", category: "세무사", image: "/images/w-tax-faq.webp", video: "/videos/w-tax-faq.mp4", duration: "00:31", ratio: "9:16" },
  { title: "세무사 정보 숏츠", sub: "2027 자동차 세금 혜택", type: "숏폼", category: "세무사", image: "/images/w-tax-car.webp", video: "/videos/w-tax-car.mp4", duration: "00:29", ratio: "9:16" },
  { title: "세무사 인터뷰 숏츠", sub: "AI와 세무사의 미래", type: "숏폼", category: "세무사", image: "/images/w-tax-aijob.webp", video: "/videos/w-tax-aijob.mp4", duration: "00:31", ratio: "9:16" },
  { title: "세무사 인터뷰 숏츠", sub: "세무사 시험 160문제", type: "숏폼", category: "세무사", image: "/images/w-tax-exam.webp", video: "/videos/w-tax-exam.mp4", duration: "00:35", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "신고해야 하는 회사", type: "숏폼", category: "노무사", image: "/images/w-labor-report.webp", video: "/videos/w-labor-report.mp4", duration: "00:51", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "3.3% 떼고 퇴직금", type: "숏폼", category: "노무사", image: "/images/w-labor-severance.webp", video: "/videos/w-labor-severance.mp4", duration: "00:46", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "단기 근무 급여명세서", type: "숏폼", category: "노무사", image: "/images/w-labor-payslip.webp", video: "/videos/w-labor-payslip.mp4", duration: "00:42", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "직원 감시 CCTV", type: "숏폼", category: "노무사", image: "/images/w-labor-cctv.webp", video: "/videos/w-labor-cctv.mp4", duration: "00:41", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "청년고용지원금", type: "숏폼", category: "노무사", image: "/images/w-labor-youth.webp", video: "/videos/w-labor-youth.mp4", duration: "00:37", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "취업준비생 현실", type: "숏폼", category: "노무사", image: "/images/w-labor-hidden.webp", video: "/videos/w-labor-hidden.mp4", duration: "00:33", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "직원 4명 vs 5명", type: "숏폼", category: "노무사", image: "/images/w-labor-5ppl.webp", video: "/videos/w-labor-5ppl.mp4", duration: "00:38", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "1억 줘도 안 하는 상담", type: "숏폼", category: "노무사", image: "/images/w-labor-consult.webp", video: "/videos/w-labor-consult.mp4", duration: "00:24", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "미용실과 노무사", type: "숏폼", category: "노무사", image: "/images/w-labor-salon.webp", video: "/videos/w-labor-salon.mp4", duration: "00:31", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "헤어샵과 노무사", type: "숏폼", category: "노무사", image: "/images/w-labor-hair.webp", video: "/videos/w-labor-hair.mp4", duration: "00:40", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "네일샵 노무 상담", type: "숏폼", category: "노무사", image: "/images/w-labor-nail.webp", video: "/videos/w-labor-nail.mp4", duration: "00:42", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "병원 직원관리 TOP3", type: "숏폼", category: "노무사", image: "/images/w-labor-clinic.webp", video: "/videos/w-labor-clinic.mp4", duration: "00:38", ratio: "9:16" },
  { title: "노무사 정보 숏츠", sub: "단톡방 집단 따돌림", type: "숏폼", category: "노무사", image: "/images/w-labor-bully.webp", video: "/videos/w-labor-bully.mp4", duration: "00:35", ratio: "9:16" },
  { title: "중고차 매물 리뷰 숏츠", sub: "테슬라 모델3", type: "숏폼", category: "중고차", image: "/images/w-tesla.webp", video: "/videos/w-tesla.mp4", duration: "01:02", ratio: "9:16" },
  { title: "중고차 검차 숏츠", sub: "말리부", type: "숏폼", category: "중고차", image: "/images/w-car-malibu-check.webp", video: "/videos/w-car-malibu-check.mp4", duration: "01:28", ratio: "9:16" },
  { title: "중고차 정보 숏츠", sub: "니로 · 대출 사기 주의", type: "숏폼", category: "중고차", image: "/images/w-car-niro-scam.webp", video: "/videos/w-car-niro-scam.mp4", duration: "01:17", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "제네시스 G80 (RG3)", type: "숏폼", category: "중고차", image: "/images/w-car-rg3.webp", video: "/videos/w-car-rg3.mp4", duration: "01:17", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "벤츠 G바겐", type: "숏폼", category: "중고차", image: "/images/w-car-gclass.webp", video: "/videos/w-car-gclass.mp4", duration: "01:13", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "제네시스 G80", type: "숏폼", category: "중고차", image: "/images/w-car-g80.webp", video: "/videos/w-car-g80.mp4", duration: "01:13", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "투싼 NX4", type: "숏폼", category: "중고차", image: "/images/w-car-tucson-nx4.webp", video: "/videos/w-car-tucson-nx4.mp4", duration: "01:07", ratio: "9:16" },
  { title: "중고차 검차 숏츠", sub: "BMW 430i", type: "숏폼", category: "중고차", image: "/images/w-car-430i-check.webp", video: "/videos/w-car-430i-check.mp4", duration: "01:08", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "말리부", type: "숏폼", category: "중고차", image: "/images/w-car-malibu.webp", video: "/videos/w-car-malibu.mp4", duration: "00:45", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "레이", type: "숏폼", category: "중고차", image: "/images/w-car-ray.webp", video: "/videos/w-car-ray.mp4", duration: "01:04", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "트레일블레이저", type: "숏폼", category: "중고차", image: "/images/w-car-trailblazer.webp", video: "/videos/w-car-trailblazer.mp4", duration: "01:22", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "아우디 A7", type: "숏폼", category: "중고차", image: "/images/w-car-a7.webp", video: "/videos/w-car-a7.mp4", duration: "01:42", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "니로", type: "숏폼", category: "중고차", image: "/images/w-car-niro.webp", video: "/videos/w-car-niro.mp4", duration: "01:20", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "더 뉴 K8", type: "숏폼", category: "중고차", image: "/images/w-car-k8.webp", video: "/videos/w-car-k8.mp4", duration: "01:24", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "K3", type: "숏폼", category: "중고차", image: "/images/w-car-k3.webp", video: "/videos/w-car-k3.mp4", duration: "01:08", ratio: "9:16" },
  { title: "중고차 거래 숏츠", sub: "투싼 · 스포티지", type: "숏폼", category: "중고차", image: "/images/w-car-tucson-sportage.webp", video: "/videos/w-car-tucson-sportage.mp4", duration: "01:55", ratio: "9:16" },
  { title: "세무사 인터뷰 숏츠", sub: "AI 부정행위 이슈", type: "숏폼", category: "세무사", image: "/images/w-tax-ai.webp", video: "/videos/w-tax-ai.mp4", duration: "00:35", ratio: "9:16" },
  { title: "세무 기장 메타 광고", sub: "SNS 광고 소재", type: "광고", category: "세무사", image: "/images/w-tax-ad.webp", video: "/videos/w-tax-ad.mp4", duration: "00:43", ratio: "9:16" },
  { title: "직장인 정보 숏츠", sub: "퇴사 서류 TOP3", type: "숏폼", category: "노무사", image: "/images/w-resign.webp", video: "/videos/w-resign.mp4", duration: "00:30", ratio: "9:16" },
  { title: "병원 대상 정보 숏츠", sub: "원장님 인터뷰", type: "숏폼", category: "노무사", image: "/images/w-clinic.webp", video: "/videos/w-clinic.mp4", duration: "00:34", ratio: "9:16" },
  { title: "중고차 광고 숏츠", sub: "아반떼 AD", type: "광고", category: "중고차", image: "/images/w-avante.webp", video: "/videos/w-avante.mp4", duration: "01:24", ratio: "9:16" },
];

// 메인 Selected Work 대표작 (노바 승인 2026-12-11: 메인은 8편만, 나머지는 /work). 순서대로 노출
const featuredVideos = [
  "/videos/w-avante.mp4",
  "/videos/w-tax-ai.mp4",
  "/videos/w-labor-cctv.mp4",
  "/videos/w-tesla.mp4",
  "/videos/w-tax-ad.mp4",
  "/videos/w-labor-report.mp4",
  "/videos/w-tax-waste.mp4",
  "/videos/w-labor-5ppl.mp4",
];
export const featuredWorks: Work[] = featuredVideos.flatMap((v) => works.filter((w) => w.video === v));

export const strengths = [
  { ko: "업종·타깃 맞춤 기획", text: "누가 보는 영상인지부터 정합니다. 업종과 고객이 실제로 궁금해하는 주제로 기획합니다." },
  { ko: "전문 지식을 담은 대본", text: "세무, 의료, 자동차처럼 설명이 필요한 분야도 정확하게, 말하듯 쉽게 씁니다." },
  { ko: "전문 장비 방문 촬영", text: "카메라, 조명, 마이크를 챙겨 현장으로 찾아갑니다. 대표님은 말씀만 하시면 됩니다." },
  { ko: "브랜드 맞춤 편집 디자인", text: "자막, 색, 그래픽을 브랜드에 맞춰 통일합니다. 어느 영상을 봐도 같은 채널로 보이게요." },
  { ko: "업로드·운영 지원", text: "제목, 설명, 썸네일, 업로드 일정까지 챙깁니다. 만들고 끝나지 않습니다." },
  { ko: "반응 분석 후 후속 기획", text: "올린 뒤 조회 흐름과 댓글을 보고, 다음 영상 기획에 바로 반영합니다." },
];

// WHY US 비교표 (노바 요청 2026-12-11, 문구는 노바가 나중에 직접 다듬을 예정)
export const compareRows = ["비용", "전문성", "지속성", "채널 이해"];
export const compareCols = [
  {
    ko: "영상 담당 채용",
    en: "In-house Hire",
    cells: ["연봉, 4대 보험, 장비까지 매달 고정비", "기획·촬영·편집을 한 사람이 모두 감당", "담당자가 그만두면 채널도 멈춤", "편집은 해도 채널 키우는 건 별개 문제"],
  },
  {
    ko: "노바스튜디오",
    en: "Content Partner",
    pick: true,
    cells: ["필요한 만큼, 편당 또는 월 정기로", "기획부터 편집까지 한 곳에서 책임", "정기 제작으로 업로드 일정이 끊기지 않음", "직접 채널을 운영하며 반응을 보는 팀"],
  },
  {
    ko: "외주 · 프리랜서",
    en: "Freelance",
    cells: ["싸 보여도 수정마다 추가 비용", "사람마다 실력 차이가 커서 고르기 어려움", "건마다 따로 맡겨 톤이 매번 달라짐", "납품하면 끝, 이후 전략은 없음"],
  },
];

export const serviceList = [
  {
    en: "Short-form Content",
    ko: "숏폼 콘텐츠 제작",
    text: "인스타그램 릴스, 유튜브 쇼츠 등 짧은 영상에 최적화된 콘텐츠를 제작합니다.",
    link: { label: "숏폼 작업 보기", href: "/work?type=숏폼" },
  },
  {
    en: "YouTube Content",
    ko: "유튜브 롱폼 제작",
    text: "브랜드의 전문성과 신뢰도를 전달하는 유튜브 콘텐츠를 제작합니다.",
    // 롱폼 작업물이 등록되면 /work?type=롱폼 으로 교체
    link: { label: "롱폼 제작 문의", href: "/#contact" },
  },
  {
    en: "Commercial Video",
    ko: "광고 영상 제작",
    text: "메타 광고 및 SNS 광고에 활용할 수 있는 목적 중심의 영상 소재를 제작합니다.",
    link: { label: "광고 작업 보기", href: "/work?type=광고" },
  },
  {
    en: "Channel Management",
    ko: "SNS 채널 운영",
    text: "콘텐츠 기획부터 업로드, 반응 분석까지 지속적인 채널 운영을 지원합니다.",
    link: { label: "채널 운영 문의", href: "/#contact" },
  },
];

export const steps = [
  { no: "01", ko: "기획", en: "Planning", text: "채널과 고객을 보고, 무엇을 찍어야 반응이 오는지부터 정합니다.", image: "/images/p3-plan.webp", alt: "아이디어를 뜻하는 전구 3D 아이콘" },
  { no: "02", ko: "대본", en: "Script", text: "말하는 사람의 말투로 씁니다. 읽는 티가 나지 않게요.", image: "/images/p3-script.webp", alt: "대본 종이와 펜 3D 아이콘" },
  { no: "03", ko: "촬영", en: "Production", text: "장비를 챙겨 현장으로 갑니다. 대표님은 카메라 앞에서 말씀만 하시면 됩니다.", image: "/images/p3-shoot.webp", alt: "카메라 3D 아이콘" },
  { no: "04", ko: "편집", en: "Post", text: "첫 3초 구성, 자막, 색, 사운드까지 한 흐름으로 마감합니다.", image: "/images/p3-edit.webp", alt: "재생 버튼이 있는 편집 모니터 3D 아이콘" },
  { no: "05", ko: "운영", en: "Channel", text: "올린 뒤 반응을 보고 다음 편에 바로 반영합니다.", image: "/images/p3-run.webp", alt: "상승 그래프와 하트 3D 아이콘" },
];

// 성과 사례: 실제 자료(문제→기획 방향→제작 콘텐츠→변화→검증 수치)를 받으면 입력.
// 비어 있으면 Results 섹션 전체가 숨겨집니다.
export type CaseStudy = {
  client: string;
  scope: string;
  problem: string;
  direction: string;
  content: string;
  change: string;
  numbers: { value: string; label: string }[]; // 캡처로 확인된 수치만
  image: string;
  video?: string;
};
export const caseStudies: CaseStudy[] = [];

// 고객사 로고: 노출 허락 받은 단색 로고만. 비어 있으면 영역 숨김.
export const clients: { name: string; logo: string }[] = [];

// PRICING 가격표 (노바 요청 2026-12-11). 이름·가격·수량·항목은 여기서만 수정하면 화면·문의폼·관리자에 함께 반영됩니다.
export type PricingPlan = {
  id: string;
  name: string; // 영문 패키지명
  tagline: string;
  desc: string;
  price: string; // 숫자 부분 (만원 단위)
  count: string; // 제작 수량
  perUnit: string;
  listPrice?: string; // 정상가 (취소선)
  discount?: string; // 할인 혜택
  features: string[];
  bonus?: string; // 강조 혜택 (STARTER 에는 넣지 않음)
  recommended?: boolean;
  formLabel: string; // 문의폼 '희망 패키지'에 들어가는 값
};
const baseFeatures = ["콘텐츠 주제 선정", "대본 작성 및 기획", "전문 장비를 활용한 방문 촬영", "브랜드 맞춤 영상 편집", "SNS 업로드 대행"];
export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "STARTER",
    tagline: "콘텐츠의 시작",
    desc: "숏폼 콘텐츠를 처음 시작하는 브랜드를 위한 패키지",
    price: "60",
    count: "총 6편",
    perUnit: "편당 10만원",
    features: baseFeatures,
    formLabel: "숏폼 6편 / 60만원",
  },
  {
    id: "growth",
    name: "GROWTH",
    tagline: "꾸준한 브랜드 성장",
    desc: "지속적인 콘텐츠 제작과 채널 성장을 원하는 브랜드를 위한 패키지",
    price: "120",
    count: "총 12편",
    perUnit: "편당 10만원",
    features: baseFeatures,
    bonus: "댓글 자동 DM 시스템 무료 구축",
    recommended: true,
    formLabel: "숏폼 12편 / 120만원",
  },
  {
    id: "partnership",
    name: "PARTNERSHIP",
    tagline: "장기 콘텐츠 파트너",
    desc: "장기적인 콘텐츠 운영과 브랜딩을 원하는 브랜드를 위한 패키지",
    price: "300",
    count: "총 36편",
    perUnit: "편당 약 8.3만원",
    listPrice: "360만원",
    discount: "60만원 할인",
    features: baseFeatures,
    bonus: "댓글 자동 DM 시스템 무료 구축",
    formLabel: "숏폼 36편 / 300만원",
  },
];
export const customProject = {
  title: "브랜드에 맞는 맞춤형 콘텐츠가 필요하신가요?",
  text: "유튜브 롱폼, 브랜드 홍보 영상, 기업 인터뷰 등 별도의 콘텐츠 제작은 프로젝트 규모와 목적에 따라 맞춤 견적을 제공합니다.",
  button: "맞춤 제작 문의하기",
  formLabel: "맞춤형 콘텐츠 제작",
};
/** 가격 옆 표시 (빈 문자열이면 숨김). 정상가로 바꿀 때 "" 로 */
export const pricingPromo = "오픈 기념가";
export const pricingNotes = [
  "오픈 기념가는 기간 한정이며, 종료 전 미리 안내드립니다.",
  "모든 금액은 VAT 별도입니다.",
  "출장비는 촬영 지역에 따라 별도로 발생할 수 있습니다.",
  "제작 일정 및 촬영 횟수는 상담을 통해 협의합니다.",
  "표시된 가격은 월 구독료가 아닌 패키지 전체 제작 비용입니다.",
];
/** 문의폼 '희망 패키지' 선택지 (서버 검증에도 같은 목록 사용) */
export const planOptions = [...pricingPlans.map((p) => p.formLabel), customProject.formLabel];

export const services = ["숏폼 콘텐츠 제작", "유튜브 롱폼 제작", "광고 영상 제작", "SNS 채널 운영", "아직 잘 모르겠어요"];
export const quantities = ["1~2편", "3~5편", "6~10편", "월 정기 제작", "아직 미정"];
export const budgets = ["100만 원 미만", "100~300만 원", "300~500만 원", "500만 원 이상", "상담 후 결정"];

export const fit = [
  "영상을 올리고는 있지만 반응이 없는 브랜드",
  "기획부터 맡길 팀이 필요한 대표님",
  "최저가보다 오래 함께할 파트너를 찾는 분",
];
