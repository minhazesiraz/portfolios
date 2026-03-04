// "use client";

// import { useEffect, useRef, useState } from "react";
// import { MdOutlineArrowDropDownCircle } from "react-icons/md";

// export default function CustomSelect({
//    name, // ফর্মের hidden input এর নাম
//    value, // বর্তমান সিলেক্টেড ভ্যালু
//    onChange, // সিলেক্ট করলে যে ফাংশন ফায়ার হবে
//    options = [], // ড্রপডাউনের অপশনগুলো [{ label: "A", value: "a", dotColor: "bg-blue-500" }]
//    placeholder = "–– Select an option ––",
//    required = false
// }) {
//    const [isOpen, setIsOpen] = useState(false);
//    const dropdownRef = useRef(null);

//    // বাইরে ক্লিক করলে ড্রপডাউন বন্ধ করার লজিক
//    useEffect(() => {
//       const handleClickOutside = (event) => {
//          if (
//             dropdownRef.current &&
//             !dropdownRef.current.contains(event.target)
//          ) {
//             setIsOpen(false);
//          }
//       };
//       document.addEventListener("mousedown", handleClickOutside);
//       return () =>
//          document.removeEventListener("mousedown", handleClickOutside);
//    }, []);

//    // সিলেক্ট করা অপশনটি খুঁজে বের করা
//    const selectedOption = options.find((opt) => opt.value === value) || null;

//    return (
//       <div className="relative" ref={dropdownRef}>
//          {/* 🔴 Select Button (Direct Classes Applied Here) */}
//          <div
//             onClick={() => setIsOpen(!isOpen)}
//             className={`w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-s-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 truncate cursor-pointer flex items-center justify-between ${
//                isOpen ? "border-blue-500 ring-2 ring-blue-500" : ""
//             }`}
//          >
//             <span
//                className={`font-medium flex items-center gap-2 ${value ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"}`}
//             >
//                {/* ডট কালার থাকলে দেখাবে */}
//                {selectedOption?.dotColor && (
//                   <span
//                      className={`w-2 h-2 rounded-full ${selectedOption.dotColor}`}
//                   ></span>
//                )}
//                <span className="truncate">
//                   {selectedOption ? selectedOption.label : placeholder}
//                </span>
//             </span>

//             <div className="pointer-events-none flex items-center shrink-0 ml-2">
//                <MdOutlineArrowDropDownCircle
//                   className={`text-blue-600 dark:text-blue-400 text-2xl transition-transform duration-300 ${
//                      isOpen ? "rotate-180" : "rotate-0"
//                   }`}
//                />
//             </div>
//          </div>

//          {/* 🔴 Dropdown List */}
//          {isOpen && (
//             <ul className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
//                {options.map((opt, index) => (
//                   <li
//                      key={index}
//                      onClick={() => {
//                         onChange(opt.value);
//                         setIsOpen(false);
//                      }}
//                      className={`px-4 py-3 cursor-pointer text-sm font-medium transition-colors border-b border-gray-100 dark:border-gray-700/50 last:border-0 flex items-center gap-2
//                         ${
//                            value === opt.value
//                               ? "bg-blue-50/50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
//                               : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
//                         }
//                      `}
//                   >
//                      {opt.dotColor && (
//                         <span
//                            className={`w-2 h-2 rounded-full ${opt.dotColor}`}
//                         ></span>
//                      )}
//                      {opt.label}
//                   </li>
//                ))}
//             </ul>
//          )}

//          {/* 🔴 Hidden Input (অরিজিনাল ফর্ম সাবমিটের জন্য) */}
//          <input type="hidden" name={name} value={value} required={required} />
//       </div>
//    );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { MdOutlineArrowDropDownCircle } from "react-icons/md";

export default function CustomSelect({
   name,
   value,
   onChange,
   options = [],
   placeholder = "–– Select an option ––",
   required = false,
   className = "" // 🔴 FIX: প্যারেন্ট থেকে স্টাইল রিসিভ করার জন্য className প্রপ যুক্ত করা হলো
}) {
   const [isOpen, setIsOpen] = useState(false);
   const dropdownRef = useRef(null);

   useEffect(() => {
      const handleClickOutside = (event) => {
         if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
         ) {
            setIsOpen(false);
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
         document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   const selectedOption = options.find((opt) => opt.value === value) || null;

   // বেস ক্লাসগুলো (যেগুলো সব সময় থাকবে), আর সাথে প্যারেন্ট থেকে আসা className যুক্ত হবে
   const baseClasses =
      "w-full px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer flex items-center justify-between";

   // যদি প্যারেন্ট থেকে কোনো ব্যাকগ্রাউন্ড বা বর্ডার না আসে, তবে ডিফল্ট স্টাইল পাবে
   const defaultStyles = className.includes("bg-")
      ? ""
      : "bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md";

   return (
      <div className="relative w-full" ref={dropdownRef}>
         {/* 🔴 Select Button */}
         <div
            onClick={() => setIsOpen(!isOpen)}
            className={`${baseClasses} ${defaultStyles} ${className} ${
               isOpen ? "border-blue-500 ring-2 ring-blue-500" : ""
            }`}
         >
            <span
               className={`font-medium flex items-center gap-2 ${value ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"}`}
            >
               {/* ডট কালার */}
               {selectedOption?.dotColor && (
                  <span
                     className={`w-2 h-2 rounded-full ${selectedOption.dotColor}`}
                  ></span>
               )}

               {/* 🔴 টেক্সট কালার যদি অপশন থেকে পাস করা হয় */}
               <span className={`truncate ${selectedOption?.textColor || ""}`}>
                  {selectedOption ? selectedOption.label : placeholder}
               </span>
            </span>

            <div className="pointer-events-none flex items-center shrink-0 ml-2">
               <MdOutlineArrowDropDownCircle
                  className={`text-gray-400 dark:text-gray-500 text-xl transition-transform duration-300 ${
                     isOpen ? "rotate-180 text-blue-500" : "rotate-0"
                  }`}
               />
            </div>
         </div>

         {/* 🔴 Dropdown List */}
         {isOpen && (
            <ul className="absolute z-100 w-full mt-1.5 bg-white dark:bg-[#1a1f2e] border-r border-r-gray-200 dark:border-r-gray-700 border-b border-b-gray-200 dark:border-b-gray-700 border-l border-l-gray-200 dark:border-l-gray-700 border-t-2 border-t-blue-600 dark:border-t-blue-400 rounded-xs shadow-xs max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
               {options.map((opt, index) => (
                  <li
                     key={index}
                     onClick={() => {
                        onChange(opt.value);
                        setIsOpen(false);
                     }}
                     className={`px-4 py-2.5 cursor-pointer text-sm font-medium transition-colors border-b border-gray-100 dark:border-gray-700/50 last:border-0 flex items-center gap-2
                        ${
                           value === opt.value
                              ? "bg-blue-50/50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                              : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        }
                     `}
                  >
                     {/* ডট কালার */}
                     {opt.dotColor && (
                        <span
                           className={`w-2 h-2 rounded-full ${opt.dotColor}`}
                        ></span>
                     )}

                     {/* 🔴 টেক্সট কালার অ্যাপ্লাই */}
                     <span
                        className={`${opt.textColor || "text-gray-700 dark:text-gray-200"}`}
                     >
                        {opt.label}
                     </span>
                  </li>
               ))}
            </ul>
         )}

         <input type="hidden" name={name} value={value} required={required} />
      </div>
   );
}
