import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "./ProjectFigure";
import Motion from "./Motion";

const studies = [
  {
    id: "bike-sharing",
    name: "Bike demand in Washington, D.C.",
    lead: "Zhenliang Ma",
    src: "/images/projects/bl-lyft/od-line.png",
    width: 2560,
    height: 1289,
    alt: "Capital Bikeshare trip origins and destinations in Washington, D.C.",
    links: {
      Report: "https://faint-cruiser-a03.notion.site/Comparative-Analysis-of-Statistical-Machine-Learning-and-Deep-Learning-Models-for-Shared-Bike-Dema-1489e1ed0e7080a482dfcb1381d3d816",
    },
  },
  {
    id: "low-light",
    name: "Object detection in low light",
    lead: "Piotr Świerczyński",
    src: "/images/projects/bl-microsoft/comparison-original-dce-car.png",
    width: 1280,
    height: 720,
    alt: "Car and airplane predictions before and after low-light enhancement",
    links: {
      Report: "https://faint-cruiser-a03.notion.site/Towards-a-Fast-and-Lightweight-End-to-End-Enhancement-and-Detection-Model-for-Improved-Object-Detect-1489e1ed0e70808f9664fb8c538e6e59?pvs=4",
      Code: "https://github.com/wuwenglei/dce-yolov5",
    },
  },
];

const software = [
  {
    id: "my-store",
    name: "My Store",
    src: "/images/projects/saas-my-store/transaction-list.png",
    width: 2560,
    height: 1439,
    alt: "My Store voucher dashboard",
    links: { Website: "https://my-store.wuwenglei.com" },
  },
  {
    id: "receipts",
    name: "Receipt Auto Record System by GCP AI",
    src: "/images/projects/atlas-madness/original.png",
    width: 1251,
    height: 1251,
    alt: "Atlas Madness hackathon poster, MongoDB on Google Cloud",
    links: {
      Devpost: "https://devpost.com/software/receipt-auto-record-system-by-gcp-ai",
      Code: "https://github.com/Remi09UT/bookkeeping",
    },
  },
];

const research = [
  {
    id: "avatars",
    title: "3D human avatars from a single camera",
    intro: "I combined body and hand tracking to keep an avatar’s hands aligned with its arms as it moves.",
    detail: (
      <>
        With <a href="https://alejandroamat.me/">Alejandro Amat Payá</a>, I worked on a system
        that builds a 3D avatar from one video and animates it with motion from another.
        I combined body poses from CameraHMR and hand poses from Hamba in a single SMPL-X model,
        aligned the two at the wrists, and smoothed the motion across frames.
      </>
    ),
  },
];

export function SelectedResearch() {
  return (
    <section className="selected-research" id="projects" aria-labelledby="research-heading">
      <div className="section-heading">
        <h2 id="research-heading">lab research</h2>
        <Link href="/projects">all projects <ArrowRightIcon aria-hidden="true" /></Link>
      </div>
      <div className="research-list">
        {research.map(({ id, title, intro }) => (
          <article key={id}>
            <h3><Link href={`/projects#${id}`}>{title} <ArrowRightIcon aria-hidden="true" /></Link></h3>
            <p>{intro}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectRow({ project }) {
  const { id, name, lead, links, ...figure } = project;
  return (
    <article id={id} className="project-row">
      <ProjectFigure {...figure} sizes="(max-width: 575px) 96px, 150px" />
      <div>
        <h3>{name}</h3>
        {lead && <p>Project lead · {lead}</p>}
        <div className="resources">
          {Object.entries(links).map(([label, href]) => (
            <a key={label} href={href} aria-label={`${label} for ${name}`}>
              {label} <ArrowUpRightIcon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <div className="projects">
      <section id="research" aria-labelledby="lab">
        <h2 id="lab" className="category">
          <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab <ArrowUpRightIcon aria-hidden="true" /></a>
          <span>Carnegie Mellon University</span>
        </h2>
        {research.map(({ id, title, detail }) => (
          <article className="lab-project" id={id} key={id}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </section>
      <section aria-labelledby="supervised">
        <h2 id="supervised" className="category">supervised projects</h2>
        <div className="project-pair">
          {studies.map(project => <ProjectRow key={project.id} project={project} />)}
        </div>
      </section>
      <section className="course-list" aria-labelledby="coursework">
        <h2 id="coursework" className="category">course projects <span>Carnegie Mellon University</span></h2>
        <Motion />
        <a className="cloth" href="https://github.com/wuwenglei/cloth3d-ipc-xpbd">
          <span>Avatar-driven cloth benchmark</span>
          <span>Physics-Based Animation</span>
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </section>
      <section aria-labelledby="software">
        <h2 id="software" className="category">software</h2>
        <div className="project-pair software">
          {software.map(project => <ProjectRow key={project.id} project={project} />)}
        </div>
      </section>
    </div>
  );
}
