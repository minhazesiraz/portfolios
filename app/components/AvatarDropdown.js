"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function AvatarDropdown({ user, logoutForm }) {
   const [isOpen, setIsOpen] = useState(false);
   const dropdownRef = useRef(null);

   // Close dropdown on outside click
   useEffect(() => {
      function handleClickOutside(e) {
         if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setIsOpen(false);
         }
      }

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
         document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   return (
      <div className="relative" ref={dropdownRef}>
         {/* Clickable Avatar Button */}
         <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
         >
            <Image
               src={
                  user?.image ||
                  `https://placehold.co/40x40/cccccc/ffffff?text=${
                     user?.name?.charAt(0).toUpperCase() || "U"
                  }`
               }
               alt="Avatar"
               width={22}
               height={22}
               className="rounded-full ring-2 ring-gray-300 dark:ring-gray-600 object-cover"
            />
         </button>

         {/* Dropdown Menu */}
         {isOpen && (
            <div className="absolute right-0 z-50 w-48 mt-2 bg-white dark:bg-gray-800 shadow rounded-md py-2">
               <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                  <p className="font-semibold truncate">{user.name}</p>
                  <p className="text-xs truncate">{user.email}</p>
               </div>

               <Link
                  href="/CMS"
                  className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setIsOpen(false)}
               >
                  CMS DASH
               </Link>

               <Link
                  href="/CMS/settings"
                  className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setIsOpen(false)}
               >
                  Settings
               </Link>

               <div className="border-t border-gray-200 dark:border-gray-700 my-1" />

               {logoutForm}
            </div>
         )}
      </div>
   );
}
