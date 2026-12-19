import { ChevronDownIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "./ProjectFigure";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Other projects</h2>
      <div className="pair">
        <article>
          <ProjectFigure
            src="/images/projects/bl-microsoft/comparison-original-dce-car.png"
            alt="A detector labels the same vehicle as a car in one image and an airplane in the brighter version."
            width={1280}
            height={720}
            sizes="(max-width: 720px) 90vw, 450px"
          />
          <h3>Object detection in low light</h3>
          <p>
            In the brighter image on the left, the detector mistakes a car
            for an airplane. I trained an image enhancer and a detector
            together. On the ExDark dataset, detection improved for bicycles
            and chairs, but mean average precision fell overall.
          </p>
          <div className="links">
            <a
              href="https://faint-cruiser-a03.notion.site/Towards-a-Fast-and-Lightweight-End-to-End-Enhancement-and-Detection-Model-for-Improved-Object-Detect-1489e1ed0e70808f9664fb8c538e6e59?pvs=4"
              aria-label="Report on object detection in low light"
            >Report</a>
            <a href="https://github.com/wuwenglei/dce-yolov5" aria-label="Code for low-light detection with Zero-DCE and YOLOv5">Code</a>
          </div>
        </article>

        <article>
          <ProjectFigure
            src="/images/projects/bl-lyft/od-line.png"
            alt="A map of Washington, D.C. with arcs connecting the start and end stations of bike trips."
            width={2560}
            height={1289}
            sizes="(max-width: 720px) 90vw, 500px"
          />
          <h3>Bike sharing in Washington, D.C.</h3>
          <p>
            Each arc connects a bike pickup to a return station. We compared
            five models for predicting hourly departures at 30 Capital
            Bikeshare stations.
            XGBoost gave the most accurate forecasts.
          </p>
          <div className="links">
            <a
              href="https://faint-cruiser-a03.notion.site/Comparative-Analysis-of-Statistical-Machine-Learning-and-Deep-Learning-Models-for-Shared-Bike-Dema-1489e1ed0e7080a482dfcb1381d3d816"
              aria-label="Report on bike sharing in Washington, D.C."
            >Report</a>
          </div>
        </article>
      </div>
      <details className="software">
        <summary>More software projects <ChevronDownIcon aria-hidden="true" /></summary>
        <ul>
          <li>
            <a href="https://github.com/wuwenglei/cloth3d-ipc-xpbd">Garment simulation</a>
            <p>
              I helped build a 62-case benchmark for two cloth simulators.
              I designed a test that drops a garment onto a body so we could
              tell when a simulator caused cloth to pass through the body.
            </p>
          </li>
          <li>
            <a href="https://devpost.com/software/receipt-auto-record-system-by-gcp-ai">Receipt bookkeeping</a>
            <p>
              I built the <a href="https://github.com/Remi09UT/bookkeeping">backend</a>{" "}
              for our hackathon project. It reads receipt images with
              Google Document AI and stores the items in MongoDB.
            </p>
          </li>
          <li>
            <a href="https://my-store.wuwenglei.com">My Store</a>
            <p>I built a web app for small store owners to record and review transactions.</p>
          </li>
        </ul>
      </details>
    </section>
  );
}
