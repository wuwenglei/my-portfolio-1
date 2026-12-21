"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

const key = "portfolio-theme";

export default function Appearance() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let mode;
    try {
      mode = localStorage.getItem(key);
    } catch {
      // Use the system preference when storage is disabled.
    }
    const enabled = mode ? mode === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = enabled ? "dark" : "light";
    setDark(enabled);
  }, []);

  function changeTheme() {
    const mode = dark ? "light" : "dark";
    document.documentElement.dataset.theme = mode;
    setDark(!dark);
    try {
      localStorage.setItem(key, mode);
    } catch {
      // The choice still works for this visit.
    }
  }

  return (
    <button id="light-toggle" className="appearance" type="button" onClick={changeTheme}
      aria-pressed={dark} aria-label="Dark mode" title={dark ? "Light mode" : "Dark mode"}>
      {dark ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}
    </button>
  );
}
