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
import Invoices from "./invoices";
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

   //  const allTabs = [
   //     { identifier: "personals", labels: "Personals Info" },
   //     // { identifier: "security", labels: "Security" },
   //     { identifier: "orders", labels: "Orders" },
   //     { identifier: "invoices", labels: "Invoices" },

   //     // 🔴 কন্ডিশনাল: যদি রিভিউ বাকি থাকে, তবেই Reviews ট্যাবটি শো করবে
   //     ...(hasPendingReview
   //        ? [{ identifier: "reviews", labels: "Reviews" }]
   //        : []),

   //     { identifier: "posts", labels: "Posts", roles: ["admin", "editor"] },
   //     { identifier: "security-settings", labels: "Security Settings" }, // 👈 এখানে identifier হলো 'settings'
   //     { identifier: "tickets", labels: "Support Tickets" }
   //  ];
   const allTabs = [
      // ১. মূল ড্যাশবোর্ড / ক্লায়েন্টের সবচেয়ে প্রয়োজনীয় জিনিস
      // { identifier: "roadmap", labels: "Project Roadmap" }, // যদি আপনি Roadmap কম্পোনেন্টটি যুক্ত করে থাকেন
      { identifier: "orders", labels: "Orders" },
      // Invoices & Billing
      { identifier: "invoices", labels: "Billing" },
      { identifier: "tickets", labels: "Tickets" },

      // ২. কন্ডিশনাল অ্যাকশন
      // 🔴 যদি রিভিউ বাকি থাকে, তবেই Reviews ট্যাবটি শো করবে
      ...(hasPendingReview
         ? [{ identifier: "reviews", labels: "Write a Reviews" }]
         : []),

      // ৩. অ্যাডমিন টুলস
      { identifier: "posts", labels: "Posts", roles: ["admin", "editor"] },

      // ৪. ইউজার সেটিংস (সবচেয়ে কম ব্যবহৃত, তাই শেষে রাখা ভালো)
      { identifier: "personals", labels: "About You" },
      { identifier: "security-settings", labels: "Security Settings" }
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
         {/* --- 🔴 FIX: Tabs Header - Fully Responsive and Scrollbar Hidden --- */}
         <div className="border-b border-white/40 dark:border-gray-700/50">
            {/* overflow-x-auto: স্ক্রল করার সুযোগ দেয়।
               scrollbar-width: none (Firefox), ::-webkit-scrollbar { display: none; } (Chrome/Safari) - স্ক্রলবার গায়েব করে।
            */}
            <div
               className="flex overflow-x-auto px-6 lg:px-8 py-2 gap-2 scroll-smooth"
               style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
               {/* Webkit ব্রাউজারের (Chrome/Safari/Edge) জন্য ইনলাইন স্টাইল (বা আপনার global.css এ .hide-scrollbar ক্লাসটি অ্যাড করতে পারেন) */}
               <style
                  dangerouslySetInnerHTML={{
                     __html: `
                  div::-webkit-scrollbar { display: none; }
               `
                  }}
               />

               {visibleTabs.map((jobs) => (
                  <button
                     key={jobs.identifier}
                     onClick={() => handleTabClick(jobs.identifier)}
                     className={`whitespace-nowrap px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 cursor-pointer flex-shrink-0 ${
                        activeTabs === jobs.identifier
                           ? "border border-blue-600/90 dark:border-blue-400/90 text-blue-600/90 dark:text-blue-400/90"
                           : "bg-white/30 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/40 border border-white/40 dark:border-gray-600/50 hover:border-blue-600/90 dark:hover:border-blue-400/90"
                     }`}
                  >
                     {jobs.labels}
                  </button>
               ))}
            </div>
         </div>

         {/* Tab Content Area */}
         <div className="p-4 sm:p-6 lg:p-8 grow">
            {/* ... আপনার বর্তমান কন্ডিশনাল কম্পোনেন্টগুলো (Orders, Invoices ইত্যাদি) ... */}
            {activeTabs === "personals" && <PersonalsInfo user={user} />}
            {activeTabs === "security" && <SecuritySettings />}
            {activeTabs === "orders" && <Orders orders={orders} />}
            {activeTabs === "invoices" && <Invoices />}
            {activeTabs === "reviews" && (
               <Reviews user={user} orders={orders} />
            )}
            {activeTabs === "posts" && <Posts posts={posts} />}
            {activeTabs === "security-settings" && <Settings />}
            {activeTabs === "tickets" && (
               <Tickets user={user} orders={orders} />
            )}
         </div>
      </div>
   );
}
