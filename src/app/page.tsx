import About from "./components/about/page";
import Contact from "./components/contact/index";
import Experience from "./components/experience/page";
import HeroSection from "./components/hero-section/page";
import Projects from "./components/projects";
import CinemaHero from "@/themes/CinemaHero";
import SectionReveal from "./components/SectionReveal";
import Skills from "./components/skills/page";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CinemaHero />
      <SectionReveal>
        <About />
      </SectionReveal>
      <SectionReveal>
        <Skills />
      </SectionReveal>
      <SectionReveal>
        <Experience />
      </SectionReveal>
      <SectionReveal>
        <Projects />
      </SectionReveal>
      <SectionReveal>
        <Contact />
      </SectionReveal>
    </>
  );
}
