"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { GrServicePlay } from "react-icons/gr";
import { LuHandshake } from "react-icons/lu";
import { SiAutocannon, SiLivejournal, SiWorkplace } from "react-icons/si";
import FlyoutMenus from "./FlyoutMenus";

export default function HorizontalTraveling({ logout }) {
   const [isOpen, setIsOpen] = useState(false);
   const [visible, setVisible] = useState(true);
   const [serviceOpen, setServiceOpen] = useState(false);
   const lastScrollY = useRef(0);
   const pathname = usePathname();
   const { data: session, status } = useSession();

   const horizontalLinks = [
      { name: "INTRO", href: "/", idol: <SiAutocannon /> },
      { name: "ABOUT ME", href: "/about-me", idol: <FaUser /> },
      { name: "WORKS", href: "/works", idol: <SiWorkplace /> },
      {
         name: "SERVICES",
         href: "/services",
         idol: <GrServicePlay />,
         children: [
            {
               name: "Web Development",
               href: "/services/#web-development",
               idol: <FaUser />,
               desc: "Lorem ipsum dolor sit amet."
            },
            {
               name: "SEO Optimization",
               href: "/services/#seo",
               idol: <FaUser />,
               desc: "Lorem ipsum dolor sit amet."
            },
            {
               name: "UI/UX Design",
               href: "/services/#ui-ux",
               idol: <FaUser />,
               desc: "Lorem ipsum dolor sit amet."
            }
         ]
      },
      { name: "PRICING", href: "/pricing", idol: <FaBangladeshiTakaSign /> },
      { name: "BLOGS", href: "/blogs", idol: <SiLivejournal /> }
   ];

   useEffect(() => {
      const handleScroll = () => {
         const isMobile = window.innerWidth < 768;

         if (!isMobile) {
            setVisible(true); // Always show header on desktop
            return;
         }

         const diff = Math.abs(window.scrollY - lastScrollY.current);
         if (diff < 10) return; // Prevent rapid toggling

         if (window.scrollY > lastScrollY.current) {
            setVisible(false); // scrolling down
            setIsOpen(false); // close mobile menu
         } else {
            setVisible(true); // scrolling up
            setIsOpen(false); // also close menu
         }

         lastScrollY.current = window.scrollY;
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   if (status === "loading") {
      return (
         <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-500">Loading...</p>
         </div>
      );
   }

   return (
      <>
         <header
            className={`fixed group top-0 left-0 z-50 w-full transition-transform duration-300 ${
               visible ? "translate-y-0" : "-translate-y-full"
            } bg-white dark:bg-gray-900 shadow`}
         >
            <nav className="container mx-auto flex items-center justify-between px-6 py-2.5">
               {/* Logo */}
               <Link
                  href="/"
                  className="text-xl font-bold text-gray-800 dark:text-white"
               >
                  Minhaz E Siraz
               </Link>

               {/* Desktop Menu */}
               <div className="hidden md:flex items-center space-x-6">
                  {horizontalLinks.map(({ name, href, children }, i) => (
                     <div key={i}>
                        {!children ? (
                           <Link
                              href={href}
                              className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 ${
                                 pathname === href
                                    ? "text-blue-500 dark:text-blue-400"
                                    : "text-gray-700 dark:text-gray-200"
                              }`}
                           >
                              {name}
                           </Link>
                        ) : (
                           // ✅ Wrap both button and FlyoutMenus inside the same hoverable container
                           <div
                              onMouseEnter={() => setServiceOpen(true)}
                              onMouseLeave={() => setServiceOpen(false)}
                           >
                              <button
                                 className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer ${
                                    pathname === href
                                       ? "text-blue-500 dark:text-blue-400"
                                       : "text-gray-700 dark:text-gray-200"
                                 }`}
                              >
                                 {name}
                              </button>

                              {serviceOpen && (
                                 <div className="absolute w-screen -left-2.5 z-50">
                                    <div className="bg-white dark:bg-gray-900 shadow">
                                       <FlyoutMenus
                                          items={children}
                                          onClick={() => setServiceOpen(false)}
                                       />
                                    </div>
                                 </div>
                              )}
                           </div>
                        )}
                     </div>
                  ))}

                  {/* <span className="w-px h-6 bg-white"></span> */}

                  <Link
                     href="/hire-me"
                     className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 border px-2.5 py-0.5 rounded cursor-pointer ${
                        pathname === "/hire-me"
                           ? "text-blue-500 dark:text-blue-400"
                           : "text-gray-700 dark:text-gray-200"
                     }`}
                  >
                     <span className="">HIRE ME</span>
                     {/* </div> */}
                  </Link>
               </div>

               {/* Mobile menu button */}
               <div className="md:hidden">
                  <button
                     // ref={toggleButtonRef}
                     onClick={() => setIsOpen(!isOpen)}
                     aria-expanded={isOpen}
                     aria-label="Toggle navigation"
                     className="relative z-40 order-10 block w-8 self-center md:hidden"
                  >
                     <div className="absolute left-1/2 top-1/2 w-6 -translate-x-1/2 -translate-y-1/2 transform">
                        <span
                           className={`absolute block h-0.5 w-full transform rounded-full bg-slate-900 transition duration-300 ${
                              isOpen
                                 ? "rotate-45 translate-y-0"
                                 : "-translate-y-2"
                           } dark:bg-slate-200`}
                        ></span>
                        <span
                           className={`absolute block h-0.5 w-full transform rounded-full bg-slate-900 transition duration-300 ${
                              isOpen ? "-rotate-45" : "translate-y-0"
                           } dark:bg-slate-200`}
                        ></span>
                        <span
                           className={`absolute block h-0.5 w-1/2 origin-top-left transform rounded-full bg-slate-900 transition-all duration-300 ${
                              isOpen ? "w-0 opacity-0" : "translate-y-2"
                           } dark:bg-slate-200`}
                        ></span>
                     </div>
                  </button>
               </div>
            </nav>
         </header>

         {/* Mobile Menu */}

         <aside
            className={`fixed top-0 left-0 z-40 h-full w-64 px-5 pt-14 overflow-y-auto bg-white dark:bg-gray-900 shadow transform transition-transform duration-300 ease-in-out md:hidden ${
               isOpen ? "translate-x-0" : "-translate-x-full"
            }`}
         >
            <div className="flex flex-col justify-between flex-1">
               <nav className="-mx-3 space-y-3">
                  <div className="space-y-3">
                     {horizontalLinks.map(({ name, href, idol }, i) => (
                        <Link
                           key={i}
                           href="/"
                           onClick={() => setIsOpen(false)}
                           className={`flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700 ${
                              pathname === href
                                 ? "bg-gray-100 dark:bg-gray-800"
                                 : ""
                           }`}
                        >
                           <span className="w-5 h-5">{idol}</span>

                           <span className="mx-2 text-sm font-medium">
                              {name}
                           </span>
                        </Link>
                     ))}
                  </div>
                  {/* <hr className="border-gray-200 dark:border-gray-600" /> */}
                  <div className="space-y-3 ">
                     <Link
                        href="/hire-me"
                        className={`flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700 ${
                           pathname === "/hire-me"
                              ? "bg-gray-100 dark:bg-gray-800"
                              : ""
                        }`}
                     >
                        <LuHandshake className="w-5 h-5" />

                        <span className="mx-2 text-sm font-medium">
                           HIRE ME
                        </span>
                     </Link>
                  </div>

                  <div className="space-y-3"></div>
               </nav>

               <div className="absolute left-0 bottom-2 w-full px-2">
                  {/* {session ? (
                     <button
                        onClick={() => signOut({ redirectTo: "/login" })}
                        className="flex w-full items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                     >
                        <BiLogInCircle className="w-5 h-5" />
                        <span className="mx-2 text-sm font-medium">LOGOUT</span>
                     </button>
                  ) : (
                     <Link
                        href="/login"
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                     >
                        <BiLogInCircle className="w-5 h-5" />
                        <span className="mx-2 text-sm font-medium">LOGIN</span>
                     </Link>
                  )} */}
                  {logout}
               </div>
            </div>
         </aside>
         {/* Backdrop */}
         {isOpen && (
            <div
               className="fixed inset-0 bg-black/50 z-30 md:hidden"
               onClick={() => setIsOpen(false)}
            />
         )}
      </>
   );
}

// import React from 'react';

// function formatDateAndRelativeTime(createdAt) {
//   const date = new Date(createdAt); // Ensure createdAt is a valid date string or Date object
//   const now = new Date(); // Get the current date and time

//   // Format the date for display (e.g., "July 14, 2025")
//   const formattedDate = date.toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "long",
//     day: "numeric"
//   });

//   // Calculate the difference in milliseconds
//   const diffTime = Math.abs(now.getTime() - date.getTime());

//   // Calculate the difference in days
//   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convert ms to days

//   let relativeTime = "";
//   if (diffDays === 0) {
//     relativeTime = "today";
//   } else if (diffDays === 1) {
//     relativeTime = "1 day ago";
//   } else {
//     relativeTime = `${diffDays} days ago`;
//   }

//   // Combine them for display, or return separately as needed
//   return { formattedDate, relativeTime, fullDisplay: `${formattedDate} (${relativeTime})` };
// }

// // Example usage in a React component:
// export default function BlogPost({ createdAt }) {
//   const { formattedDate, relativeTime } = formatDateAndRelativeTime(createdAt);

//   return (
//     <div>
//       <p>Published on: {formattedDate}</p>
//       <p>({relativeTime})</p>
//       {/* Or combine them directly */}
//       <p>Published: {formattedDate} ({relativeTime})</p>
//     </div>
//   );
// }

// To test with a value
// <BlogPost createdAt="2025-07-10T12:00:00Z" /> // Example: 4 days ago from July 14, 2025
// <BlogPost createdAt="2025-07-14T03:00:00Z" /> // Example: Today
