import Profile from "./components/Profile";
import ProjectNote from "./components/ProjectNote";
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
          <div className="lab-projects">
            <h3>Human Sensing Lab</h3>
            <div className="links">
              <ProjectNote topic="safety">Robot safety in simulation</ProjectNote>
              <ProjectNote topic="avatars">3D human motion from video</ProjectNote>
            </div>
          </div>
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
