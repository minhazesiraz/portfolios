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
//    const visibleTabs = allTabs.filter((jobs) => {
//       // যদি ট্যাবে কোনো specific role ডিফাইন করা না থাকে, তবে সবাই দেখতে পাবে
//       if (!jobs.roles) return true;
//       // যদি role ডিফাইন করা থাকে, তবে ইউজারের রোলটি সেই অ্যারের মধ্যে থাকতে হবে
//       return jobs.roles.includes(user?.role);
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
import FilesHub from "./files&assets";
import Invoices from "./invoices";
import Milestones from "./milestones";
import Orders from "./orders";
import PersonalsInfo from "./personals-info";
import Posts from "./posts";
import Reviews from "./Reviews";
import SecuritySettings from "./security-settings";
import Settings from "./settings";
import Tickets from "./tickets";

export default function RightTabs({ user, posts, orders }) {
   const [activeTabs, setActiveTabs] = useState("personals");

   const hasPendingReview = orders?.some(
      (order) => order.status === "Completed" && !order.hasReviewed
   );

   //   const allTabs = [
   //     // ১. মূল ড্যাশবোর্ড / ক্লায়েন্টের সবচেয়ে প্রয়োজনীয় জিনিস
   //     // { identifier: "roadmap", labels: "Project Roadmap" }, // যদি আপনি Roadmap কম্পোনেন্টটি যুক্ত করে থাকেন
   //     { identifier: "orders", labels: "Orders" },
   //     // Invoices & Billing
   //     { identifier: "invoices-billing", labels: "Billing" },
   //     { identifier: "tickets", labels: "Tickets" },

   //     // ২. কন্ডিশনাল অ্যাকশন
   //     // 🔴 যদি রিভিউ বাকি থাকে, তবেই Reviews ট্যাবটি শো করবে
   //     ...(hasPendingReview
   //        ? [{ identifier: "reviews", labels: "Write a Reviews" }]
   //        : []),

   //     // ৩. অ্যাডমিন টুলস
   //     { identifier: "posts", labels: "Posts", roles: ["admin", "editor"] },
   //     { identifier: "files", labels: "Files & Assets" },
   //     { identifier: "milestones", labels: "Milestones" },

   //     // ৪. ইউজার সেটিংস (সবচেয়ে কম ব্যবহৃত, তাই শেষে রাখা ভালো)
   //     { identifier: "personals", labels: "About You" },
   //     { identifier: "security-settings", labels: "Security Settings" }
   //  ];

   const allTabs = [
      // ১. Project Core (Highest Priority for Clients)
      // Clients log in primarily to check what they bought and its progress.
      { identifier: "orders", labels: "Orders", roles: ["subscriber"] },
      { identifier: "milestones", labels: "Milestones", roles: ["subscriber"] },
      { identifier: "files", labels: "Files & Assets", roles: ["subscriber"] },

      // ২. Financials
      // Once they see the progress, the next logical step is payments/invoices.
      {
         identifier: "invoices-billing",
         labels: "Billing",
         roles: ["subscriber"]
      },

      // ৩. Support & Communication
      // If they have issues with the files or billing, they need support.
      { identifier: "tickets", labels: "Tickets", roles: ["subscriber"] },

      // ৪. Conditional Actions (Feedback)
      // Reviews should come after they have seen their files and milestones.
      ...(hasPendingReview
         ? [
              {
                 identifier: "reviews",
                 labels: "Write a Reviews",
                 roles: ["subscriber"]
              }
           ]
         : []),

      // ৫. Admin Tools (Internal use only, doesn't affect client flow)
      { identifier: "posts", labels: "Your Posts", roles: ["editor"] },

      // ৬. User Settings (Lowest daily usage)
      // Profile and security are rarely visited, so they belong at the bottom.
      {
         identifier: "personals",
         labels: "About You",
         roles: ["admin", "editor", "subscriber"]
      },
      {
         identifier: "security-settings",
         labels: "Security Settings",
         roles: ["admin", "editor", "subscriber"]
      }
   ];

   const visibleTabs = allTabs.filter((tab) => {
      if (!tab.roles) return true;
      return tab.roles.includes(user?.role);
   });

   // ১. পেজ লোড হওয়ার সময় URL Query Parameter (?tabs=) চেক করা
   useEffect(() => {
      // 🔴 FIX: hash এর পরিবর্তে search ব্যবহার করা হয়েছে
      const params = new URLSearchParams(window.location.search);
      const tabQuery = params.get("tabs"); // URL থেকে 'tabs' এর ভ্যালু বের করে আনবে (যেমন: reviews)

      if (tabQuery) {
         // চেক করুন এই tabQuery টি ইউজারের visibleTabs এর মধ্যে আছে কি না
         const isValidTab = visibleTabs.some(
            (tab) => tab.identifier === tabQuery
         );
         if (isValidTab) {
            setActiveTabs(tabQuery);
         }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []); // 👈 শুধুমাত্র প্রথমবার রেন্ডার হওয়ার সময় চেক করবে

   // ২. ট্যাবে ক্লিক করলে স্টেট এবং ইউআরএল দুটোই আপডেট করা
   const handleTabClick = (identifier) => {
      setActiveTabs(identifier);
      // ব্রাউজারের ইউআরএল আপডেট করবে, কিন্তু পেজ রিলোড বা স্ক্রল জাম্প করবে না
      window.history.replaceState(null, null, `?tabs=${identifier}`);
   };

   return (
      <div className="md:col-span-8 lg:col-span-9 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl flex flex-col">
         {/* --- ✅ FIX: Tabs Header - CSS Grid Layout (Equal Sizes) --- */}
         <div className="border-b border-white/40 dark:border-gray-700/50 p-3 sm:p-5 lg:p-6">
            {/* - grid: গ্রিড লেআউট চালু করবে
         - grid-cols-3: মোবাইলে প্রতি লাইনে ৩টি বাটন
         - lg:grid-cols-5: ডেস্কটপে প্রতি লাইনে ৫টি বাটন
         - w-full: পুরো ডিসপ্লে জুড়ে সমানভাবে ছড়িয়ে পড়বে
      */}
            <div className="grid grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 lg:gap-4 w-full">
               {visibleTabs.map((jobs) => (
                  <button
                     key={jobs.identifier}
                     onClick={() => handleTabClick(jobs.identifier)}
                     className={`
                  flex items-center justify-center text-center w-full
                  /* বাটনের হাইট ফিক্স করে দেওয়া হয়েছে যাতে টেক্সট বড়-ছোট হলেও বাটন সমান থাকে */
                  h-12 sm:h-14 
                  px-1 sm:px-3 rounded-lg transition-all duration-200 
                  /* মোবাইলে টেক্সট ছোট থাকবে এবং ২ লাইনে র‍্যাপ করার পারমিশন দেওয়া হয়েছে */
                  text-[11px] sm:text-sm font-semibold leading-tight whitespace-normal
                  /* ক্লিক করলে সুন্দর একটি বাউন্স ইফেক্ট হবে */
                  active:scale-95
                  ${
                     activeTabs === jobs.identifier
                        ? "bg-blue-50/90 dark:bg-blue-900/40 border-2 border-blue-600 dark:border-blue-400 text-blue-700 dark:text-blue-300 shadow-md"
                        : "bg-white/50 dark:bg-black/20 border border-white/60 dark:border-gray-600/50 text-gray-700 dark:text-gray-300 hover:bg-white/90 dark:hover:bg-black/40 hover:border-blue-300 dark:hover:border-blue-500/60"
                  }
               `}
                  >
                     {jobs.labels}
                  </button>
               ))}
            </div>
         </div>

         {/* Tab Content Area */}
         <div className="p-4 sm:p-6 lg:p-8 grow">
            {activeTabs === "personals" && <PersonalsInfo user={user} />}
            {activeTabs === "security" && <SecuritySettings />}
            {activeTabs === "orders" && <Orders orders={orders} />}
            {activeTabs === "invoices-billing" && <Invoices />}
            {activeTabs === "reviews" && (
               <Reviews user={user} orders={orders} />
            )}
            {activeTabs === "posts" && <Posts posts={posts} />}
            {activeTabs === "milestones" && <Milestones orders={orders} />}
            {activeTabs === "files" && <FilesHub user={user} orders={orders} />}
            {activeTabs === "security-settings" && <Settings />}
            {activeTabs === "tickets" && (
               <Tickets user={user} orders={orders} />
            )}
         </div>
      </div>
   );
}
