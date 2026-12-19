import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "./ProjectFigure";
import Motion from "./Motion";

const projects = [
  {
    id: "bike-sharing",
    name: "Shared Bike Demand in Washington, D.C.",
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
    name: "Object Detection in the Low-Light Environment",
    src: "/images/projects/bl-microsoft/comparison-original-dce-car.png",
    width: 1280,
    height: 720,
    alt: "Car and airplane predictions before and after low-light enhancement",
    links: {
      Report: "https://faint-cruiser-a03.notion.site/Towards-a-Fast-and-Lightweight-End-to-End-Enhancement-and-Detection-Model-for-Improved-Object-Detect-1489e1ed0e70808f9664fb8c538e6e59?pvs=4",
      Code: "https://github.com/wuwenglei/dce-yolov5",
    },
  },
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

export function SelectedProjects() {
  return (
    <section className="selected-projects" id="projects" aria-labelledby="projects-heading">
      <div className="section-heading">
        <h2 id="projects-heading">selected projects</h2>
        <Link href="/projects">all projects <ArrowRightIcon aria-hidden="true" /></Link>
      </div>
      <div className="row">
        {projects.slice(0, 2).map(({ id, name, src, height, width }) => (
          <Link key={id} href={`/projects#${id}`} className="col project-link">
            <Image src={src} width={width} height={height} alt="" sizes="(max-width: 575px) 94vw, 440px" />
            {name}
          </Link>
        ))}
      </div>
    </section>
  );
}

// Port of al-folio's projects.liquid with separate image and resource links.
function ProjectCard({ project }) {
  const { id, name, links, ...figure } = project;
  return (
    <div className="col" id={id}>
      <article className="card hoverable" aria-labelledby={`${id}-title`}>
        <ProjectFigure {...figure} sizes="(max-width: 700px) 94vw, 440px" />
        <div className="card-body">
          <h3 className="card-title" id={`${id}-title`}>{name}</h3>
          <div className="resources">
            {Object.entries(links).map(([label, href]) => (
              <a key={label} href={href} aria-label={`${label} for ${name}`}>
                {label} <ArrowUpRightIcon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <div className="projects">
      <section id="research" aria-labelledby="lab">
        <h2 id="lab" className="category">
          <a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab <ArrowUpRightIcon aria-hidden="true" /></a>
        </h2>
        <ul className="lab-topics">
          <li>Robot manipulation safety</li>
          <li>3D human reconstruction</li>
        </ul>
      </section>
      <section aria-labelledby="other-projects">
        <h2 id="other-projects" className="category">data, vision &amp; software</h2>
        <div className="row row-cols-1 row-cols-md-2">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
      <section className="course-list" aria-labelledby="coursework">
        <h2 id="coursework" className="category">course projects</h2>
        <Motion />
        <a className="cloth" href="https://github.com/wuwenglei/cloth3d-ipc-xpbd">
          <span>Avatar-driven cloth benchmark</span>
          <span>Physics-Based Animation</span>
          <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
