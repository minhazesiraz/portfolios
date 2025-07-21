"use client";

// import SearchComps from "@/components/blogs/search-comps";
import FlyoutMenus from "@/components/menus/flyout-menus-comps";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { GrServicePlay } from "react-icons/gr";
import { LuHandshake } from "react-icons/lu";
import { SiAutocannon, SiLivejournal, SiWorkplace } from "react-icons/si";

export default function HorizontalTravelingComps({ avatar, logout, session }) {
   const [isOpen, setIsOpen] = useState(false);
   const [visible, setVisible] = useState(true);
   const [serviceOpen, setServiceOpen] = useState(false);
   const lastScrollY = useRef(0);
   const pathname = usePathname();
   //  const { data: session, status } = useSession();
   const searchParams = useSearchParams();

   // Determine if it's the blogs page
   const isBlogsPage = pathname === "/blogs";
   // Get the 'search' query parameter for the SearchComps defaultValue
   const currentSearchQuery = searchParams.get("search") || "";

   const isAdminUser = session?.user?.role === "admin" || null;

   const dashboardLinks = [
      // GENERAL (non-admin)
      {
         name: "Profile",
         href: "/CMS/profile",
         idol: <SiAutocannon />,
         roles: ["admin", "editor"]
      },
      {
         name: "Manage Articles",
         href: "/CMS/blogs",
         idol: <FaUser />,
         roles: ["admin", "editor"]
      },
      {
         name: "Create Article",
         href: "/CMS/posts",
         idol: <FaUser />,
         roles: ["admin", "editor"]
      },
      // ANALYTICS (non-admin)
      {
         name: "Charts",
         href: "/CMS/charts",
         idol: <SiAutocannon />,
         roles: ["admin", "editor"]
      },
      // ADMIN (only for admin users)
      {
         name: "Manage Accounts",
         href: "/CMS/users",
         idol: <SiAutocannon />,
         roles: ["admin"]
      },
      {
         name: "Settings",
         href: "/CMS/settings",
         idol: <SiWorkplace />,
         roles: ["admin"]
      }
   ];

   const horizontalLinks = [
      { name: "intro", href: "/", idol: <SiAutocannon /> },
      { name: "about me", href: "/about-me", idol: <FaUser /> },
      { name: "works", href: "/works", idol: <SiWorkplace /> },
      {
         name: "services",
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
      { name: "pricing", href: "/pricing", idol: <FaBangladeshiTakaSign /> },
      { name: "blogs", href: "/blogs", idol: <SiLivejournal /> },
      { name: "hire me", href: "/hire-me", idol: <LuHandshake /> }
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
                              className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 uppercase ${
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
                                 className={`transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer uppercase ${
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

                  {/* Conditional Search Box for Desktop */}
                  {/* {isBlogsPage && (
                     <div
                     // className="w-full max-w-xs ml-4"
                     >
                        {" "}
                        <SearchComps search={currentSearchQuery} />
                     </div>
                  )} */}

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
            <div className="flex flex-col h-full">
               <nav className="-mx-3 space-y-3 flex-1 overflow-y-auto px-1">
                  <div className="space-y-3">
                     {session && (
                        <div className="flex items-center gap-3 my-3">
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
                              width={32}
                              height={32}
                              className="rounded-full ring-2 ring-offset-2 ring-blue-300 dark:ring-blue-600 object-cover"
                           />
                           <div>
                              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                 {session.user.name}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                 {session.user.email}
                              </p>
                           </div>
                        </div>
                     )}
                     {horizontalLinks.map(({ name, href, idol }, i) => (
                        <Link
                           key={i}
                           href={href}
                           onClick={() => setIsOpen(false)}
                           className={`flex items-center px-3 transition-colors duration-300 transform rounded-lg hover:text-blue-500 dark:hover:text-blue-400 hover:font-semibold ${
                              pathname === href
                                 ? "text-blue-500 dark:text-blue-400 font-semibold"
                                 : "text-gray-600 dark:text-gray-200"
                           }`}
                        >
                           <span className="w-5 h-5">{idol}</span>

                           <span className="mx-2 capitalize">{name}</span>
                        </Link>
                     ))}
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
                           <hr className="border-gray-200 dark:border-gray-600" />
                           {dashboardLinks
                              .filter(({ roles }) =>
                                 roles.includes(session.user.role)
                              ) // only show if user's role matches
                              .map(({ href, idol, name }, i) => (
                                 <Link
                                    key={i}
                                    href={href}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center px-3 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700 ${
                                       pathname === href
                                          ? "bg-gray-100 dark:bg-gray-800"
                                          : ""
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
                     <div className="px-2 py-3 border-t border-gray-200 dark:border-gray-700">
                        {logout}
                     </div>
                  </>
               ) : (
                  <>
                     {/* <div>{logout}</div> */}
                     <div>
                        <div className="p-3 bg-gray-100 rounded-lg dark:bg-gray-800 w-full max-w-md">
                           <h2 className="text-sm font-medium text-gray-800 dark:text-white">
                              New feature available!
                           </h2>

                           <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              Lorem ipsum dolor sit amet consectetur adipisicing
                              elit. Natus harum officia eligendi velit.
                           </p>

                           <div className="mt-2 rounded-lg overflow-hidden">
                              <Image
                                 src="https://images.unsplash.com/photo-1658953229664-e8d5ebd039ba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&h=1374&q=80"
                                 alt="Feature"
                                 width={400} // adjust as needed
                                 height={128} // roughly h-32
                                 className="object-cover rounded-lg w-full h-auto"
                              />
                           </div>
                        </div>
                        <div className="">{logout}</div>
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
               className="fixed inset-0 bg-black/50 z-30 md:hidden"
               onClick={() => setIsOpen(false)}
            />
         )}
      </>
   );
}
