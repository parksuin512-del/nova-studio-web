import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Compare } from "@/components/Compare";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Results } from "@/components/Results";
import { Pricing } from "@/components/Pricing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { QuickInquiry } from "@/components/QuickInquiry";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        본문으로 바로가기
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Compare />
        <Services />
        <Process />
        <Results />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
      <QuickInquiry />
    </>
  );
}
