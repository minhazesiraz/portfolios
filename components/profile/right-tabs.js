// "use client";

// import { useState } from "react";
// import Orders from "./orders";
// import PersonalsInfo from "./personals-info";
// import Posts from "./posts";
// import Reviews from "./Reviews";
// import SecuritySettings from "./security-settings";
// import Settings from "./settings";

// export default function RightTabs({ user, posts }) {
//    const [activeTabs, setActiveTabs] = useState("personals");

//    // সব ট্যাবের লিস্ট তৈরি করেছি। যেগুলোতে 'roles' নেই, সেগুলো সবাই দেখতে পাবে।
//    const allTabs = [
//       { identifier: "personals", labels: "Personal Info" },
//       { identifier: "security", labels: "Security" },
//       { identifier: "orders", labels: "Orders" },
//       { identifier: "reviews", labels: "Reviews" },
//       // শুধুমাত্র editor এবং admin এই ট্যাবটি দেখতে পারবে
//       { identifier: "posts", labels: "Posts", roles: ["admin", "editor"] },
//       { identifier: "settings", labels: "Settings" }
//    ];

//    // ইউজারের রোল অনুযায়ী ট্যাবগুলো ফিল্টার করে নিচ্ছি
//    const visibleTabs = allTabs.filter((tab) => {
//       // যদি ট্যাবে কোনো specific role ডিফাইন করা না থাকে, তবে সবাই দেখতে পাবে
//       if (!tab.roles) return true;
//       // যদি role ডিফাইন করা থাকে, তবে ইউজারের রোলটি সেই অ্যারের মধ্যে থাকতে হবে
//       return tab.roles.includes(user?.role);
//    });

//    return (
//       <div className="md:col-span-8 lg:col-span-9 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl flex flex-col">
//          {/* Tabs Header */}
//          <div className="flex overflow-x-auto hide-scrollbar border-b border-white/40 dark:border-gray-700/50 p-4 gap-2">
//             {/* এখন map করার সময় visibleTabs ব্যবহার করছি */}
//             {visibleTabs.map((jobs) => (
//                <button
//                   key={jobs.identifier}
//                   onClick={() => setActiveTabs(jobs.identifier)}
//                   className={`whitespace-nowrap px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 cursor-pointer ${
//                      activeTabs === jobs.identifier
//                         ? "bg-blue-600/90 text-white shadow-lg shadow-blue-500/30 border border-blue-500/50"
//                         : "bg-white/30 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/40 border border-transparent hover:border-white/40 dark:hover:border-gray-600/50"
//                   }`}
//                >
//                   {jobs.labels}
//                </button>
//             ))}
//          </div>

//          {/* Tab Content Area */}
//          <div className="p-6 sm:p-8 flex-grow">
//             {activeTabs === "personals" && <PersonalsInfo user={user} />}
//             {activeTabs === "security" && <SecuritySettings />}
//             {activeTabs === "orders" && <Orders />}
//             {activeTabs === "reviews" && <Reviews user={user} />}

//             {/* Posts ট্যাবটিতে ক্লিক করলে কম্পোনেন্টটি লোড হবে */}
//             {activeTabs === "posts" && <Posts posts={posts} />}

//             {activeTabs === "settings" && <Settings />}
//          </div>
//       </div>
//    );
// }

"use client";

import { useEffect, useState } from "react";
import Orders from "./orders";
import PersonalsInfo from "./personals-info";
import Posts from "./posts";
import Reviews from "./Reviews";
import SecuritySettings from "./security-settings";
import Settings from "./settings";

export default function RightTabs({ user, posts }) {
   const [activeTabs, setActiveTabs] = useState("personals");

   const allTabs = [
      { identifier: "personals", labels: "Personal Info" },
      { identifier: "security", labels: "Security" },
      { identifier: "orders", labels: "Orders" },
      { identifier: "reviews", labels: "Reviews" },
      { identifier: "posts", labels: "Posts", roles: ["admin", "editor"] },
      { identifier: "settings", labels: "Settings" }
   ];

   const visibleTabs = allTabs.filter((tab) => {
      if (!tab.roles) return true;
      return tab.roles.includes(user?.role);
   });

   // ১. পেজ লোড হওয়ার সময় URL Hash চেক করা
   useEffect(() => {
      // উইন্ডোর বর্তমান হ্যাশটি নিন এবং সামনের '#' চিহ্নটি সরিয়ে ফেলুন
      const hash = window.location.hash.replace("#", "");

      if (hash) {
         // চেক করুন এই হ্যাশটি ইউজারের visibleTabs এর মধ্যে আছে কি না
         const isValidTab = visibleTabs.some((tab) => tab.identifier === hash);
         if (isValidTab) {
            setActiveTabs(hash);
         }
      }
   }, [visibleTabs]);

   // ২. ট্যাবে ক্লিক করলে স্টেট এবং ইউআরএল দুটোই আপডেট করা
   const handleTabClick = (identifier) => {
      setActiveTabs(identifier);
      // ব্রাউজারের ইউআরএল আপডেট করবে, কিন্তু পেজ রিলোড বা স্ক্রল জাম্প করবে না
      window.history.replaceState(null, null, `#${identifier}`);
   };

   return (
      <div className="md:col-span-8 lg:col-span-9 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl flex flex-col">
         {/* Tabs Header */}
         <div className="flex overflow-x-auto hide-scrollbar border-b border-white/40 dark:border-gray-700/50 p-4 gap-2">
            {visibleTabs.map((jobs) => (
               <button
                  key={jobs.identifier}
                  onClick={() => handleTabClick(jobs.identifier)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 cursor-pointer ${
                     activeTabs === jobs.identifier
                        ? "bg-blue-600/90 text-white shadow-lg shadow-blue-500/30 border border-blue-500/50"
                        : "bg-white/30 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/40 border border-transparent hover:border-white/40 dark:hover:border-gray-600/50"
                  }`}
               >
                  {jobs.labels}
               </button>
            ))}
         </div>

         {/* Tab Content Area */}
         <div className="p-6 sm:p-8 flex-grow">
            {activeTabs === "personals" && <PersonalsInfo user={user} />}
            {activeTabs === "security" && <SecuritySettings />}
            {activeTabs === "orders" && <Orders />}
            {activeTabs === "reviews" && <Reviews user={user} />}
            {activeTabs === "posts" && <Posts posts={posts} />}
            {activeTabs === "settings" && <Settings />}
         </div>
      </div>
   );
}
