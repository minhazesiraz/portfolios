"use client";

import { useEffect } from "react";

export default function ThemeHydrator({ children }) {
   useEffect(() => {
      // মোবাইল বা সরাসরি লিংকে ভিজিট করার সময় থিমটি ফোর্স চেক করে সিঙ্ক করে দেবে
      const isDark =
         localStorage.theme === "dark" ||
         (!("theme" in localStorage) &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

      if (isDark) {
         document.documentElement.classList.add("dark");
      } else {
         document.documentElement.classList.remove("dark");
      }
   }, []);

   return <>{children}</>;
}
