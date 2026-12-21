import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Profile from "./components/Profile";
import Publication from "./components/Publication";
import { SelectedResearch } from "./components/ProjectsSection";
import { hasGallery } from "./gallery/media";

export default function Home() {
  return (
    <div className="post">
      <Profile />
      <article id="research">
        <Publication />
        <SelectedResearch />
        <section id="personal" aria-labelledby="personal-title">
          <div id="background">
            <h2 id="personal-title">outside the lab</h2>
            <p>
              I enjoy landscape photography and making time-lapses. I experiment
              with composition and color grading to express how a place feels to me.
            </p>
            {hasGallery && <p><Link href="/gallery">View gallery <ArrowRightIcon aria-hidden="true" /></Link></p>}
            <p>I’m also a <Link href="/snowboarding">CASI Level 1 snowboard instructor</Link>.</p>
          </div>
          <Link href="/snowboarding" className="snow-thumb" aria-label="View my CASI certificate and photo with my examiner">
            <Image src="/images/snowboarding/casi-1-examiner.webp" alt="" width={1080} height={1920} sizes="145px" />
          </Link>
        </section>
      </article>
    </div>
  );
}
