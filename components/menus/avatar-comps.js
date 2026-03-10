// // app/components/AvatarSection.tsx
// import { handleLogout } from "@/app/actions/granting/logout-acts";
// import { auth } from "@/auth";
// import Link from "next/link";
// import { BiLogInCircle } from "react-icons/bi";
// // import { handleLogout } from "../actions/granting/logout-acts";

// export default async function AvatarComps() {
//    // const session = await getServerSession(authOptions);
//    const session = await auth();

//    if (!session?.user) {
//       return (
//          <Link
//             href="/login"
//             className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
//          >
//             <BiLogInCircle className="w-5 h-5" />
//             <span className="mx-2 text-sm font-medium">LOGIN</span>
//          </Link>
//       );
//    }

//    return (
//       <form action={handleLogout}>
//          <button
//             type="submit"
//             className="flex w-full items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
//          >
//             <BiLogInCircle className="w-5 h-5" />
//             <span className="mx-2 text-sm font-medium">LOGOUT</span>
//          </button>
//       </form>
//    );
// }

// app/components/avatar/AvatarServer.tsx

import { handleLogout } from "@/app/actions/granting/logout-acts";
import { getSpecificUser } from "@/app/queries/user-qrs";
import { auth } from "@/auth";
import AvatarMenusComps from "@/components/menus/avatar-menus-comps";
// import AvatarDropdown from "./AvatarDropdown";
import Link from "next/link";
import { BiLogInCircle } from "react-icons/bi";

export default async function AvatarComps() {
   const session = await auth();

   if (!session?.user) {
      return (
         <>
            {/* <span className="h-6 w-0.5 bg-slate-200 dark:bg-slate-700"></span> */}
            <Link
               href="/login"
               className="transition-colors duration-300 transform hover:text-blue-500 dark:hover:text-blue-400 flex items-center gap-2"
               // className="flex items-center text-gray-600 transition duration-300 rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
            >
               {/* <HiLogin className="w-5 h-5" /> */}
               {/* <RiLoginCircleLine /> */}
               <span
               //  className="mx-2 text-sm font-medium"
               >
                  Sign in
               </span>
            </Link>
         </>
      );
   }

   const dbUser = await getSpecificUser(session.user.uid);

   const user = {
      // name: session.user.name,
      // email: session.user.email,
      // picture: session.user.picture || session.user.image,
      // role: session.user.role || "editor"
      name: dbUser?.name || session.user.name,
      email: dbUser?.email || session.user.email,
      picture:
         dbUser?.picture ||
         dbUser?.avatar ||
         session.user.picture ||
         `https://placehold.co/96x96/cccccc/ffffff?text=${name?.charAt(0).toUpperCase() || "U"}`,
      role: dbUser?.role || session.user.role || "editor"
   };

   // ডেটাবেজে নতুন ডেটা থাকলে সেটা নেবে, নাহলে সেশনের পুরানো ডেটা ফলব্যাক হিসেবে ব্যবহার করবে
   // const name = dbUser?.name || session.user.name;
   // const email = dbUser?.email || session.user.email;
   // const picture =
   //    dbUser?.picture ||
   //    dbUser?.avatar ||
   //    session.user.picture ||
   //    `https://placehold.co/96x96/cccccc/ffffff?text=${name?.charAt(0).toUpperCase() || "U"}`;
   //   const role = dbUser?.role || session.user.role || "editor";

   // Server-side rendered logout form
   const logout = (
      <form action={handleLogout}>
         <button
            type="submit"
            className="flex items-center w-full px-4 py-1.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
         >
            <BiLogInCircle className="mr-2" />
            Sign Out
         </button>
      </form>
   );

   return (
      <>
         {/* <span className="h-6 w-0.5 bg-slate-200 dark:bg-slate-700"></span> */}
         <AvatarMenusComps user={user} logout={logout} />
      </>
   );
}
