"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

const projects = [
  {
    title: "Garment simulation on moving bodies",
    category: "Research",
    description: "A 62-case benchmark comparing IPC and XPBD for cloth simulation, including stretch, penetration and runtime.",
    links: { Code: "https://github.com/wuwenglei/cloth3d-ipc-xpbd" },
  },
  {
    title: "Object detection in low light",
    category: "Research",
    description: "I tested four image enhancement methods and trained Zero-DCE and YOLOv5 together on low-light images.",
    links: { Report: "https://faint-cruiser-a03.notion.site/Towards-a-Fast-and-Lightweight-End-to-End-Enhancement-and-Detection-Model-for-Improved-Object-Detect-1489e1ed0e70808f9664fb8c538e6e59?pvs=4" },
  },
  {
    title: "Bike sharing in Washington, D.C.",
    category: "Research",
    description: "A comparison of statistical models, machine learning and deep learning for forecasting bike demand.",
    links: { Report: "https://faint-cruiser-a03.notion.site/Comparative-Analysis-of-Statistical-Machine-Learning-and-Deep-Learning-Models-for-Shared-Bike-Dema-1489e1ed0e7080a482dfcb1381d3d816" },
  },
  {
    title: "Automated receipt bookkeeping",
    category: "Software",
    description: "A tool that extracts items and quantities from receipts using Google Cloud. Runner-up at the Atlas Madness Hackathon.",
    links: {
      Code: "https://github.com/Remi09UT/bookkeeping",
      Devpost: "https://devpost.com/software/receipt-auto-record-system-by-gcp-ai",
    },
  },
  {
    title: "My Store",
    category: "Software",
    description: "A web app for managing a small store and keeping track of transactions.",
    links: { Website: "https://my-store.wuwenglei.com" },
  },
];

export default function ProjectsSection() {
  const [category, setCategory] = useState("All");
  const visible = projects.filter((project) => category === "All" || category === project.category);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="section-head">
        <h2 id="projects-heading">Other projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Research", "Software"].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="projects" aria-live="polite">
        {visible.map(({ title, description, links }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="links">
              {Object.entries(links).map(([label, href]) => (
                <a key={label} href={href} aria-label={`${label} for ${title}`}>
                  {label} <ArrowUpRightIcon />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
