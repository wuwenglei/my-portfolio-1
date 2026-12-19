import { ArrowDownTrayIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Appearance from "./Appearance";

export default function Profile() {
  return (
    <header id="about" className="wrap">
      <nav className="masthead" aria-label="Page sections">
        <a href="#publication">Publication</a>
        <a href="#projects">Projects</a>
        <a href="#personal">Personal</a>
        <a href="#contact">Contact</a>
        <Appearance />
      </nav>
      <div className="profile">
        <div className="identity">
          <h1>Wenglei Wu</h1>
          <p>You can also call me Wen.</p>
          <div className="social">
            <a href="/Wenglei-Wu-CV.pdf" download aria-label="Download CV (PDF)">
              CV <ArrowDownTrayIcon aria-hidden="true" />
            </a>
            <a href="https://github.com/wuwenglei">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
          </div>
        </div>
        <div className="bio">
          <p>
            I’m currently pursuing a{" "}
            <a href="https://www.ri.cmu.edu/education/graduate/msr/">Master of Science in Robotics</a>{" "}
            at Carnegie Mellon University.
          </p>
          <p className="affiliation">
            <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab</a>,{" "}
            <span>advised by <a href="https://www.cs.cmu.edu/~ftorre/">Prof. Fernando De la Torre</a></span>
          </p>
          <p className="affiliation">
            B.Sc. in Computer Science,{" "}
            <a href="https://www.uottawa.ca/en">University of Ottawa</a>
            <br />Research advisor ·{" "}
            <a href="https://paobranco.github.io/">Prof. Paula Branco</a>
          </p>
          <p className="interests">3D computer vision · Human-object interaction · Robot learning</p>
        </div>
      </div>
    </header>
  );
}
