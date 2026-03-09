"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
   const [isDarkMode, setIsDarkMode] = useState(false);
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
      setMounted(true);
      const isDark =
         localStorage.theme === "dark" ||
         (!("theme" in localStorage) &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

      setIsDarkMode(isDark);
   }, []);

   const toggleTheme = () => {
      if (isDarkMode) {
         document.documentElement.classList.remove("dark");
         localStorage.theme = "light";
         setIsDarkMode(false);
      } else {
         document.documentElement.classList.add("dark");
         localStorage.theme = "dark";
         setIsDarkMode(true);
      }
   };

   // Hydration mismatch এড়ানোর জন্য লোডিং স্টেট
   if (!mounted) {
      return (
         <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
      );
   }

   return (
      <button
         onClick={toggleTheme}
         aria-label="Toggle Dark Mode"
         className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            isDarkMode ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
         }`}
      >
         <span
            className={`pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
               isDarkMode ? "translate-x-5" : "translate-x-0"
            }`}
         />
      </button>
   );
}
