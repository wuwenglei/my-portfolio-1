import Image from "next/image";
import { ArrowsPointingOutIcon } from "@heroicons/react/24/outline";

export default function ProjectFigure({ src, width, height, alt, sizes }) {
  return (
    <a className="figure" href={src} aria-label={`View full image. ${alt}`}>
      <Image src={src} width={width} height={height} alt={alt} sizes={sizes} />
      <ArrowsPointingOutIcon aria-hidden="true" />
    </a>
  );
}
