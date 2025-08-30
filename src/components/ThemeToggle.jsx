// src/components/ThemeToggle.jsx
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
<button
  onClick={() => setDarkMode(!darkMode)}
  className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 transition hover:scale-110 hover:shadow-lg"
>
  {darkMode ? (
    <i className="fas fa-sun text-yellow-400"></i>
  ) : (
    <i className="fas fa-moon text-indigo-600"></i>
  )}
</button>

  );
}
