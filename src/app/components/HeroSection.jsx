import Image from "next/image";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";

export default function HeroSection() {
  return (
    <section className="hero" id="about" aria-labelledby="name" tabIndex={-1}>
      <div>
        <p className="eyebrow">Robotics &amp; 3D computer vision</p>
        <h1 id="name">Wenglei Wu</h1>
        <p className="nickname">You can also call me Wen.</p>
        <p>
          I’m a master’s student at Carnegie Mellon University’s{" "}
          <a href="https://www.ri.cmu.edu/">Robotics Institute</a>. I work with{" "}
          <a href="https://www.cs.cmu.edu/~ftorre/">Prof. Fernando De la Torre</a>{" "}
          in the <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab</a>.
        </p>
        <p>
          My research interests include 3D vision, human-object interaction
          and robot learning. I studied computer science at the University
          of Ottawa and worked as a software engineer before coming to CMU.
        </p>
        <div className="hero-actions">
          <a className="button" href="/Wenglei-Wu-CV.pdf" download>
            <ArrowDownTrayIcon /> Download CV
          </a>
          <a href="https://github.com/wuwenglei">
            <Image src="/github-icon.svg" width={24} height={24} alt="" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/">
            <Image src="/linkedin-icon.svg" width={24} height={24} alt="" /> LinkedIn
          </a>
        </div>
      </div>
      <Image
        className="handover"
        src="/images/handover.webp"
        alt="Illustration of a robotic arm passing a small orange cube to a person."
        width={1536}
        height={1024}
        priority
        unoptimized
      />
    </section>
  );
}
