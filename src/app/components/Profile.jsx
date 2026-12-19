import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";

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
          I’m pursuing an{" "}
          <a href="https://www.ri.cmu.edu/education/graduate/msr/">M.S. in Robotics</a>{" "}
          at Carnegie Mellon University. I work with my advisor,{" "}
          <a href="https://www.cs.cmu.edu/~ftorre/">Prof. Fernando De la Torre</a>,
          in the <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab</a>.
        </p>
        <p>
          My research interests span 3D computer vision, human-object
          interaction, and robot learning.
        </p>
        <p>
          I earned my B.Sc. in Computer Science from the{" "}
          <a href="https://www.uottawa.ca/en">University of Ottawa</a>, where
          I was fortunate to have{" "}
          <a href="https://paobranco.github.io/">Prof. Paula Branco</a>{" "}
          as my undergraduate research advisor.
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
