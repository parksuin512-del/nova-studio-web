import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { serviceList, site } from "@/content/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

// 오픈 전(도메인 연결 전)에는 검색 노출을 막아 둡니다. 오픈 시 NEXT_PUBLIC_INDEXABLE=1 로 전환.
const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "1";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  openGraph: {
    title: "노바스튜디오 NOVA STUDIO",
    description: site.description,
    type: "website",
    locale: "ko_KR",
    siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "노바스튜디오" }],
  },
  twitter: { card: "summary_large_image" },
  // canonical 은 도메인 확정 후 추가 (임시 주소를 canonical 로 고정하지 않음)
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1b1a1a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  alternateName: site.nameEn,
  description: site.description,
  url: site.url,
  image: `${site.url}/og.jpg`,
  areaServed: "KR",
  knowsLanguage: "ko",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "영상 콘텐츠 제작",
    itemListElement: serviceList.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.ko, description: s.text },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={montserrat.variable}>
      <body id="top">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
