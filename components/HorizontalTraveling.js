"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BiLogInCircle } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { GrServicePlay } from "react-icons/gr";
import { LuHandshake } from "react-icons/lu";
import { SiAutocannon, SiLivejournal, SiWorkplace } from "react-icons/si";
import FlyoutMenus from "./FlyoutMenus";

export default function HorizontalTraveling() {
   const [isOpen, setIsOpen] = useState(false);
   const [visible, setVisible] = useState(true);
   const [serviceOpen, setServiceOpen] = useState(false);
   const lastScrollY = useRef(0);
   const pathname = usePathname();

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
      { name: "BLOG", href: "/blog", idol: <SiLivejournal /> }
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

   return (
      <>
         <header
            //  className="relative z-50 bg-white shadow dark:bg-gray-900 border-b border-slate-200 dark:border-slate-700"
            // className="fixed top-0 left-0 z-50 w-full bg-white shadow dark:bg-gray-900 border-b border-slate-200 dark:border-slate-700"
            className={`fixed group top-0 left-0 z-50 w-full transition-transform duration-300 ${
               visible ? "translate-y-0" : "-translate-y-full"
            } bg-white dark:bg-gray-900 shadow`}
         >
            <nav
               className="container mx-auto flex items-center justify-between px-6 py-2.5"
               //  className="w-full max-w-screen-xl mx-auto flex items-center justify-between px-6 py-4 md:px-8"
            >
               {/* Logo */}
               <Link
                  href="/"
                  className="text-xl font-bold text-gray-800 dark:text-white"
               >
                  Minhaz E Siraz
               </Link>

               {/* Desktop Menu */}
               <div className="hidden md:flex items-center space-x-6">
                  {/* {horizontalLinks.map(({ name, href }, i) => (
                     <Link
                        key={i}
                        href={href}
                        className="text-gray-700 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400"
                     >
                        {name}
                     </Link>
                  ))} */}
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
                              // className="relative"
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
                     //  className="flex items-center gap-1.5 rounded-md border border-blue-500 dark:border-blue-400 px-1.5 py-0.5 text-gray-700 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400"
                     className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 border px-2.5 py-0.5 rounded cursor-pointer ${
                        pathname === "/hire-me"
                           ? "text-blue-500 dark:text-blue-400"
                           : "text-gray-700 dark:text-gray-200"
                     }`}
                  >
                     {/* <div className="flex items-center gap-1.5"> */}
                     {/* <MdHandshake className="w-4 h-4" /> */}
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
         {/* className={`fixed top-0 left-0 z-40 h-full w-3/4 bg-white dark:bg-gray-900 transform transition-transform duration-300 ease-in-out md:hidden ${
               isOpen ? "translate-x-0" : "-translate-x-full"
            }`} */}
         <aside
            //  className="flex flex-col w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700"
            // className={`flex flex-col w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700 md:hidden`}
            className={`fixed top-0 left-0 z-40 h-full w-64 px-5 pt-14 overflow-y-auto bg-white dark:bg-gray-900 shadow transform transition-transform duration-300 ease-in-out md:hidden ${
               isOpen ? "translate-x-0" : "-translate-x-full"
            }`}
         >
            {/* <a href="#">
               <img
                  className="w-auto h-7"
                  src="https://merakiui.com/images/logo.svg"
                  alt=""
               />
            </a> */}

            {/* <div className="flex flex-col h-full p-6 pt-16 space-y-4"> */}
            {/* <button
                     onClick={() => setIsOpen(false)}
                     className="self-end text-gray-500 dark:text-gray-200"
                  >
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M6 18L18 6M6 6l12 12"
                        />
                     </svg>
                  </button> */}

            {/* {["Home", "Shop", "Contact", "About"].map((link) => (
                  <Link
                     key={link}
                     href={`/${link.toLowerCase()}`}
                     onClick={() => setIsOpen(false)}
                     className="text-lg text-gray-700 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400"
                  >
                     {link}
                  </Link>
               ))}
            </div> */}
            <div className="flex flex-col justify-between flex-1">
               <nav className="-mx-3 space-y-3">
                  <div className="space-y-3">
                     {/* <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400">
                        analytics
                     </label> */}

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
                           {/* <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth="1.5"
                              stroke="currentColor"
                              className="w-5 h-5"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
                              />
                           </svg> */}

                           <span className="w-5 h-5">{idol}</span>

                           <span className="mx-2 text-sm font-medium">
                              {name}
                           </span>
                        </Link>
                     ))}

                     {/* <a
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                        href="#"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth="1.5"
                           stroke="currentColor"
                           className="w-5 h-5"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
                           />
                        </svg>

                        <span className="mx-2 text-sm font-medium">
                           Preformance
                        </span>
                     </a> */}
                  </div>
                  {/* <hr className="border-gray-200 dark:border-gray-600" /> */}
                  <div className="space-y-3 ">
                     {/* <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400">
                        content
                     </label> */}

                     <Link
                        href="/hire-me"
                        className={`flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700 ${
                           pathname === "/hire-me"
                              ? "bg-gray-100 dark:bg-gray-800"
                              : ""
                        }`}
                     >
                        {/* <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth="1.5"
                           stroke="currentColor"
                           className="w-5 h-5"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                           />
                        </svg> */}
                        <LuHandshake className="w-5 h-5" />

                        <span className="mx-2 text-sm font-medium">
                           HIRE ME
                        </span>
                     </Link>

                     {/* <a
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                        href="#"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth="1.5"
                           stroke="currentColor"
                           className="w-5 h-5"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3"
                           />
                        </svg>

                        <span className="mx-2 text-sm font-medium">
                           Hotspots
                        </span>
                     </a> */}

                     {/* <a
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                        href="#"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth="1.5"
                           stroke="currentColor"
                           className="w-5 h-5"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                           />
                        </svg>

                        <span className="mx-2 text-sm font-medium">
                           Checklists
                        </span>
                     </a> */}
                  </div>

                  <div className="space-y-3">
                     {/* <label className="px-3 text-xs text-gray-500 uppercase dark:text-gray-400">
                        Customization
                     </label>

                     <a
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                        href="#"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth="1.5"
                           stroke="currentColor"
                           className="w-5 h-5"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z"
                           />
                        </svg>

                        <span className="mx-2 text-sm font-medium">Themes</span>
                     </a> */}

                     {/* <a
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                        href="#"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth="1.5"
                           stroke="currentColor"
                           className="w-5 h-5"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z"
                           />
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                           />
                        </svg>

                        <span className="mx-2 text-sm font-medium">
                           Setting
                        </span>
                     </a> */}
                  </div>
               </nav>
               <div className="absolute left-0 bottom-2 w-full px-2">
                  <a
                     className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                     href="#"
                  >
                     <BiLogInCircle className="w-5 h-5" />
                     <span className="mx-2 text-sm font-medium">LOGIN</span>
                     {/* <span className="mx-2 text-sm font-medium">LOGOUT</span> */}

                     {/* <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z"
                        />
                     </svg> */}
                  </a>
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
