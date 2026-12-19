"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

const projects = [
  {
    title: "Garment simulation on moving bodies",
    category: "Research",
    description: "I co-developed a 62-case benchmark comparing IPC and XPBD. To isolate errors caused by the solvers, I designed a test that starts with the garment above the body and lets it fall into place.",
    links: { Code: "https://github.com/wuwenglei/cloth3d-ipc-xpbd" },
  },
  {
    title: "Object detection in low light",
    category: "Research",
    description: "I trained Zero-DCE and YOLOv5 together. On ExDark, detection improved for bicycles and chairs, but mean average precision across all categories fell.",
    links: {
      Code: "https://github.com/wuwenglei/dce-yolov5",
      Report: "https://faint-cruiser-a03.notion.site/Towards-a-Fast-and-Lightweight-End-to-End-Enhancement-and-Detection-Model-for-Improved-Object-Detect-1489e1ed0e70808f9664fb8c538e6e59?pvs=4",
    },
  },
  {
    title: "Bike sharing in Washington, D.C.",
    category: "Research",
    description: "We compared five models for predicting hourly departures at 30 Capital Bikeshare stations. XGBoost gave the most accurate forecasts.",
    links: { Report: "https://faint-cruiser-a03.notion.site/Comparative-Analysis-of-Statistical-Machine-Learning-and-Deep-Learning-Models-for-Shared-Bike-Dema-1489e1ed0e7080a482dfcb1381d3d816" },
  },
  {
    title: "Automated receipt bookkeeping",
    category: "Software",
    description: "I built the backend that sends receipts to Google Document AI and stores the extracted items in MongoDB. Our team was runner-up at the Atlas Madness Hackathon.",
    links: {
      Code: "https://github.com/Remi09UT/bookkeeping",
      Devpost: "https://devpost.com/software/receipt-auto-record-system-by-gcp-ai",
    },
  },
  {
    title: "My Store",
    category: "Software",
    description: "I built a web app for small store owners to record and review transactions.",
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
