import Profile from "./components/Profile";
import Publication from "./components/Publication";
import { SelectedProjects } from "./components/ProjectsSection";

// al-folio's about layout. Leave the optional portrait and news sections out.
export default function Home() {
  return (
    <div className="post">
      <Profile />
      <article id="research">
        <Publication />
        <SelectedProjects />
        <section id="personal" aria-labelledby="personal-title">
          <h2 id="personal-title">outside the lab</h2>
          <div id="background">
            <p>
              I enjoy landscape photography and making time-lapses. I experiment
              with composition and color grading to express how a place feels to me.
            </p>
            <p>Snowboarding · CASI Level 1</p>
          </div>
        </section>
      </article>
    </div>
  );
}
