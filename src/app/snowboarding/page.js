import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "../components/ProjectFigure";

export const metadata = { title: "CASI Level 1" };

export default function Snowboarding() {
  return (
    <article className="post snowboarding">
      <header className="post-header">
        <h1 className="post-title">CASI Level 1</h1>
        <p className="desc">Canadian Association of Snowboard Instructors</p>
      </header>
      <div className="snow-photos">
        <figure>
          <ProjectFigure src="/images/snowboarding/casi-1-examiner.webp"
            width={1080} height={1920} sizes="(max-width: 575px) 92vw, 300px"
            alt="Wenglei Wu and his CASI examiner on the snow" />
          <figcaption>With my examiner</figcaption>
        </figure>
        <figure>
          <ProjectFigure src="/images/snowboarding/casi-1-certificate.jpg"
            width={1397} height={1080} sizes="(max-width: 575px) 92vw, 590px"
            alt="CASI certificate awarded to Wenglei Wu for completing Level 1 Snowboard Instructor certification" />
          <figcaption>Level 1 Snowboard Instructor certificate</figcaption>
        </figure>
      </div>
      <Link href="/#personal"><ArrowLeftIcon aria-hidden="true" /> Outside the lab</Link>
    </article>
  );
}
