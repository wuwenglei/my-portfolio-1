import { ArrowUpIcon } from "@heroicons/react/24/outline";
import Profile from "./components/Profile";
import Publication from "./components/Publication";
import ProjectsSection from "./components/ProjectsSection";
import EmailSection from "./components/EmailSection";

export default function Home() {
  return (
    <>
      <a className="skip" href="#research">Skip to publication</a>
      <Profile />
      <main>
        <div id="research"><Publication /></div>
        <ProjectsSection />
        <section id="personal" className="personal" aria-labelledby="personal-title">
          <div className="wrap" id="background">
            <h2 id="personal-title">Outside the lab</h2>
            <div>
              <p>
                I enjoy landscape photography and making time-lapses. I experiment
                with composition and color grading to express how a place feels to me.
              </p>
              <p>Snowboarding · CASI Level 1</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <EmailSection />
        <a href="#about" className="top">Back to top <ArrowUpIcon aria-hidden="true" /></a>
      </footer>
    </>
  );
}
