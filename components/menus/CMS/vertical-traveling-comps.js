"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
// import { usePathname, useSearchParams } = from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AiOutlineTeam } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { FaUser } from "react-icons/fa";
import {
   FaBangladeshiTakaSign,
   FaClockRotateLeft,
   FaRegChartBar
} from "react-icons/fa6";
import { GrServicePlay } from "react-icons/gr";
import { ImParagraphCenter } from "react-icons/im";
import { IoSettingsOutline } from "react-icons/io5";
import { MdAccountTree } from "react-icons/md";
import { RiQuillPenAiFill } from "react-icons/ri";
import { SiAutocannon, SiManageiq, SiWorkplace } from "react-icons/si";

export default function VerticalTravelingComps({ avatar, logout, session }) {
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const [isHeaderVisible, setIsHeaderVisible] = useState(true);
   const [isServiceMenuOpen, setIsServiceMenuOpen] = useState(false); // Renamed and managed
   const lastScrollY = useRef(0);
   const pathname = usePathname();
   const searchParams = useSearchParams();
   const [isSearchOpen, setIsSearchOpen] = useState(false);

   // Determine if it's the blogs page
   const isBlogsPage = pathname === "/blogs";
   // Get the 'search' query parameter for the SearchComps defaultValue
   const currentSearchQuery = searchParams.get("search") || "";

   // Consider simplifying isAdminUser if not strictly needed for rendering.
   // The filtering for dashboardLinks already handles roles.
   // const isAdminUser = session?.user?.role === "admin";

   const dashboardLinks = [
      // GENERAL (non-admin)
      {
         name: "Profile",
         href: "/CMS/profile",
         idol: <CgProfile />,
         roles: ["admin", "editor"]
      },
      {
         name: "Manage Articles",
         href: "/CMS/blogs",
         idol: <SiManageiq />,
         roles: ["admin", "editor"]
      },
      {
         name: "Create Article",
         href: "/CMS/posts",
         idol: <RiQuillPenAiFill />,
         roles: ["admin", "editor"]
      },
      // ANALYTICS (non-admin)
      {
         name: "Charts",
         href: "/CMS/charts",
         idol: <FaRegChartBar />,
         roles: ["admin", "editor"]
      },
      // ADMIN (only for admin users)
      {
         name: "Manage Accounts",
         href: "/CMS/users",
         idol: <MdAccountTree />,
         roles: ["admin"]
      },
      {
         name: "Settings",
         href: "/CMS/settings",
         idol: <IoSettingsOutline />,
         roles: ["admin"]
      }
   ];

   const mainNavigationLinks = [
      { name: "Intro", href: "/", idol: <SiAutocannon /> },
      { name: "Who I Am", href: "/about-me", idol: <FaUser /> },
      { name: "Works", href: "/works", idol: <SiWorkplace /> },
      {
         name: "Services",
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
      { name: "Pricing", href: "/pricing", idol: <FaBangladeshiTakaSign /> },
      { name: "Teams", href: "/teams", idol: <AiOutlineTeam /> },
      { name: "Blogs", href: "/blogs", idol: <ImParagraphCenter /> },
      {
         name: "Schedule a Meeting",
         href: "/hire-me",
         idol: <FaClockRotateLeft />
      }
   ];

   // Effect for header visibility on scroll
   useEffect(() => {
      const handleScroll = () => {
         const isMobile = window.innerWidth < 768;

         if (!isMobile) {
            setIsHeaderVisible(true); // Always show header on desktop
            return;
         }

         const diff = Math.abs(window.scrollY - lastScrollY.current);
         if (diff < 10) return; // Prevent rapid toggling

         if (window.scrollY > lastScrollY.current) {
            setIsHeaderVisible(false); // scrolling down
            setIsMobileMenuOpen(false); // close mobile menu
            setIsSearchOpen(false); // close search if open
         } else {
            setIsHeaderVisible(true); // scrolling up
         }

         lastScrollY.current = window.scrollY;
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   // Close mobile menu or search when route changes
   useEffect(() => {
      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
   }, [pathname, searchParams]);

   return (
      <>
         {/* Header (fixed on top, hidden on mobile scroll down) */}
         <header
            className={`md:fixed md:top-0 md:left-0 z-50 md:hidden md:w-full transition-transform duration-300 ${
               isHeaderVisible ? "translate-y-0" : "-translate-y-full"
            } bg-white dark:bg-gray-900 shadow md:shadow-none md:border-b dark:border-gray-700`}
         >
            <nav className="container mx-auto flex items-center justify-between px-6 py-2.5">
               {/* Logo */}
               <Link
                  href="/"
                  className="text-xl font-bold text-gray-800 dark:text-white"
                  onClick={() => {
                     setIsMobileMenuOpen(false);
                     setIsSearchOpen(false);
                  }}
               >
                  Minhaz E Siraz
               </Link>

               {/* Mobile menu and search buttons */}
               <div className="md:hidden flex items-center gap-3">
                  {isBlogsPage && (
                     <button
                        onClick={() => {
                           setIsSearchOpen(!isSearchOpen);
                           setIsMobileMenuOpen(false); // Close mobile menu if search opens
                        }}
                        aria-label="Toggle search"
                        className={`p-1.5 rounded-full text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300`}
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           className="w-5 h-5"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 3.5a7.5 7.5 0 0013.15 13.15z"
                           />
                        </svg>
                     </button>
                  )}

                  {/* Mobile menu button */}
                  <button
                     onClick={() => {
                        setIsMobileMenuOpen(!isMobileMenuOpen);
                        setIsSearchOpen(false); // Close search if mobile menu opens
                     }}
                     aria-expanded={isMobileMenuOpen}
                     aria-label="Toggle navigation"
                     className="relative z-40 block w-8 self-center"
                  >
                     <div className="absolute left-1/2 top-1/2 w-6 -translate-x-1/2 -translate-y-1/2 transform">
                        <span
                           className={`absolute block h-0.5 w-full transform rounded-full bg-slate-900 transition duration-300 ${
                              isMobileMenuOpen
                                 ? "rotate-45 translate-y-0"
                                 : "-translate-y-2"
                           } dark:bg-slate-200`}
                        ></span>
                        <span
                           className={`absolute block h-0.5 w-full transform rounded-full bg-slate-900 transition duration-300 ${
                              isMobileMenuOpen ? "-rotate-45" : "translate-y-0"
                           } dark:bg-slate-200`}
                        ></span>
                        <span
                           className={`absolute block h-0.5 w-1/2 origin-top-left transform rounded-full bg-slate-900 transition-all duration-300 ${
                              isMobileMenuOpen
                                 ? "w-0 opacity-0"
                                 : "translate-y-2"
                           } dark:bg-slate-200`}
                        ></span>
                     </div>
                  </button>
               </div>
            </nav>
         </header>

         {/* Desktop Sidebar */}
         <aside className="fixed top-0 left-0 z-40 hidden md:flex flex-col w-64 h-screen px-4 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700 pt-20">
            {session ? (
               <div className="flex flex-col items-center mt-6 -mx-2">
                  <Image
                     className="object-cover w-24 h-24 mx-2 rounded-full"
                     src={
                        session.user.picture
                           ? session.user.picture
                           : `https://placehold.co/96x96/cccccc/ffffff?text=${
                                session.user.name?.charAt(0).toUpperCase() ||
                                "U"
                             }`
                     }
                     alt="avatar"
                     width={96}
                     height={96}
                  />
                  <h4 className="mx-2 mt-2 font-medium text-gray-800 dark:text-gray-200">
                     {session.user.name}
                  </h4>
                  <p className="mx-2 mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                     {session.user.email}
                  </p>
               </div>
            ) : (
               <div className="flex flex-col items-center mt-6 -mx-2">
                  <Image
                     className="object-cover w-24 h-24 mx-2 rounded-full"
                     src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
                     alt="avatar placeholder"
                     width={96}
                     height={96}
                  />
                  <h4 className="mx-2 mt-2 font-medium text-gray-800 dark:text-gray-200">
                     Guest User
                  </h4>
                  <p className="mx-2 mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                     Please log in
                  </p>
               </div>
            )}

            <div className="flex flex-col justify-between flex-1 mt-6">
               <nav>
                  {session && (
                     <>
                        <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider mb-2">
                           CMS Tools
                        </h3>
                        {dashboardLinks
                           .filter(({ roles }) =>
                              roles.includes(session.user.role)
                           )
                           .map(({ href, idol, name }, i) => (
                              <Link
                                 key={i}
                                 href={href}
                                 className={`flex items-center px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ${
                                    pathname.startsWith(href) // Use startsWith for CMS routes
                                       ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                       : "text-gray-600 dark:text-gray-200"
                                 }`}
                              >
                                 <span className="w-5 h-5">{idol}</span>
                                 <span className="mx-4 font-medium">
                                    {name}
                                 </span>
                              </Link>
                           ))}
                        <hr className="my-6 border-gray-200 dark:border-gray-600" />
                     </>
                  )}

                  <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider mb-2">
                     Main Navigation
                  </h3>
                  {mainNavigationLinks.map((link, i) => (
                     <div key={i}>
                        <Link
                           href={link.href}
                           className={`flex items-center px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ${
                              pathname === link.href
                                 ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                 : "text-gray-600 dark:text-gray-200"
                           }`}
                           onClick={() =>
                              link.children &&
                              setIsServiceMenuOpen(!isServiceMenuOpen)
                           } // Toggle service submenu
                        >
                           <span className="w-5 h-5">{link.idol}</span>
                           <span className="mx-4 font-medium">{link.name}</span>
                        </Link>
                        {link.children &&
                           isServiceMenuOpen && ( // Render children only if service menu is open
                              <div className="ml-8 mt-2 space-y-2">
                                 {link.children.map((child, idx) => (
                                    <Link
                                       key={idx}
                                       href={child.href}
                                       className={`flex items-center px-4 py-2 text-sm transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ${
                                          pathname === child.href
                                             ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                             : "text-gray-600 dark:text-gray-200"
                                       }`}
                                    >
                                       {child.name}
                                    </Link>
                                 ))}
                              </div>
                           )}
                     </div>
                  ))}
               </nav>

               <div className="mt-6">
                  {session ? (
                     <>
                        <hr className="my-6 border-gray-200 dark:border-gray-600" />
                        {logout}
                     </>
                  ) : (
                     <div className="p-2.5 bg-gray-100 rounded dark:bg-gray-800 w-full max-w-md">
                        <h2 className="text-sm font-medium text-gray-800 dark:text-white">
                           Brains at Work!
                        </h2>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                           We&apos;re cooking up something special — check back
                           later.
                        </p>
                        <div className="mt-2 rounded overflow-hidden">
                           <Image
                              src="https://images.unsplash.com/photo-1658953229664-e8d5ebd039ba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&h=1374&q=80"
                              alt="Feature"
                              width={128}
                              height={128}
                              className="object-cover rounded w-full h-auto"
                           />
                        </div>
                        <div className="my-3">{logout}</div>{" "}
                        {/* This logout is likely a login button if session is null */}
                     </div>
                  )}
               </div>
            </div>
         </aside>

         {/* Mobile Menu (hidden on desktop) */}
         <aside
            className={`fixed top-0 left-0 z-40 h-full w-64 px-5 pt-14 overflow-y-auto bg-white dark:bg-gray-900 shadow transform transition-transform duration-300 ease-in-out md:hidden ${
               isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
         >
            <div className="flex flex-col h-full">
               <nav className="-mx-3 space-y-3 flex-1 overflow-y-auto px-1">
                  {session && (
                     <>
                        <div className="flex items-center gap-4 my-3 mx-3">
                           <Image
                              src={
                                 session.user.picture
                                    ? session.user.picture
                                    : `https://placehold.co/40x40/cccccc/ffffff?text=${
                                         session.user.name
                                            ?.charAt(0)
                                            .toUpperCase() || "U"
                                      }`
                              }
                              alt="Avatar"
                              width={40}
                              height={40}
                              className="rounded-full ring-2 ring-offset-2 ring-blue-300 dark:ring-blue-600 object-cover"
                           />
                           <div>
                              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                                 {session.user.name}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                                 {session.user.email}
                              </p>
                           </div>
                        </div>
                        <hr className="border-gray-200 dark:border-gray-600 mx-1.5" />
                     </>
                  )}

                  {mainNavigationLinks.map((link, i) => (
                     <div key={i}>
                        <Link
                           href={link.href}
                           onClick={() => {
                              setIsMobileMenuOpen(false);
                              if (link.children)
                                 setIsServiceMenuOpen(!isServiceMenuOpen);
                           }}
                           className={`flex items-center px-3 transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 ${
                              pathname === link.href
                                 ? "text-blue-500 dark:text-blue-400"
                                 : "text-gray-600 dark:text-gray-200"
                           }`}
                        >
                           <span className="w-5 h-5">{link.idol}</span>
                           <span className="mx-2">{link.name}</span>
                        </Link>
                        {link.children && isServiceMenuOpen && (
                           <div className="ml-6 mt-2 space-y-2">
                              {link.children.map((child, idx) => (
                                 <Link
                                    key={idx}
                                    href={child.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center px-3 py-1 text-sm transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 ${
                                       pathname === child.href
                                          ? "text-blue-500 dark:text-blue-400"
                                          : "text-gray-600 dark:text-gray-200"
                                    }`}
                                 >
                                    {child.name}
                                 </Link>
                              ))}
                           </div>
                        )}
                     </div>
                  ))}

                  {session && (
                     <>
                        <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider mt-4">
                           CMS Tools
                        </h3>
                        {dashboardLinks
                           .filter(({ roles }) =>
                              roles.includes(session.user.role)
                           )
                           .map(({ href, idol, name }, i) => (
                              <Link
                                 key={i}
                                 href={href}
                                 onClick={() => setIsMobileMenuOpen(false)}
                                 className={`flex items-center px-3 transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 ${
                                    pathname.startsWith(href)
                                       ? "text-blue-500 dark:text-blue-400"
                                       : "text-gray-600 dark:text-gray-200"
                                 }`}
                              >
                                 <span className="w-5 h-5">{idol}</span>
                                 <span className="mx-2 font-medium capitalize">
                                    {name}
                                 </span>
                              </Link>
                           ))}
                     </>
                  )}
               </nav>

               {/* Logout/Login section for mobile */}
               <div className="mt-auto pb-4">
                  {session ? (
                     <>
                        <hr className="my-6 border-gray-200 dark:border-gray-600" />
                        {logout}
                     </>
                  ) : (
                     <div className="mt-4">
                        <div className="p-2.5 bg-gray-100 rounded dark:bg-gray-800 w-full">
                           <h2 className="text-sm font-medium text-gray-800 dark:text-white">
                              Brains at Work!
                           </h2>
                           <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              We&apos;re cooking up something special — check
                              back later.
                           </p>
                           <div className="mt-2 rounded overflow-hidden">
                              <Image
                                 src="https://images.unsplash.com/photo-1658953229664-e8d5ebd039ba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&h=1374&q=80"
                                 alt="Feature"
                                 width={128}
                                 height={128}
                                 className="object-cover rounded w-full h-auto"
                              />
                           </div>
                        </div>
                        <div className="my-3">{logout}</div>{" "}
                        {/* This is likely a login button if session is null */}
                     </div>
                  )}
               </div>
            </div>
         </aside>

         {/* Backdrop for mobile menu */}
         {isMobileMenuOpen && (
            <div
               className="fixed inset-0 bg-black/50 z-30 md:hidden"
               onClick={() => setIsMobileMenuOpen(false)}
            />
         )}
      </>
   );
}
