import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ResearchSection from "./components/ResearchSection";
import Publication from "./components/Publication";
import ProjectsSection from "./components/ProjectsSection";
import Background from "./components/Background";
import EmailSection from "./components/EmailSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Navbar />
      <main className="wrap">
        <HeroSection />
        <ResearchSection />
        <Publication />
        <ProjectsSection />
        <Background />
        <EmailSection />
      </main>
      <Footer />
    </>
  );
}
