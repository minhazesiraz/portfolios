"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AiOutlineTeam } from "react-icons/ai";
import { BsFillSignpostSplitFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FaUser } from "react-icons/fa";
import {
   FaArrowTurnDown,
   FaArrowTurnUp,
   FaBangladeshiTakaSign,
   FaClockRotateLeft,
   FaRegChartBar
} from "react-icons/fa6";
import { GoFileSymlinkFile } from "react-icons/go";
import { GrServicePlay } from "react-icons/gr";
import { HiOutlineCurrencyBangladeshi } from "react-icons/hi";
import { ImParagraphCenter } from "react-icons/im";
import { LuSettings2 } from "react-icons/lu";
import { MdAccountTree, MdContactSupport } from "react-icons/md";
import { RiProgress3Line, RiQuillPenAiFill } from "react-icons/ri";
import { SiAutocannon, SiManageiq, SiWorkplace } from "react-icons/si";
import { TbShoppingCartMinus, TbTransactionEuro } from "react-icons/tb";

// Assuming SearchComps is still a client component and imported correctly
// import SearchComps from "@/components/blogs/search-comps"; // Uncomment if SearchComps is a file you have

export default function VerticalTravelingComps({
   desktopProfile,
   mobileProfile,
   avatar,
   logout,
   session
}) {
   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const [isHeaderVisible, setIsHeaderVisible] = useState(true);
   const [isServiceMenuOpen, setIsServiceMenuOpen] = useState(false);
   const lastScrollY = useRef(0);
   const pathname = usePathname();
   const searchParams = useSearchParams();
   const [isSearchOpen, setIsSearchOpen] = useState(false);

   const isBlogsPage = pathname === "/blogs";
   const currentSearchQuery = searchParams.get("search") || "";

   // Active link চেক করার লজিক
   const isLinksActive = (href) => {
      const [linkPath, linkQuery] = href.split("?");

      // ১. যদি মূল পাথ না মিলে, তাহলে লিংকটি Active নয়
      if (pathname !== linkPath) return false;

      // ২. যদি লিংকে কোনো Query Parameter থাকে (যেমন: tabs=files)
      if (linkQuery) {
         const params = new URLSearchParams(linkQuery);
         // লিংকের প্যারামিটারগুলোর সাথে বর্তমান URL-এর প্যারামিটারগুলো হুবহু মিলে কিনা চেক করা
         for (const [key, value] of params.entries()) {
            if (searchParams.get(key) !== value) {
               return false;
            }
         }
      }
      return true;
   };

   const dashboardLinks = [
      {
         name: "Orders",
         href: "/workspaces/subscribers?tabs=orders",
         idol: <TbShoppingCartMinus />,
         roles: ["subscriber"]
      },
      {
         name: "Milestones",
         href: "/workspaces/subscribers?tabs=milestones",
         idol: <RiProgress3Line />,
         roles: ["subscriber"]
      },
      {
         name: "Files & Assets",
         href: "/workspaces/subscribers?tabs=files",
         idol: <GoFileSymlinkFile />,
         roles: ["subscriber"]
      },
      {
         name: "Invoices & Billing",
         href: "/workspaces/subscribers?tabs=invoices-billing",
         idol: <HiOutlineCurrencyBangladeshi />,
         roles: ["subscriber"]
      },
      {
         name: "Tickets",
         href: "/workspaces/subscribers?tabs=tickets",
         idol: <MdContactSupport />,
         roles: ["subscriber"]
      },
      // {
      //    name: "Write a Reviews",
      //    href: "/workspaces/subscribers?tabs=reviews",
      //    idol: <MdFeedback />,
      //    roles: ["subscriber"]
      // },
      {
         name: "Your Posts",
         href: "/workspaces/subscribers?tabs=posts",
         idol: <BsFillSignpostSplitFill />,
         roles: ["editor"]
      },
      {
         name: "About You",
         href: "/workspaces/subscribers?tabs=personals",
         idol: <CgProfile />,
         roles: ["admin", "editor", "subscriber"]
      },
      {
         name: "Security Settings",
         href: "/workspaces/subscribers?tabs=security-settings",
         idol: <LuSettings2 />,
         roles: ["admin", "editor", "subscriber"]
      },
      {
         name: "Manage Articles",
         href: "/workspaces/blogs",
         idol: <SiManageiq />,
         roles: ["admin", "editor"]
      },
      {
         name: "Create Article",
         href: "/workspaces/posts",
         idol: <RiQuillPenAiFill />,
         roles: ["admin", "editor"]
      },
      {
         name: "Usage Stats",
         href: "/workspaces/usage-stats",
         idol: <FaRegChartBar />,
         roles: ["admin"]
      },
      {
         name: "Manage Accounts",
         href: "/workspaces/users",
         idol: <MdAccountTree />,
         roles: ["admin"]
      },
      {
         name: "Manage Orders",
         href: "/workspaces/orders",
         idol: <FaClockRotateLeft />,
         roles: ["admin"]
      },
      {
         name: "Allocate Orders",
         href: "/workspaces/allocate-orders",
         idol: <TbTransactionEuro />,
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
               name: "UI/UX Design",
               href: "/services/ui-ux-design",
               idol: <FaUser />,
               desc: "Lorem ipsum dolor sit amet."
            },
            {
               name: "Full-Stack Web Design",
               href: "/services/full-stack-web-design",
               idol: <FaUser />,
               desc: "Lorem ipsum dolor sit amet."
            },
            {
               name: "End-to-End Data Analytics",
               href: "/services/end-to-end-data-analytics",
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

   useEffect(() => {
      const handleScroll = () => {
         const isMobileView = window.innerWidth < 768; // Define mobile view here

         if (!isMobileView) {
            setIsHeaderVisible(true); // Header always visible on desktop
            return;
         }

         const diff = Math.abs(window.scrollY - lastScrollY.current);
         if (diff < 10) return;

         if (window.scrollY > lastScrollY.current) {
            setIsHeaderVisible(false); // Scrolling down
            setIsMobileMenuOpen(false); // Close mobile menu
            setIsSearchOpen(false); // Close search if open
         } else {
            setIsHeaderVisible(true); // Scrolling up
         }
         lastScrollY.current = window.scrollY;
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   useEffect(() => {
      // Close mobile menu or search when route changes
      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
   }, [pathname, searchParams]);

   return (
      <>
         {/* Mobile-only Header (fixed on top, hidden on scroll down) */}
         <header
            className={`fixed top-0 left-0 w-full transition-transform duration-300 md:hidden ${
               // Header only visible on mobile
               isHeaderVisible ? "translate-y-0" : "-translate-y-full"
            } bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl shadow z-50 border-b border-gray-200 dark:border-gray-800`} // Higher z-index for mobile header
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
               <div className="flex items-center gap-3">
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

                  {/* Mobile menu button (Hamburger) */}
                  <button
                     onClick={() => {
                        setIsMobileMenuOpen(!isMobileMenuOpen);
                        setIsSearchOpen(false); // Close search if mobile menu opens
                     }}
                     aria-expanded={isMobileMenuOpen}
                     aria-label="Toggle navigation"
                     className="relative block w-8 self-center z-50" // Ensures hamburger is above search overlay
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
            {/* Mobile Search Input (appears directly below header) */}
            {isBlogsPage && isSearchOpen && (
               // Make sure SearchComps is imported and available
               // If SearchComps requires "use client", ensure it's imported in a "use client" file
               // that then renders this component, or refactor SearchComps to be a server component
               <div className="md:hidden px-6 pb-2 bg-white dark:bg-gray-900 shadow-md">
                  {/* <SearchComps search={currentSearchQuery} /> */}
                  <input
                     type="text"
                     defaultValue={currentSearchQuery}
                     placeholder="Search blogs..."
                     className="block w-full py-1.5 px-3 border border-gray-300 rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
                  />
               </div>
            )}
         </header>

         {/* Desktop Sidebar (fixed on desktop, hidden on mobile) */}
         <aside className="fixed top-0 left-0 bottom-0 hidden md:flex flex-col w-72 px-4 overflow-y-auto bg-white/10 border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900/10 backdrop-blur-xl dark:border-gray-700 pt-3 z-20">
            {" "}
            {/* Lower z-index than mobile header/menu */}
            {/* {session ? (
               <div className="flex flex-col items-center -mx-2">
                  {" "}
                  <Image
                     className="object-cover w-24 h-24 mx-2 rounded-full"
                     src={
                        session.user.picture ||
                        `https://placehold.co/96x96/cccccc/ffffff?text=${
                           session.user.name?.charAt(0).toUpperCase() || "U"
                        }`
                     }
                     alt="avatar"
                     width={96}
                     height={96}
                  />
                  <h4 className="mx-2 mt-2 font-medium text-gray-800 dark:text-gray-200">
                     {session.user.name}
                  </h4>
                  <p className="mx-2 mt-1 text-sm font-medium text-gray-600 dark:text-gray-400 truncate max-w-full">
                     {session.user.email}
                  </p>
               </div>
            ) : (
               <div className="flex flex-col items-center -mx-2">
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
            )} */}
            {desktopProfile}
            <div className="flex flex-col justify-between flex-1">
               <nav>
                  {session && (
                     <>
                        {/* <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider mb-2">
                           CMS Tools
                        </h3> */}
                        <hr className="mt-1 border-gray-200 dark:border-gray-600" />
                        {/* {dashboardLinks
                           .filter(({ roles }) =>
                              roles.includes(session.user.role)
                           )
                           .map(({ href, idol, name }, i) => (
                              <Link
                                 key={i}
                                 href={href}
                                 className={`flex items-center px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 my-1 ${
                                    pathname.startsWith(href)
                                       ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                       : "text-gray-600 dark:text-gray-200"
                                 }`}
                              >
                                 <span className="w-5 h-5">{idol}</span>
                                 <span className="mx-4 font-medium">
                                    {name}
                                 </span>
                              </Link>
                           ))} */}
                        {dashboardLinks
                           .filter(({ roles }) =>
                              roles.includes(session.user.role)
                           )
                           .map(({ href, idol, name }, i) => {
                              const isReloadLink = href.startsWith(
                                 "/workspaces/subscribers"
                              );
                              const CustomLink = isReloadLink ? "a" : Link;

                              // আমাদের বানানো ফাংশন দিয়ে চেক করছি লিংকটি Active কিনা
                              const active = isLinksActive(href);

                              return (
                                 <CustomLink
                                    key={i}
                                    href={href}
                                    className={`flex items-center px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 my-1 ${
                                       active // 👈 এখানে Active লজিক বসানো হয়েছে
                                          ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                          : "text-gray-600 dark:text-gray-200"
                                    }`}
                                 >
                                    <span className="w-5 h-5">{idol}</span>
                                    <span className="mx-4 font-medium">
                                       {name}
                                    </span>
                                 </CustomLink>
                              );
                           })}
                        {/* <hr className="my-6 border-gray-200 dark:border-gray-600" /> */}
                     </>
                  )}

                  <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider mb-2 flex items-center gap-1">
                     Workplaces <FaArrowTurnUp />
                  </h3>
                  {/* {mainNavigationLinks.map((link, i) => (
                     <div key={i}>
                        <Link
                           href={link.href}
                           className={`flex items-center px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 my-1 ${
                              pathname === link.href
                                 ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                 : "text-gray-600 dark:text-gray-200"
                           }`}
                           onClick={() =>
                              link.children &&
                              setIsServiceMenuOpen(!isServiceMenuOpen)
                           }
                        >
                           <span className="w-5 h-5">{link.idol}</span>
                           <span className="mx-4 font-medium">{link.name}</span>
                        </Link>
                        {link.children && isServiceMenuOpen && (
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
                  ))} */}
                  {mainNavigationLinks.map((link, i) => (
                     <div key={i}>
                        {/* 🔴 কন্ডিশনাল রেন্ডারিং: সাব-মেনু থাকলে বাটন, না থাকলে রেগুলার লিংক */}
                        {link.children ? (
                           // সাব-মেনু থাকলে এটি শুধু টগল বাটন হিসেবে কাজ করবে
                           <button
                              onClick={() =>
                                 setIsServiceMenuOpen(!isServiceMenuOpen)
                              }
                              className={`w-full flex items-center justify-between px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 my-1 ${
                                 pathname.startsWith(link.href)
                                    ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                    : "text-gray-600 dark:text-gray-200"
                              }`}
                           >
                              <div className="flex items-center">
                                 <span className="w-5 h-5 flex items-center justify-center">
                                    {link.idol}
                                 </span>
                                 <span className="mx-4 font-medium">
                                    {link.name}
                                 </span>
                              </div>

                              {/* একটি ছোট্ট অ্যারো আইকন, যা মেনু ওপেন হলে ঘুরে যাবে */}
                              <svg
                                 className={`w-4 h-4 transition-transform duration-300 ${
                                    isServiceMenuOpen ? "rotate-180" : ""
                                 }`}
                                 fill="none"
                                 viewBox="0 0 24 24"
                                 stroke="currentColor"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                 />
                              </svg>
                           </button>
                        ) : (
                           // সাব-মেনু না থাকলে স্বাভাবিক লিংক হিসেবে কাজ করবে
                           <Link
                              href={link.href}
                              className={`flex items-center px-4 py-2 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 my-1 ${
                                 pathname === link.href
                                    ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                    : "text-gray-600 dark:text-gray-200"
                              }`}
                           >
                              <span className="w-5 h-5 flex items-center justify-center">
                                 {link.idol}
                              </span>
                              <span className="mx-4 font-medium">
                                 {link.name}
                              </span>
                           </Link>
                        )}

                        {/* 🔴 সাব-মেনু (ড্রপডাউন) রেন্ডার করা হচ্ছে */}
                        {link.children && isServiceMenuOpen && (
                           <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-200 dark:border-gray-700 pl-4 mb-2 animate-in slide-in-from-top-2 duration-200">
                              {link.children.map((child, idx) => (
                                 <Link
                                    key={idx}
                                    href={child.href}
                                    className={`flex items-center px-4 py-2 text-sm transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 tracking-tighter ${
                                       // এখানে hash (যেমন: #web-development) ম্যাচ করানো একটু ট্রিকি, তাই ইনক্লুডস ব্যবহার করা ভালো
                                       pathname === child.href
                                          ? "bg-gray-100 dark:bg-gray-800 text-blue-500 dark:text-blue-400"
                                          : "text-gray-500 dark:text-gray-400"
                                    }`}
                                 >
                                    {/* চাইল্ডের আইকন চাইলে দেখাতে পারেন */}
                                    {/* <span className="w-4 h-4 mr-3 opacity-70">{child.idol}</span> */}
                                    {child.name}
                                 </Link>
                              ))}
                           </div>
                        )}
                     </div>
                  ))}
               </nav>

               {/* Logout/Login section for desktop */}
               <div>
                  {" "}
                  {/* Added padding bottom for logout button */}
                  {session ? (
                     <>
                        <hr className="border-gray-200 dark:border-gray-600" />
                        <div>{logout}</div>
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
                        <div>{logout}</div>
                     </div>
                  )}
               </div>
            </div>
         </aside>

         {/* Mobile Menu (slide-in on mobile, hidden on desktop) */}
         <aside
            className={`fixed top-0 left-0 h-full w-64 px-5 pt-14 overflow-y-auto bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl shadow transform transition-transform duration-300 ease-in-out md:hidden ${
               isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            } z-40`}
         >
            <div className="flex flex-col h-full">
               <nav className="-mx-3 space-y-3 flex-1 overflow-y-auto px-1">
                  {/* {session && (
                     <>
                        <div className="flex items-center gap-4 my-3 mx-3">
                           <Image
                              src={
                                 session.user.picture ||
                                 `https://placehold.co/40x40/cccccc/ffffff?text=${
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
                              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate max-w-full">
                                 {session.user.name}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-full">
                                 {session.user.email}
                              </p>
                           </div>
                        </div>
                        <hr className="border-gray-200 dark:border-gray-600 mx-1.5" />
                     </>
                  )} */}
                  {mobileProfile}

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
                        <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider mt-4 flex items-center gap-1">
                           Workplaces <FaArrowTurnDown />
                        </h3>
                        {/* {dashboardLinks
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
                           ))} */}
                        {dashboardLinks
                           .filter(({ roles }) =>
                              roles.includes(session.user.role)
                           )
                           .map(({ href, idol, name }, i) => {
                              const isReloadLink = href.startsWith(
                                 "/workspaces/subscribers"
                              );
                              const CustomLink = isReloadLink ? "a" : Link;

                              // আমাদের বানানো ফাংশন দিয়ে চেক করছি
                              const active = isLinksActive(href);

                              return (
                                 <CustomLink
                                    key={i}
                                    href={href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center px-3 transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 ${
                                       active // 👈 এখানে Active লজিক বসানো হয়েছে
                                          ? "text-blue-500 dark:text-blue-400"
                                          : "text-gray-600 dark:text-gray-200"
                                    }`}
                                 >
                                    <span className="w-5 h-5">{idol}</span>
                                    <span className="mx-2 font-medium capitalize">
                                       {name}
                                    </span>
                                 </CustomLink>
                              );
                           })}
                     </>
                  )}
               </nav>

               {/* Logout/Login section for mobile */}
               <div className="">
                  {session ? (
                     <>
                        <hr className="mt-3 border-gray-200 dark:border-gray-600" />
                        <div>{logout}</div>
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
                        <div>{logout}</div>
                     </div>
                  )}
               </div>
            </div>
         </aside>

         {/* Backdrop for mobile menu */}
         {isMobileMenuOpen && (
            <div
               className="fixed inset-0 bg-black/50 z-30 md:hidden" // z-30 is good for backdrop
               onClick={() => setIsMobileMenuOpen(false)}
            />
         )}
      </>
   );
}
