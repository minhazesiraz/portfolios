import { getSpecificUser } from "@/app/queries/user-qrs";
import { auth } from "@/auth";
import Image from "next/image";

export default async function SidebarProfile({ variant = "desktop" }) {
   const session = await auth();

   // 🔴 ১. যদি ইউজার লগইন করা না থাকে (Guest User)
   if (!session?.user) {
      if (variant === "desktop") {
         return (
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
         );
      }
      return null;
   }

   // 🔴 ২. লগইন করা থাকলে ডেটাবেজ থেকে লেটেস্ট ডেটা আনবে
   const dbUser = await getSpecificUser(session.user.uid);

   // ডেটাবেজে নতুন ডেটা থাকলে সেটা নেবে, নাহলে সেশনের পুরানো ডেটা ফলব্যাক হিসেবে ব্যবহার করবে
   const name = dbUser?.name || session.user.name;
   const email = dbUser?.email || session.user.email;
   const picture =
      dbUser?.picture ||
      dbUser?.avatar ||
      session.user.picture ||
      `https://placehold.co/96x96/cccccc/ffffff?text=${name?.charAt(0).toUpperCase() || "U"}`;

   // 🔴 ৩. ডেস্কটপ ভিউ (আপনার দেওয়া হুবহু কোড)
   if (variant === "desktop") {
      return (
         <div className="flex flex-col items-center -mx-2">
            <Image
               className="object-cover w-24 h-24 mx-2 rounded-full"
               src={picture}
               alt="avatar"
               width={96}
               height={96}
            />
            <h4 className="mx-2 mt-2 font-medium text-gray-800 dark:text-gray-200">
               {name}
            </h4>
            <p className="mx-2 mt-1 text-sm font-medium text-gray-600 dark:text-gray-400 truncate max-w-full">
               {email}
            </p>
         </div>
      );
   }

   // 🔴 ৪. মোবাইল ভিউ (আপনার দেওয়া হুবহু কোড)
   if (variant === "mobile") {
      return (
         //  <>
         //     <div className="flex items-center gap-4 my-3 mx-3">
         //        <Image
         //           src={picture}
         //           alt="Avatar"
         //           width={40}
         //           height={40}
         //           // className="rounded-full ring-2 ring-offset-2 ring-blue-300 dark:ring-blue-600 object-cover"
         //           className="rounded-full object-cover w-24 h-24 mx-2 border border-gray-200 dark:border-gray-700"
         //        />
         //        <div>
         //           <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate max-w-full">
         //              {name}
         //           </p>
         //           <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-full">
         //              {email}
         //           </p>
         //        </div>
         //     </div>
         //     <hr className="border-gray-200 dark:border-gray-600 mx-1.5" />
         //  </>
         <>
            <div className="flex items-center gap-4 my-3 mx-3">
               <Image
                  src={picture}
                  alt="Avatar"
                  width={40}
                  height={40}
                  // Fixed: Use the commented-out class as a base for small, perfectly rounded avatar with rings
                  // className="rounded-full ring-2 ring-offset-2 ring-blue-300 dark:ring-blue-600 object-cover"
                  className="w-10 h-10 rounded-full object-cover object-center border-2 border-gray-200 dark:border-gray-600"
               />
               <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate max-w-full">
                     {name}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-full">
                     {email}
                  </p>
               </div>
            </div>
            <hr className="border-gray-200 dark:border-gray-600 mx-1.5" />
         </>
      );
   }
}
