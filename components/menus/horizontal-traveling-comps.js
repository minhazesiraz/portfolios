"use client";

import SearchComps from "@/components/blogs/search-comps";
import FlyoutMenusComps from "@/components/menus/flyout-menus-comps";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AiOutlineTeam } from "react-icons/ai";
import { BsFillSignpostSplitFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FaUser } from "react-icons/fa";
import {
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
import { TbShoppingCartMinus } from "react-icons/tb";
// import SearchComps from "../blogs/search-comps";

export default function HorizontalTravelingComps({
   mobileProfile,
   avatar,
   logout,
   session
}) {
   const [isOpen, setIsOpen] = useState(false);
   const [visible, setVisible] = useState(true);
   const [serviceOpen, setServiceOpen] = useState(false);
   const lastScrollY = useRef(0);
   const pathname = usePathname();
   //  const { data: session, status } = useSession();
   const searchParams = useSearchParams();
   const [isSearchOpen, setIsSearchOpen] = useState(false);

   // Determine if it's the blogs page
   const isBlogsPage = pathname === "/blogs";
   // Get the 'search' query parameter for the SearchComps defaultValue
   const currentSearchQuery = searchParams.get("search") || "";

   const isAdminUser = session?.user?.role === "admin" || null;

   const dashboardLinks = [
      // GENERAL (non-admin)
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
         roles: ["admin", "editor"]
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
      // ANALYTICS (non-admin)
      {
         name: "Usage Stats",
         href: "/workspaces/usage-stats",
         idol: <FaRegChartBar />,
         roles: ["admin", "editor"]
      },
      // ADMIN (only for admin users)
      {
         name: "Manage Accounts",
         href: "/workspaces/users",
         idol: <MdAccountTree />,
         roles: ["admin"]
      },
      // {
      //    name: "Settings",
      //    href: "/workspaces/settings",
      //    idol: <TbTransactionEuro />,
      //    roles: ["admin"]
      // },
      {
         name: "Manage Orders",
         href: "/workspaces/orders",
         idol: <FaClockRotateLeft />,
         roles: ["admin"]
      },
      {
         name: "Allocate Orders",
         href: "/workspaces/allocate-orders",
         idol: <FaClockRotateLeft />,
         roles: ["admin"]
      }
   ];

   const horizontalLinks = [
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
               desc: "Designing intuitive, engaging interfaces that prioritize user needs and enhance overall experience cross all devices."
            },
            {
               name: "Full-Stack Web Design",
               href: "/services/full-stack-web-design",
               idol: <FaUser />,
               desc: "We create visually stunning and highly effective websites tailored to your brand, ensuring seamless performance and an engaging user experience across all devices."
            },
            {
               name: "End-to-End Data Analytics",
               href: "/services/end-to-end-data-analytics",
               idol: <FaUser />,
               desc: "Streamline your data processes and gain clear, actionable insights with tailored Excel tools, Python scripts, and Power BI visualizations."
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

   // useEffect(() => {
   //    const handleScroll = () => {
   //       const isMobile = window.innerWidth < 1024;

   //       if (!isMobile) {
   //          setVisible(true); // Always show header on desktop
   //          return;
   //       }

   //       const diff = Math.abs(window.scrollY - lastScrollY.current);
   //       if (diff < 10) return; // Prevent rapid toggling

   //       if (window.scrollY > lastScrollY.current) {
   //          setVisible(false); // scrolling down
   //          setIsOpen(false); // close mobile menu
   //       } else {
   //          setVisible(true); // scrolling up
   //          setIsOpen(false); // also close menu
   //       }

   //       lastScrollY.current = window.scrollY;
   //    };

   //    window.addEventListener("scroll", handleScroll);
   //    return () => window.removeEventListener("scroll", handleScroll);
   // }, []);

   useEffect(() => {
      const handleScroll = () => {
         // 1. If the mobile sidebar is open, ignore scroll events completely.
         if (isOpen) return;

         const isMobile = window.innerWidth < 1024;

         if (!isMobile) {
            setVisible(true); // Always show header on desktop
            return;
         }

         const diff = Math.abs(window.scrollY - lastScrollY.current);
         if (diff < 10) return; // Prevent rapid toggling

         if (window.scrollY > lastScrollY.current) {
            setVisible(false); // Hide topbar when scrolling down
            // Removed: setIsOpen(false) 
         } else {
            setVisible(true); // Show topbar when scrolling up
            // Removed: setIsOpen(false)
         }

         lastScrollY.current = window.scrollY;
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
      
   }, [isOpen]); // 2. Added isOpen to the dependency array

   // Prevent background scrolling when the mobile menu is open
   useEffect(() => {
      if (isOpen) {
         document.body.style.overflow = "hidden";
      } else {
         document.body.style.overflow = "unset";
      }

      // Cleanup function just in case the component unmounts while open
      return () => {
         document.body.style.overflow = "unset";
      };
   }, [isOpen]);

   //  if (status === "loading") {
   //     return (
   //        <div className="min-h-screen flex items-center justify-center">
   //           <p className="text-gray-500">Loading...</p>
   //        </div>
   //     );
   //  }

   return (
      <>
         <header
            className={`fixed group top-0 left-0 z-50 w-full transition-transform duration-300 ${
               visible ? "translate-y-0" : "-translate-y-full"
            } bg-white/30 dark:bg-gray-900/30 backdrop-blur-md shadow border-b border-gray-200 dark:border-gray-700`}
         >
            <nav className="container mx-auto flex items-center justify-between h-14 md:h-16 lg:h-18 px-6 py-2.5">
               {/* Logo */}
               <Link
                  href="/"
                  className="text-2xl font-bold text-gray-800 dark:text-white"
               >
                  Minhaz E Siraz
               </Link>

               {/* Desktop Menu */}
               <div className="hidden lg:flex items-center space-x-6">
                  {horizontalLinks.map(({ name, href, children, idol }, i) => {
                     if (name === "Schedule a Meeting") {
                        return (
                           <div
                              key={i}
                              // className="rounded-xs bg-gradient-to-br from-blue-600 to-blue-400 p-0.5"
                              className="border-2 border-blue-500 rounded-xs text-blue-500 dark:text-blue-400 dark:border-blue-400 hover:border-blue-400 hover:text-blue-400 dark:hover:border-blue-500 dark:hover:text-blue-500 duration-300"
                           >
                              <Link
                                 href={href}
                                 //  className="flex h-full w-full items-center justify-center rounded-xs bg-white px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-transparent hover:text-white dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-transparent"
                                 className="flex h-full w-full items-center justify-center rounded-xs px-3 py-1.5 text-sm font-medium"
                              >
                                 <span>{name}</span>
                              </Link>
                           </div>
                        );
                     }
                     return (
                        <div key={i}>
                           {!children ? (
                              <Link
                                 href={href}
                                 className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 text-base ${
                                    pathname === href
                                       ? "text-blue-500 dark:text-blue-400"
                                       : "text-gray-700 dark:text-gray-200"
                                 }`}
                              >
                                 {" "}
                                 {name}{" "}
                              </Link>
                           ) : (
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
                                          <FlyoutMenusComps
                                             items={children}
                                             onClick={() =>
                                                setServiceOpen(false)
                                             }
                                          />
                                       </div>
                                    </div>
                                 )}
                              </div>
                           )}
                        </div>
                     );
                  })}

                  {/* <span className="w-px h-6 bg-white"></span> */}
                  <span className="h-9 w-px bg-gray-400 dark:bg-gray-700"></span>

                  {/* Conditional Search Box for Desktop */}
                  {isBlogsPage && (
                     <div
                     // className="w-full max-w-xs ml-4"
                     >
                        {" "}
                        <SearchComps search={currentSearchQuery} />
                     </div>
                  )}

                  {/* <Link
                     href="/hire-me"
                     className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 border px-2.5 py-0.5 rounded cursor-pointer ${
                        pathname === "/hire-me"
                           ? "text-blue-500 dark:text-blue-400 border-gray-200"
                           : "text-gray-700 dark:text-gray-200 dark:border-gray-600"
                     }`}
                  >
                     <span className="">HIRE ME</span> */}
                  {/* </div> */}
                  {/* </Link> */}
                  {/* <AvatarComps /> */}
                  {avatar}
                  {/* {logout} */}
               </div>

               {/* Mobile menu button */}
               <div className="lg:hidden flex items-center gap-3">
                  {/* Search Icon */}
                  {isBlogsPage && (
                     <button
                        // onClick={() => setIsSearchOpen(!isSearchOpen)}
                        onClick={() => setIsSearchOpen(true)}
                        aria-label="Toggle search"
                        className={`p-1.5 rounded-full text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 ${
                           isSearchOpen || isOpen ? "hidden duration-300" : ""
                        }`}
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
                  {/* <button
                     onClick={() => setIsOpen(!isOpen)}
                     aria-expanded={isOpen}
                     aria-label="Toggle navigation"
                     className="relative z-40 w-8"
                  >
                     hamburger menu lines (same as before)
                     ...
                  </button> */}
                  <button
                     // ref={toggleButtonRef}
                     //  onClick={() => setIsOpen(!isOpen)}
                     //  onClick={() => setIsSearchOpen(false)}
                     onClick={() => {
                        setIsOpen(!isOpen); // Toggles the main mobile menu
                        setIsSearchOpen(false); // Closes the search bar
                     }}
                     aria-expanded={isOpen}
                     aria-label="Toggle navigation"
                     className="relative z-40 order-10 block w-8 self-center lg:hidden"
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

               {/* <div className="md:hidden">
                  <button
                     // ref={toggleButtonRef}
                     //  onClick={() => setIsOpen(!isOpen)}
                     //  onClick={() => setIsSearchOpen(false)}
                     onClick={() => {
                        setIsOpen(!isOpen); // Toggles the main mobile menu
                        setIsSearchOpen(false); // Closes the search bar
                     }}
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
               </div> */}
            </nav>
            {isBlogsPage && isSearchOpen && (
               <div className="fixed w-screen lg:hidden px-6 py-2 bg-white dark:bg-gray-900 shadow">
                  <SearchComps search={currentSearchQuery} />
               </div>
            )}
         </header>

         {/* Mobile Menu */}

         <aside
            //  overflow-y-auto
            className={`fixed top-0 left-0 z-40 h-full w-64 px-5 pt-16 md:pt-18 lg:pt-20 overflow-hidden bg-white/30 dark:bg-gray-900/30 backdrop-blur-md shadow transform transition-transform duration-300 ease-in-out lg:hidden ${
               isOpen ? "translate-x-0" : "-translate-x-full"
            }`}
         >
            <div className="flex flex-col h-full">
               {/* overflow-y-auto */}
               <nav className="-mx-3 space-y-3 overflow-y-auto flex-1 px-1">
                  <div className="space-y-3">
                     {/* {session && (
                        <>
                           <div className="flex items-center gap-4 my-3 mx-3">
                              <Image
                                 src={
                                    session.user.picture
                                       ? session.user.picture
                                       : "https://i.ibb.co/4pDNDk1/avatar.png"
                                    //  : `https://placehold.co/40x40/cccccc/ffffff?text=${
                                    //       session.user.name
                                    //          ?.charAt(0)
                                    //          .toUpperCase() || "U"
                                    //    }`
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
                     )} */}
                     {mobileProfile}
                     {horizontalLinks.map(({ name, href, idol }, i) => {
                        if (name === "Schedule a Meeting") {
                           return (
                              <div
                                 key={i}
                                 //  className="my-1 rounded-xs bg-gradient-to-r from-purple-500 to-blue-500 p-0.5"
                                 className="border-2 border-blue-500 rounded-xs text-blue-500 dark:text-blue-400 dark:border-blue-400 hover:border-blue-400 hover:text-blue-400 dark:hover:border-blue-500 dark:hover:text-blue-500 duration-300"
                              >
                                 <Link
                                    href={href}
                                    onClick={() => setIsOpen(false)}
                                    // className="flex h-full w-full rounded-xs bg-white px-3 py-1.5 text-sm font-medium text-slate-800 transition-colors hover:bg-transparent hover:text-white dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-transparent"
                                    className="flex h-full w-full rounded-xs px-3 py-1.5 text-sm font-medium"
                                 >
                                    {/* {idol}
                                    <span>{name}</span> */}
                                    <span className="w-5 h-5">{idol}</span>
                                    <span className="mx-1.5">{name}</span>
                                 </Link>
                              </div>
                           );
                        }
                        return (
                           <Link
                              key={i}
                              href={href}
                              onClick={() => setIsOpen(false)}
                              className={`flex items-center px-3 transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 ${
                                 pathname === href
                                    ? "text-blue-500 dark:text-blue-400"
                                    : "text-gray-600 dark:text-gray-200"
                              }`}
                           >
                              <span className="w-5 h-5">{idol}</span>
                              <span className="mx-2">{name}</span>
                           </Link>
                        );
                     })}
                     {/* <hr className="border-gray-200 dark:border-gray-600" /> */}

                     {/* {dashboardLinks
                        .filter(({ roles }) =>
                           roles.includes(session?.user.role)
                        ) // only show if user's role matches
                        .map(({ href, idol, name }, i) => (
                           <Link
                              key={i}
                              href={href}
                              onClick={() => setIsOpen(false)}
                              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                           >
                              {name}
                           </Link>
                        ))} */}
                     {session && (
                        <>
                           <h3 className="px-3 text-xs font-semibold text-gray-500 tracking-wider">
                              {/* Workplaces Tools */}
                           </h3>
                           {/* <hr className="border-blue-500 dark:border-blue-400 mx-1.5 w-1/3" /> */}
                           {dashboardLinks
                              .filter(({ roles }) =>
                                 roles.includes(session.user.role)
                              ) // only show if user's role matches
                              .map(({ href, idol, name }, i) => (
                                 <Link
                                    key={i}
                                    href={href}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center px-3 transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 ${
                                       pathname === href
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
                  </div>
                  {/* <hr className="border-gray-200 dark:border-gray-600" /> */}
                  {/* <div className="space-y-3 ">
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
                  </div> */}

                  {/* <div className="space-y-3"></div> */}
               </nav>
               {/* <hr className="border-gray-200 dark:border-gray-600" /> */}
               {session ? (
                  <>
                     <hr className="border-gray-200 dark:border-gray-600" />

                     {logout}
                  </>
               ) : (
                  <>
                     {/* <div>{logout}</div> */}
                     <div>
                        <div className="p-2.5 bg-gray-100 rounded-xs dark:bg-gray-800 w-full max-w-md">
                           <h2 className="text-sm font-medium text-gray-800 dark:text-white">
                              Brains at Work!
                           </h2>

                           <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              We&apos;re cooking up something special — check
                              back later.
                           </p>

                           <div className="mt-2 rounded-xs overflow-hidden">
                              <Image
                                 src="https://images.unsplash.com/photo-1658953229664-e8d5ebd039ba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&h=1374&q=80"
                                 alt="Feature"
                                 width={128} // adjust as needed
                                 height={128} // roughly h-32
                                 className="object-cover rounded-xs w-full h-auto"
                              />
                           </div>
                        </div>
                        <div className="my-3">{logout}</div>
                     </div>
                  </>
               )}

               {/* <div className="absolute left-0 bottom-2 w-full px-2">
                  {session ? (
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
                  )}
                  {logout}
               </div> */}
            </div>
         </aside>
         {/* Backdrop */}
         {isOpen && (
            <div
               className="fixed inset-0 bg-black/60 z-30 lg:hidden"
               onClick={() => setIsOpen(false)}
            />
         )}
      </>
   );
}
