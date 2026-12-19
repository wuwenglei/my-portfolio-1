import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import ProjectNote from "./ProjectNote";

export default function Profile() {
  return (
    <header className="profile" id="about">
      <div className="identity">
        <h1>Wenglei Wu</h1>
        <p>You can also call me Wen.</p>
        <nav aria-label="Contact and profiles">
          <a href="#contact">Contact</a>
          <a href="https://github.com/wuwenglei">GitHub</a>
          <a href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/">LinkedIn</a>
          <a href="/Wenglei-Wu-CV.pdf" download aria-label="Download CV (PDF)">
            CV <ArrowDownTrayIcon aria-hidden="true" />
          </a>
        </nav>
      </div>

      <div className="bio">
        <p>
          I’m a master’s student at Carnegie Mellon University’s{" "}
          <a href="https://www.ri.cmu.edu/">Robotics Institute</a>, advised by{" "}
          <a href="https://www.cs.cmu.edu/~ftorre/">Prof. Fernando De la Torre</a>{" "}
          in the <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab</a>.
        </p>
        <div className="research-summary">
          My research focuses on 3D computer vision and robot learning.
          I use simulations to <ProjectNote topic="safety">test robot safety</ProjectNote>{" "}
          when obstacles move into a robot arm’s path. I’ve also reconstructed{" "}
          <ProjectNote topic="avatars">body and hand motion</ProjectNote>{" "}
          from a single camera.
        </div>
        <p>
          I studied computer science at the{" "}
          <a href="https://www.uottawa.ca/en">University of Ottawa</a>, where{" "}
          <a href="https://paobranco.github.io/">Prof. Paula Branco</a>{" "}
          supervised my undergraduate research. That work grew into an{" "}
          <a href="#publication">open-source Python package</a> for training
          models when the values we want to predict are rare.
        </p>
      </div>

      <div className="personal" id="background">
        <p>
          I enjoy landscape photography and making time-lapses. I experiment
          with composition and color grading to express how a place feels to me.
        </p>{" "}
        <p>I also snowboard and am certified as a CASI Level 1 instructor.</p>
      </div>
    </header>
  );
}
