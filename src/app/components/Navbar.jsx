"use client";

import { useEffect, useRef, useState } from "react";
import { Bars2Icon, EnvelopeIcon, XMarkIcon } from "@heroicons/react/24/outline";

const sections = ["About", "Research", "Publication", "Projects", "Background", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("About");
  const toggle = useRef(null);

  useEffect(() => {
    const targets = sections.map((name) => document.getElementById(name.toLowerCase()));
    function trackSection() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const index = targets.findLastIndex((section) => section.getBoundingClientRect().top <= 115);
      setCurrent(atEnd ? "Contact" : sections[Math.max(index, 0)]);
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, []);

  return (
    <header className="site-header">
      <nav
        aria-label="Main"
        className="wrap navbar"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current.focus();
          }
        }}
      >
        <a className="brand" href="#about" aria-label="Wenglei Wu, home" onClick={() => setOpen(false)}>
          <svg width="62" height="32" viewBox="0 0 62 32" aria-hidden="true">
            <path d="M3 6l6 21 7-17 6 17L30 6l7 21 6-17 7 17 5-14"
              fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="57" cy="6" r="3.6" fill="var(--accent)" />
          </svg>
        </a>
        <button
          ref={toggle}
          type="button"
          className="toggle"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <XMarkIcon /> : <Bars2Icon />}
        </button>
        <ul id="navigation" className={open ? "nav-links is-open" : "nav-links"}>
          {sections.map((name) => (
            <li key={name}>
              <a
                href={`#${name.toLowerCase()}`}
                aria-current={name === current ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {name === "Contact" && <EnvelopeIcon />}
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
