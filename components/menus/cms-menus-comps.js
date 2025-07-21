// app/components/AvatarSection.tsx
import { auth } from "@/auth";
import Image from "next/image";
import { FaUser } from "react-icons/fa";
import { SiAutocannon, SiWorkplace } from "react-icons/si";
// import { handleLogout } from "../actions/granting/logout-acts";

export default async function CMSMenusComps() {
   // const session = await getServerSession(authOptions);
   const session = await auth();

   const isAdminUser = session?.user?.role === "admin";

   const dashboardLinks = [
      // GENERAL (non-admin)
      {
         name: "Profile",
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

   if (session?.user) {
      return (
         <>
            <div className="flex items-center gap-2">
               <Image
                  width={32}
                  height={32}
                  src={session.user.picture || "/default-avatar.png"}
                  alt="User Avatar"
                  className="w-8 h-8 rounded-full"
               />
               <div className="flex flex-col items-start gap-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                     {session.user.name}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                     {session.user.email}
                  </span>
               </div>
            </div>
            {/* <div>
               {dashboardLinks
                  .filter(({ isAdmin }) => !isAdmin || isAdminUser) // Only show if not admin-specific OR if user is admin
                  .map(({ href, idol, name }, i) => (
                     <Link
                        key={i}
                        href={href}
                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        // onClick={() => setIsOpen(false)}
                     >
                        {name}
                     </Link>
                  ))}
            </div> */}
         </>
      );
   }
}
