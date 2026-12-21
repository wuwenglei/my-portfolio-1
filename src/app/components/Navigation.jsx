"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import Appearance from "./Appearance";

// Adapted from al-folio's header.liquid. The name replaces the social icons
// on interior pages and links back to the profile.
export default function Navigation({ hasGallery }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const pages = hasGallery ? ["/", "/projects", "/gallery"] : ["/", "/projects"];
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header>
      <nav id="navbar" className="navbar navbar-light navbar-expand-sm" aria-label="Main"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            closeMenu();
            toggle.current.focus();
          }
        }}>
        <div className="container">
          {home ? (
            <div className="navbar-brand social">
              <a className="github" href="https://github.com/wuwenglei" aria-label="GitHub" title="GitHub" />
              <a className="linkedin" href="https://www.linkedin.com/in/wenglei-wu-9ab2341b0/"
                aria-label="LinkedIn" title="LinkedIn" />
            </div>
          ) : (
            <Link className="navbar-brand title" href="/" onClick={closeMenu}>
              <span className="font-weight-bold">Wenglei</span> Wu
            </Link>
          )}
          <button ref={toggle} type="button" aria-controls="navbarNav" aria-expanded={open}
            className={`navbar-toggler navbar-toggler-main${open ? "" : " collapsed"}`}
            aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
            <span className="icon-bar top-bar" />
            <span className="icon-bar middle-bar" />
            <span className="icon-bar bottom-bar" />
          </button>
          <div id="navbarNav" className={`collapse navbar-collapse navbar-collapse-main${open ? " show" : ""}`}>
            <ul className="navbar-nav navbar-menu-list">
              {pages.map((path) => (
                <li key={path} className={`nav-item${pathname === path ? " active" : ""}`}>
                  <Link className="nav-link" href={path} onClick={closeMenu}
                    aria-current={pathname === path ? "page" : undefined}>
                    {path === "/" ? "about" : path.slice(1)}
                  </Link>
                </li>
              ))}
              <li className="nav-item">
                <a className="nav-link" href="/Wenglei-Wu-CV.pdf" download aria-label="Download CV (PDF)">
                  cv <ArrowDownTrayIcon aria-hidden="true" />
                </a>
              </li>
              <li className="nav-item"><a className="nav-link" href="#contact">contact</a></li>
            </ul>
          </div>
          <Appearance />
        </div>
      </nav>
    </header>
  );
}
