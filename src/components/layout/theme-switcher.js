"use client";
import { Moon, Sun1 } from "iconsax-react";
import { useEffect, useState } from "react";

export default function ThemeSwitcher() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (localStorage.theme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);
    document.documentElement.classList.toggle("dark");
    localStorage.theme = newTheme ? "dark" : "light";
  };

  return (
    <button
      onClick={toggleTheme}
      className="w-10 h-10 rounded-full flex items-center justify-center 
      bg-brand-primary text-white dark:bg-brand-light"
    >
      {dark ? <Moon size={24} color="#7EC8FF" /> : <Sun1 size={24} color="#CCA300" />}
    </button>
  );
}
