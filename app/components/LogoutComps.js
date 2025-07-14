// app/components/AvatarSection.tsx
import { handleLogout } from "@/app/actions/granting/logout-acts";
import { auth } from "@/auth";
import Link from "next/link";
import { BiLogInCircle } from "react-icons/bi";
// import { handleLogout } from "../actions/granting/logout-acts";

export default async function LogoutComps() {
   // const session = await getServerSession(authOptions);
   const session = await auth();

   if (!session?.user) {
      return (
         <Link
            href="/login"
            className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
         >
            <BiLogInCircle className="w-5 h-5" />
            <span className="mx-2 text-sm font-medium">LOGIN</span>
         </Link>
      );
   }

   return (
      <form action={handleLogout}>
         <button
            type="submit"
            className="flex w-full items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
         >
            <BiLogInCircle className="w-5 h-5" />
            <span className="mx-2 text-sm font-medium">LOGOUT</span>
         </button>
      </form>
   );
}
