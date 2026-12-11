import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { QuickInquiry } from "@/components/QuickInquiry";
import { WorkGrid } from "@/components/work/WorkGrid";

export const metadata: Metadata = {
  title: "작업물 | 노바스튜디오",
  description: "노바스튜디오가 기획·촬영·편집한 숏폼, 광고 영상 작업물입니다.",
};

export default function WorkPage() {
  return (
    <>
      <a className="skip" href="#main">
        본문으로 바로가기
      </a>
      <Nav />
      <main id="main" className="page">
        <section className="sec page-sec" aria-labelledby="work-page-title">
          <div className="wrap">
            <p className="idx">
              <b>/All</b>Work
            </p>
            <h1 className="page-title" id="work-page-title">
              작업물
            </h1>
            <p className="lead">영상을 누르면 소리와 함께 크게 볼 수 있습니다.</p>
            <WorkGrid />
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
      <QuickInquiry />
    </>
  );
}
