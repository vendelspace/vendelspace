"use client";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice just won't persist.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Switch light or dark mode">
      <img src="/theme.svg" alt="" width={16} height={16} />
    </button>
  );
}
