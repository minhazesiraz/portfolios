"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
   const { theme, setTheme, resolvedTheme } = useTheme();
   const [mounted, setMounted] = useState(false);

   // ক্লায়েন্ট সাইডে মাউন্ট হওয়ার আগ পর্যন্ত অপেক্ষা করবে (Hydration Mismatch এড়াতে)
   useEffect(() => {
      setMounted(true);
   }, []);

   // লোডিং অবস্থায় একটি স্কেলিটন বাটন দেখাবে
   if (!mounted) {
      return (
         <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse shrink-0"></div>
      );
   }

   // resolvedTheme চেক করবে যে অরিজিনাল থিমটা ডার্ক কি না (সিস্টেম থিম সহ)
   const isDark = resolvedTheme === "dark";

   return (
      <button
         onClick={() => setTheme(isDark ? "light" : "dark")}
         aria-label="Toggle Dark Mode"
         className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            isDark ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
         }`}
      >
         <span
            className={`pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
               isDark ? "translate-x-5" : "translate-x-0"
            }`}
         />
      </button>
   );
}
