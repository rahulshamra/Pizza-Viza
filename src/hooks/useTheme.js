"use client";
import { useEffect, useState } from "react";

const THEME_EVENT = "pizaviza-theme-change";

export function useTheme() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const applyTheme = (event) => {
      const savedTheme =
        event.detail || window.localStorage.getItem("pizaviza-theme");
      const nextTheme = savedTheme === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
    };

    applyTheme({ detail: null });
    window.addEventListener(THEME_EVENT, applyTheme);
    return () => window.removeEventListener(THEME_EVENT, applyTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("pizaviza-theme", nextTheme);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: nextTheme }));
  };

  return { theme, toggleTheme };
}
