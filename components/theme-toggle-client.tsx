"use client";

import React from "react";
import { ThemeProvider } from "@/hooks/ThemeContext";
import useTheme from "@/hooks/useTheme";

function ThemeDisplay() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="mb-4 flex items-center gap-4">
      <div className="text-sm">
        Theme hiện tại: <strong>{theme}</strong>
      </div>
      <button
        onClick={toggleTheme}
        className="rounded bg-neutral-100 px-3 py-1 text-sm"
      >
        Toggle theme
      </button>
    </div>
  );
}

export default function ThemeToggleClient() {
  return (
    <ThemeProvider>
      <ThemeDisplay />
    </ThemeProvider>
  );
}
