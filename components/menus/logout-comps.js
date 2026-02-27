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
            className="flex items-center px-2 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 dark:hover:text-blue-400 hover:text-blue-500"
         >
            <BiLogInCircle className="w-5 h-5" />
            <span className="mx-2 text-sm font-medium">Sign in</span>
         </Link>
      );
   }

   return (
      <form action={handleLogout}>
         <button
            type="submit"
            suppressHydrationWarning // 🔴 FIX: এই লাইনটি যুক্ত করা হয়েছে
            className="flex w-full items-center md:px-3 my-1 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700 cursor-pointer"
         >
            <BiLogInCircle className="w-5 h-5" />
            <span className="mx-3 py-2 text-sm font-medium">Sign Out</span>
         </button>
      </form>
   );
}
