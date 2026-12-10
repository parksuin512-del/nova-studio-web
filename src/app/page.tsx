import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Process } from "@/components/Process";
import { Results } from "@/components/Results";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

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
        <Process />
        <Results />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
