"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "./ProjectFigure";
import Motion from "./Motion";

const projects = [
  {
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
    name: "My Store",
    src: "/images/projects/saas-my-store/transaction-list.png",
    width: 2560,
    height: 1439,
    alt: "My Store voucher dashboard",
    links: { Website: "https://my-store.wuwenglei.com" },
  },
  {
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

export default function ProjectsSection() {
  const [selected, setSelected] = useState(0);
  const current = projects[selected];
  const preview = useRef(null);

  function selectProject(index, event) {
    setSelected(index);
    const frame = preview.current;
    if (event.detail > 0 && frame.getBoundingClientRect().top < 0) {
      frame.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap projects">
      <h2 id="projects-title">Projects</h2>
      <div className="project-group">
        <h3><a href="https://www.cmu.edu/cs/humansensing/">Human Sensing Lab <ArrowUpRightIcon aria-hidden="true" /></a></h3>
        <ul className="lab">
          <li>Robot manipulation safety</li>
          <li>3D human reconstruction</li>
        </ul>
      </div>
      <div className="gallery">
        <div className="exhibit" ref={preview} id="project-preview"
          aria-live="polite" aria-atomic="true">
          <ProjectFigure {...current} sizes="(max-width: 780px) 92vw, 595px" />
        </div>
        <ul className="project-list" aria-label="Project images and resources">
          {projects.map(({ name, links, src, width, height }, index) => (
            <li key={name}>
              <button className="select-project" type="button"
                aria-pressed={selected === index} aria-controls="project-preview"
                onClick={(event) => selectProject(index, event)}>
                {name}
                <Image src={src} width={width} height={height} sizes="72px" alt="" />
              </button>
              <div className="resources">
                {Object.entries(links).map(([label, url]) => (
                  <a key={label} href={url} aria-label={`${label} for ${name}`}>
                    {label} <ArrowUpRightIcon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="project-group">
        <h3>Course projects</h3>
        <div className="course-list">
          <Motion />
          <a className="cloth" href="https://github.com/wuwenglei/cloth3d-ipc-xpbd">
            <span>Avatar-driven cloth benchmark</span>
            <span>Physics-Based Animation</span>
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
