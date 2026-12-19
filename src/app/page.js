import Profile from "./components/Profile";
import Motion from "./components/Motion";
import Publication from "./components/Publication";
import ProjectsSection from "./components/ProjectsSection";
import EmailSection from "./components/EmailSection";

export default function Home() {
  return (
    <>
      <a className="skip" href="#research">Skip to selected work</a>
      <Profile />
      <main>
        <section id="research" aria-labelledby="research-title">
          <h2 id="research-title">Selected research</h2>
          <Motion />
          <Publication />
        </section>
        <ProjectsSection />
        <EmailSection />
      </main>
      <footer>
        <span>Wenglei Wu</span>
        <a href="#about">Back to top ↑</a>
      </footer>
    </>
  );
}
