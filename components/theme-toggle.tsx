"use client";

import { SunMoon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(resolveInitialTheme);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="テーマ切替"
      onClick={toggleTheme}
      className="rounded-full border border-border/80 bg-background/70"
    >
      <SunMoon className="size-4" />
    </Button>
  );
}

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function resolveInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";

  const storedTheme = window.localStorage.getItem("theme");
  const preferredDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  return storedTheme === "dark" || (storedTheme === null && preferredDark)
    ? "dark"
    : "light";
}
