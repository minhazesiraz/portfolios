"use client";

import Link from "next/link";
import { useState } from "react";

export default function PricingCards({
   type,
   tagline,
   fee,
   basis,
   features,
   cta,
   isPopular,
   i // 👈 add i when mapping this component
}) {
   const [expanded, setExpanded] = useState(false);

   // Define how many features to show by default per i
   const defaultVisible = [5, 4, 3][i] || 3;
   const visibleFeatures = expanded
      ? features
      : features.slice(0, defaultVisible);

   return (
      <div
         // className="mx-auto w-full sm:w-72 md:w-80 lg:w-96"
         className="w-full md:w-96"
      >
         <div
            className={`flex flex-col overflow-hidden rounded-lg transition
            ${
               isPopular
                  ? "bg-blue-500 text-white dark:bg-blue-600 dark:text-white"
                  : "border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-300"
            }`}
            // className={`flex flex-col overflow-hidden rounded-xl shadow-lg transition
            // ${isPopular ? "bg-gray-900" : "bg-white"}`}
         >
            {/* Header */}
            <header className="flex flex-col gap-6 p-6">
               <h3 className="text-xl font-semibold">
                  <span className="capitalize text-2xl font-bold">{type}</span>
                  <span className="block text-sm tracking-wider opacity-80 font-semibold my-2">
                     {tagline}
                  </span>
               </h3>
               <h4>
                  <span className="text-3xl">$</span>
                  <span className="text-3xl font-bold tracking-tighter transition-all duration-300 lg:text-5xl">
                     {fee}
                  </span>
                  <span className="text-sm">/{basis}</span>
               </h4>
               <Link href="/hire-me">
                  <button
                     className={`inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-md px-6 text-sm font-medium tracking-wide transition duration-300 cursor-pointer
                ${
                   isPopular
                      ? "bg-white text-blue-500 dark:text-blue-600 hover:bg-gray-100 dark:hover:bg-emerald-200"
                      : "bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                }`}
                  >
                     {cta}
                  </button>
               </Link>
            </header>

            {/* Feature List */}
            <div className="p-6">
               <ul className="space-y-4">
                  {visibleFeatures.map((service, i) => (
                     <li key={i} className="flex items-start gap-2">
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           viewBox="0 0 24 24"
                           fill="currentColor"
                           className={`h-6 w-6 shrink-0 p-1 ${
                              isPopular
                                 ? "text-white dark:text-white"
                                 : "text-blue-500 dark:text-blue-600"
                           }`}
                           aria-hidden="true"
                        >
                           <path
                              fillRule="evenodd"
                              d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                              clipRule="evenodd"
                           />
                        </svg>
                        <span>{service}</span>
                     </li>
                  ))}
               </ul>
            </div>

            {/* Footer */}
            <footer
               className={`p-6 text-center text-sm border-t
              ${
                 isPopular
                    ? "border-blue-700 bg-blue-600 dark:border-blue-800 dark:bg-blue-700"
                    : "border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900"
              }`}
            >
               {features.length > defaultVisible && (
                  <button
                     className="transition-colors duration-300 hover:underline cursor-pointer"
                     onClick={() => setExpanded((prev) => !prev)}
                  >
                     {expanded ? "Show less" : "See all features"}
                  </button>
               )}
            </footer>
         </div>
      </div>
   );
}
