import { auth } from "@/auth";
import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { GrServicePlay } from "react-icons/gr";
import { SiAutocannon, SiLivejournal, SiWorkplace } from "react-icons/si";

const VerticalTravelingComps = async ({ logout }) => {
   //  const pathname = usePathname();
   const session = await auth();
   console.log("vertical traveling", session);

   if (!session.user) return null;

   const isAdminUser = session.user.role === "admin";

   const dashboardLinks = [
      {
         name: "CMS DASH",
         href: "/CMS",
         idol: <SiAutocannon />
      },
      {
         name: "USERS",
         href: "/CMS/users",
         idol: <SiAutocannon />,
         isAdmin: true
      },
      {
         name: "SETTINGS",
         href: "/CMS/settings",
         idol: <SiWorkplace />,
         isAdmin: true
      },
      { name: "BLOGS", href: "/CMS/blogs", idol: <FaUser /> },
      { name: "POSTS", href: "/CMS/posts", idol: <FaUser /> }
   ];

   const verticalLinks = [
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

   return (
      <aside className="fixed flex flex-col w-64 h-screen px-4 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700">
         <a href="#" className="mx-auto">
            <Image
               className="w-auto h-6 sm:h-7"
               src="https://merakiui.com/images/full-logo.svg"
               alt="MerakiUI Logo"
               width={100}
               height={28}
            />
         </a>

         <div className="flex flex-col items-center mt-6 -mx-2">
            <Image
               className="object-cover w-24 h-24 mx-2 rounded-full"
               //  src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
               src={session?.user?.picture}
               alt="avatar"
               width={96}
               height={96}
            />
            <h4 className="mx-2 mt-2 font-medium text-gray-800 dark:text-gray-200">
               {/* John Doe */}
               {session?.user?.name}
            </h4>
            <p className="mx-2 mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
               {/* john@example.com */}
               {session?.user?.email}
            </p>
         </div>

         <div className="relative flex flex-col justify-between flex-1 mt-6">
            <nav>
               <div>
                  <div className="space-y-3">
                     {/* {dashboardLinks.map(({ name, href, idol, isAdmin }, i) => (
                        <Link
                           key={i}
                           className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg hover:dark:bg-gray-800 dark:text-gray-200"
                           href={href}
                        >
                           {idol}
                           <span className="mx-4 font-medium">{name}</span>
                        </Link>
                     ))} */}
                     {/* Filter dashboardLinks based on isAdmin and user's role */}
                     {dashboardLinks
                        .filter(({ isAdmin }) => !isAdmin || isAdminUser) // Only show if not admin-specific OR if user is admin
                        .map(({ href, idol, name }, i) => (
                           <Link
                              key={i}
                              className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg hover:dark:bg-gray-800 dark:text-gray-200"
                              href={href}
                           >
                              {idol}
                              <span className="mx-4 font-medium">{name}</span>
                           </Link>
                        ))}
                  </div>
                  <hr className="my-3" />
                  {/* Public url */}
                  <div className="space-y-3">
                     {verticalLinks.map(({ name, href, idol }, i) => (
                        <Link
                           key={i}
                           //  className="flex items-center px-4 py-2 text-gray-700 bg-gray-100 rounded-lg dark:bg-gray-800 dark:text-gray-200"
                           className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg hover:dark:bg-gray-800 dark:text-gray-200"
                           href={href}
                        >
                           {/* <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                     >
                        <path
                           d="M19 11H5M19 11C20.1046 11 21 11.8954 21 13V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V13C3 11.8954 3.89543 11 5 11M19 11V9C19 7.89543 18.1046 7 17 7M5 11V9C5 7.89543 5.89543 7 7 7M7 7V5C7 3.89543 7.89543 3 9 3H15C16.1046 3 17 3.89543 17 5V7M7 7H17"
                           stroke="currentColor"
                           strokeWidth="2"
                           strokeLinecap="round"
                           strokeLinejoin="round"
                        />
                     </svg> */}
                           {idol}
                           <span className="mx-4 font-medium">{name}</span>
                        </Link>
                     ))}
                  </div>
                  <div className="absolute left-0 bottom-0 w-full">
                     {logout}
                  </div>
               </div>
            </nav>
         </div>
      </aside>
   );
};

export default VerticalTravelingComps;
