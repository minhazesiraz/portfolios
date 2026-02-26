import { getPostsByUserId } from "@/app/queries/blogs-qrs";
import { getSpecificUser } from "@/app/queries/user-qrs";
import { auth } from "@/auth";
import LeftCards from "@/components/subscribers/left-cards";
import RightTabs from "@/components/subscribers/right-tabs";

export default async function Page() {
   const session = await auth();
   const user = await getSpecificUser(session.user.uid);
   const JSONParseUser = JSON.parse(JSON.stringify(user));
   //  console.log("Fetched user in profile page:", user);
   //  console.log("Session data in profile page:", session);
   const posts = await getPostsByUserId(user._id);
   console.log("Fetched posts for user in profile page:", posts);

   if (!session?.user) {
      return null;
      // return (
      //    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-200">
      //       <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl p-6 text-center">
      //          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
      //             Access Denied
      //          </h2>
      //          <p className="text-gray-700 dark:text-gray-300 mb-6">
      //             You do not have permission to access this page.
      //          </p>
      //          <a
      //             href="/login"
      //             className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors duration-200"
      //          >
      //             Go to Login
      //          </a>
      //       </div>
      //    </div>
      // );
   }

   return (
      <div
         //  className="relative min-h-screen w-full flex items-center justify-center bg-linear-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-200 overflow-y-auto"
         className="relative w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-200 overflow-y-auto"
      >
         <div className="w-full max-w-6xl grid md:grid-cols-12 gap-6 lg:gap-8 my-auto">
            <LeftCards user={JSONParseUser} />
            <RightTabs user={JSONParseUser} posts={posts} />
         </div>
      </div>
   );
}
