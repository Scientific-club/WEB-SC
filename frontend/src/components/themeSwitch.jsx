
import { useState, useEffect, useCallback } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeSwitch({ className = "" }) {
  const [theme, setTheme] = useState("light");

  // Membaca tema saat website dibuka
  useEffect(() => {
    const savedTheme =
      localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

    setTheme(savedTheme);
    document.documentElement.classList.toggle(
      "dark",
      savedTheme === "dark"
    );
  }, []);

  // Mengganti tema
  const toggleTheme = useCallback(() => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    document.documentElement.classList.toggle(
      "dark",
      newTheme === "dark"
    );
  }, [theme]);

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      aria-pressed={theme === "dark"}
      className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-sc-violet transition-opacity hover:opacity-80 dark:text-sc-lavender ${className}`}
    >
      <Sun
        className={`absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          theme === "light"
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-5 scale-50 opacity-0"
        }`}
      />

      <Moon
        className={`absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          theme === "dark"
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-5 scale-50 opacity-0"
        }`}
      />
    </button>
  );
}
