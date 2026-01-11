"use client";

export default function DarkModeToggle() {
  const toggle = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <button
      onClick={toggle}
      className="px-3 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-sm"
    >
      🌗 Theme
    </button>
  );
}
