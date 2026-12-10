import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { site } from "@/content/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "노바스튜디오 | 숏폼 기획·촬영·편집 콘텐츠 제작",
  description: site.description,
  openGraph: {
    title: "노바스튜디오 NOVA STUDIO",
    description: site.description,
    type: "website",
    locale: "ko_KR",
    images: ["/og.jpg"],
  },
  robots: { index: false, follow: false }, // TODO: 오픈 시 true 로 변경
};

export const viewport: Viewport = {
  themeColor: "#1b1a1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={montserrat.variable}>
      <body id="top">{children}</body>
    </html>
  );
}
