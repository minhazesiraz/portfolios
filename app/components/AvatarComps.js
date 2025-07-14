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
import { auth } from "@/auth";
// import AvatarDropdown from "./AvatarDropdown";
import Link from "next/link";
import { BiLogInCircle } from "react-icons/bi";
import AvatarDropdown from "./AvatarDropdown";

export default async function AvatarComps() {
   const session = await auth();

   if (!session?.user) {
      return (
         <Link
            href="/login"
            className="flex items-center px-3 py-2 text-gray-600 transition duration-300 rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
         >
            <BiLogInCircle className="w-5 h-5" />
            <span className="mx-2 text-sm font-medium">LOGIN</span>
         </Link>
      );
   }

   const user = {
      name: session.user.name,
      email: session.user.email,
      image: session.user.image || session.user.picture
   };

   // Server-side rendered logout form
   const logoutForm = (
      <form action={handleLogout}>
         <button
            type="submit"
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
         >
            <BiLogInCircle className="mr-2 h-4 w-4" />
            Logout
         </button>
      </form>
   );

   return <AvatarDropdown user={user} logoutForm={logoutForm} />;
}
