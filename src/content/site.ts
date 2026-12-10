// 메인 페이지 콘텐츠. 관리자 기능(Supabase)이 붙기 전까지는 이 파일에서 수정합니다.
// TODO 표시는 노바에게 실제 자료를 받아 교체해야 하는 값입니다.

export const site = {
  name: "노바스튜디오",
  nameEn: "NOVA STUDIO",
  tagline: "Creative Media Production",
  description:
    "숏폼 기획, 대본, 현장 촬영, 편집, SNS 채널 운영까지 한 팀이 맡는 콘텐츠 제작 스튜디오, 노바스튜디오.",
  // TODO: 도메인 구매 후 교체
  url: "https://nova-studio-web.workers.dev",
  // TODO: 실제 카카오톡 채널 링크
  kakaoUrl: "#contact",
  social: [
    { label: "Instagram", href: "#footer" }, // TODO
    { label: "YouTube", href: "#footer" }, // TODO
    { label: "Blog", href: "#footer" }, // TODO
  ],
  // TODO: 사업자 정보
  legal: {
    owner: "대표 OOO",
    bizNo: "사업자등록번호 000-00-00000",
    email: "hello@novastudio.example",
  },
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export type Work = {
  title: string;
  sub: string;
  image: string;
  video: string;
  duration: string;
  href: string;
};

// 영상 속 인물의 포트폴리오 게시 동의를 받은 작업만 공개합니다.
export const works: Work[] = [
  { title: "중고차 매물 리뷰 숏츠", sub: "테슬라 모델3", image: "/images/w-tesla.webp", video: "/videos/w-tesla.mp4", duration: "01:02", href: "#work" },
  { title: "세무사 인터뷰 숏츠", sub: "AI 부정행위 이슈", image: "/images/w-tax-ai.webp", video: "/videos/w-tax-ai.mp4", duration: "00:35", href: "#work" },
  { title: "세무 기장 메타 광고", sub: "광고 소재", image: "/images/w-tax-ad.webp", video: "/videos/w-tax-ad.mp4", duration: "00:43", href: "#work" },
  { title: "직장인 정보 숏츠", sub: "퇴사 서류 TOP3", image: "/images/w-resign.webp", video: "/videos/w-resign.mp4", duration: "00:30", href: "#work" },
  { title: "병원 대상 정보 숏츠", sub: "원장님 인터뷰", image: "/images/w-clinic.webp", video: "/videos/w-clinic.mp4", duration: "00:34", href: "#work" },
  { title: "중고차 광고 숏츠", sub: "아반떼 AD", image: "/images/w-avante.webp", video: "/videos/w-avante.mp4", duration: "01:24", href: "#work" },
];

export const steps = [
  { no: "01", ko: "기획", en: "Planning", text: "채널과 고객을 보고, 무엇을 찍어야 반응이 오는지부터 정합니다.", image: "/images/p-plan.webp", alt: "휴대폰을 보며 이야기하는 숏츠 출연자" },
  { no: "02", ko: "대본", en: "Script", text: "말하는 사람의 말투로 씁니다. 읽는 티가 나지 않게요.", image: "/images/p-script.webp", alt: "상담 요청 체크리스트가 담긴 숏츠 장면" },
  { no: "03", ko: "촬영", en: "Production", text: "장비를 챙겨 현장으로 갑니다. 대표님은 카메라 앞에서 말씀만 하시면 됩니다.", image: "/images/bts-1.webp", alt: "야외 인터뷰 촬영 현장" },
  { no: "04", ko: "편집", en: "Post", text: "첫 3초 구성, 자막, 색, 사운드까지 한 흐름으로 마감합니다.", image: "/images/p-edit.webp", alt: "엔진룸을 확인하는 중고차 숏츠 장면" },
  { no: "05", ko: "운영", en: "Channel", text: "올린 뒤 반응을 보고 다음 편에 바로 반영합니다.", image: "/images/p-run.webp", alt: "원장님 인터뷰 숏츠 장면" },
];

export const caseStudy = {
  client: "중고차 매입·판매 채널",
  scope: "숏폼 · 광고 소재 제작",
  before: "영상은 꾸준히 올렸지만 조회수와 문의가 늘지 않았습니다.",
  after:
    "타깃 고객이 실제로 검색하는 주제로 기획을 다시 잡고, 쇼츠로 유입해 롱폼으로 신뢰를 쌓는 구조로 바꿨습니다.",
  // TODO: 실제 수치로 교체 (없으면 결과 문장으로 대체)
  numbers: [
    { value: "00만", label: "대표 영상 조회수" },
    { value: "+0.0만", label: "구독자 증가" },
    { value: "0배", label: "월 문의 수" },
  ],
  image: "/images/w-avante.webp",
  duration: "01:24",
};

// TODO: 고객사 로고 (단색 SVG)
export const clients = ["CLIENT", "CLIENT", "CLIENT", "CLIENT", "CLIENT", "CLIENT"];

export const services = ["숏폼 제작", "유튜브 롱폼", "광고 영상", "SNS 채널 운영", "아직 잘 모르겠어요"];

export const fit = [
  "영상을 올리고는 있지만 반응이 없는 브랜드",
  "기획부터 맡길 팀이 필요한 대표님",
  "최저가보다 오래 함께할 파트너를 찾는 분",
];
