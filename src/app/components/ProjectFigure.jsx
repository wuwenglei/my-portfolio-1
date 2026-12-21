"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowsPointingOutIcon, XMarkIcon } from "@heroicons/react/24/outline";

export default function ProjectFigure({ src, width, height, alt, sizes }) {
  const modal = useRef(null);
  const dimensions = width && height ? { width, height } : { fill: true };
  return (
    <>
      <a className="figure" href={src} aria-label={`Enlarge image. ${alt}`} aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
          event.preventDefault();
          modal.current.showModal();
        }}>
        <Image className="preview img-fluid" src={src} {...dimensions} alt={alt} sizes={sizes} />
        <ArrowsPointingOutIcon aria-hidden="true" />
      </a>
      <dialog className="viewer" ref={modal} aria-label={alt} onClick={(event) => {
        if (event.target === event.currentTarget) modal.current.close();
      }}>
        <form method="dialog">
          <button type="submit" aria-label="Close image"><XMarkIcon aria-hidden="true" /></button>
        </form>
        <a href={src} aria-label="Open original image">
          <Image src={src} alt={alt} {...dimensions} unoptimized />
        </a>
      </dialog>
    </>
  );
}
