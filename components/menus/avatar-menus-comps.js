"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaUser } from "react-icons/fa";
import { SiAutocannon, SiWorkplace } from "react-icons/si";

export default function AvatarMenusComps({ user, logout }) {
   const [isOpen, setIsOpen] = useState(false);
   const dropdownRef = useRef(null);

   const isAdminUser = user.role === "admin";

   const dashboardLinks = [
      // GENERAL (non-admin)
      {
         name: "Details",
         href: "/CMS/profile",
         idol: <SiAutocannon />
      },
      { name: "Manage Articles", href: "/CMS/blogs", idol: <FaUser /> },
      { name: "Create Article", href: "/CMS/posts", idol: <FaUser /> },
      // ANALYTICS (non-admin)
      {
         name: "Charts",
         href: "/CMS/charts",
         idol: <SiAutocannon />
      },
      // ADMIN (only for admin users)
      {
         name: "Manage Accounts",
         href: "/CMS/users",
         idol: <SiAutocannon />,
         isAdmin: true
      },
      {
         name: "Settings",
         href: "/CMS/settings",
         idol: <SiWorkplace />,
         isAdmin: true
      }
   ];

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
            className="focus:outline-none flex items-center cursor-pointer"
         >
            <Image
               src={
                  user?.picture ||
                  `https://placehold.co/40x40/cccccc/ffffff?text=${
                     user?.name?.charAt(0).toUpperCase() || "U"
                  }`
               }
               alt="Avatar"
               width={28}
               height={28}
               className="rounded-full ring-2 ring-blue-300 dark:ring-blue-600 object-cover"
            />
         </button>

         {/* Dropdown Menu */}
         {isOpen && (
            <div className="absolute right-0 z-50 w-52 mt-4 bg-white dark:bg-gray-800 shadow rounded-xs py-1">
               <div className="px-4 py-2 text-gray-700 dark:text-gray-300">
                  <p className="font-semibold truncate">{user.name}</p>
                  <p className="text-xs truncate">{user.email}</p>
               </div>

               {dashboardLinks
                  .filter(({ isAdmin }) => !isAdmin || isAdminUser) // Only show if not admin-specific OR if user is admin
                  .map(({ href, idol, name }, i) => (
                     <Link
                        key={i}
                        href={href}
                        className="block px-4 py-1.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => setIsOpen(false)}
                     >
                        {name}
                     </Link>
                  ))}

               {/* <Link
                  href="/CMS"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setIsOpen(false)}
               >
                  PROFILE
               </Link>

               <Link
                  href="/CMS/settings"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setIsOpen(false)}
               >
                  SETTINGS
               </Link> */}

               {/* <div className="border-t border-gray-200 dark:border-gray-700 py-0.5" /> */}
               <hr className="border-gray-200 dark:border-gray-700 my-1" />

               {logout}
            </div>
         )}
      </div>
   );
}
