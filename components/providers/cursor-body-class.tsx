"use client";

import { useEffect } from "react";

export function CursorBodyClass() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const desktop = window.matchMedia("(min-width: 768px)");
    const root = document.documentElement;

    const sync = () => {
      if (fine.matches && desktop.matches) {
        root.classList.add("use-custom-cursor");
      } else {
        root.classList.remove("use-custom-cursor");
      }
    };

    sync();
    fine.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
    };
  }, []);

  return null;
}
