import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import ProjectFigure from "../components/ProjectFigure";
import { albums, hasGallery } from "./media";

export const metadata = {
  title: "Landscape photography and time-lapses",
  ...(hasGallery ? {} : { robots: { index: false } }),
};
const dateFormat = new Intl.DateTimeFormat("en", { month: "long", day: "numeric", timeZone: "UTC" });

function Media({ item }) {
  return (
    <figure>
      {item.isVideo ? (
        <video controls playsInline preload="metadata" poster={item.poster} aria-label={item.title}>
          <source src={item.src} />
          {item.captions && <track kind="captions" src={item.captions} srcLang="en" label="English" />}
          <a href={item.src}>Open video</a>
        </video>
      ) : (
        <ProjectFigure src={item.src} alt={item.title} sizes="(max-width: 640px) 92vw, 900px" />
      )}
      <figcaption>{item.title}</figcaption>
    </figure>
  );
}

export default function Gallery() {
  const years = [...new Set(albums.map(({ date }) => date.slice(0, 4)))];
  return (
    <article className="post gallery">
      <header className="post-header">
        <h1 className="post-title">gallery</h1>
        <p className="desc">Landscape photography and time-lapses</p>
      </header>
      {years.length > 1 && (
        <nav aria-label="Years">{years.map(year => <a key={year} href={`#year-${year}`}>{year}</a>)}</nav>
      )}
      {years.map((year) => (
        <section key={year} id={`year-${year}`}>
          <h2>{year}</h2>
          {albums.filter(({ date }) => date.startsWith(year)).map(({ date, location, items }) => (
            <section key={date + location}>
              <h3>
                <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                {location && ` · ${location}`}
              </h3>
              <div className="gallery-grid">
                {items.map((item) => <Media key={item.src} item={item} />)}
              </div>
            </section>
          ))}
        </section>
      ))}
      <Link href="/#personal"><ArrowLeftIcon aria-hidden="true" /> Outside the lab</Link>
    </article>
  );
}
