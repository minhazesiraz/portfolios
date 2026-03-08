"use client";

import { useEffect, useRef, useState } from "react";
import BillingTabs from "./billing-tabs";
import FilesHub from "./files&assets-tabs";
import Milestones from "./milestones-tabs";
import Orders from "./orders-tabs";
import PersonalsInfo from "./personals-info";
import Posts from "./posts";
import Reviews from "./Reviews";
import SecuritySettings from "./security-settings";
import Settings from "./settings";
import Tickets from "./tickets";

export default function RightTabs({ user, posts, orders }) {
   const [activeTabs, setActiveTabs] = useState("personals");

   const tabsContainerRef = useRef(null);
   const [showLeftArrow, setShowLeftArrow] = useState(false);
   const [showRightArrow, setShowRightArrow] = useState(true);

   const hasPendingReview = orders?.some(
      (order) => order.status === "Completed" && !order.hasReviewed
   );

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

   // স্ক্রল পজিশন চেক করে অ্যারো বাটনগুলো হাইড/শো করার ফাংশন
   const handleScroll = () => {
      if (tabsContainerRef.current) {
         const { scrollLeft, scrollWidth, clientWidth } =
            tabsContainerRef.current;
         setShowLeftArrow(scrollLeft > 2); // যদি একটুও ডানদিকে স্ক্রল হয়, লেফট অ্যারো দেখাবে
         setShowRightArrow(
            Math.ceil(scrollLeft + clientWidth) < scrollWidth - 2
         ); // একদম শেষে পৌঁছালে রাইট অ্যারো লুকাবে
      }
   };

   useEffect(() => {
      handleScroll(); // প্রথমবার লোড হওয়ার সময় চেক করবে
      window.addEventListener("resize", handleScroll); // স্ক্রিন ছোট-বড় হলে চেক করবে
      return () => window.removeEventListener("resize", handleScroll);
   }, [visibleTabs]);

   // অ্যারো বাটনে ক্লিক করলে স্ক্রল করার ফাংশন
   const scrollTabs = (direction) => {
      if (tabsContainerRef.current) {
         const scrollAmount = 200; // কতোটুকু স্ক্রল হবে (পিক্সেল)
         tabsContainerRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth"
         });
      }
   };

   // ট্যাবে ক্লিক করলে সেটিংস আপডেট করা এবং ট্যাবটিকে স্ক্রিনের মাঝখানে নিয়ে আসা
   const handleTabSelect = (identifier, e) => {
      handleTabClick(identifier); // আপনার আগের লজিক
      e.currentTarget.scrollIntoView({
         behavior: "smooth",
         block: "nearest",
         inline: "center" // ক্লিক করা ট্যাবকে মাঝখানে নিয়ে আসবে
      });
   };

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
         {/* --- ✅ FIX: Premium Horizontal Scroll Tabs with Arrows --- */}
         <div className="relative border-b border-white/40 dark:border-gray-700/50">
            {/* গ্লোবাল স্ক্রলবার হাইড করার স্টাইল */}
            <style
               dangerouslySetInnerHTML={{
                  __html: `
            .hide-scroll::-webkit-scrollbar { display: none; }
            .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
         `
               }}
            />

            {/* ⬅️ Left Arrow Button */}
            {showLeftArrow && (
               <div className="absolute left-0 top-0 bottom-0 flex items-center justify-center bg-linear-to-r from-white dark:from-gray-900 via-white/80 dark:via-gray-900/80 to-transparent w-16 z-10 pl-2 border-s border-blue-600 dark:border-blue-400">
                  <button
                     onClick={() => scrollTabs("left")}
                     className="flex justify-center items-center w-8 h-8 rounded-full bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shadow-sm hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all focus:outline-none cursor-pointer"
                     aria-label="Scroll left"
                  >
                     <svg
                        className="w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M15 19l-7-7 7-7"
                        />
                     </svg>
                  </button>
               </div>
            )}

            {/* Tabs Container */}
            {/* <div
               ref={tabsContainerRef}
               onScroll={handleScroll}
               className="flex gap-2 sm:gap-3 px-4 sm:px-6 py-4 overflow-x-auto hide-scroll snap-x snap-mandatory scroll-smooth"
            >
               {visibleTabs.map((jobs) => (
                  <button
                     key={jobs.identifier}
                     onClick={(e) => handleTabSelect(jobs.identifier, e)}
                     suppressHydrationWarning // 🔴 FIX: এই লাইনটি যুক্ত করা হয়েছে
                     className={`
                  snap-center flex items-center justify-center whitespace-nowrap px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-300 cursor-pointer shrink-0 
                  ${
                     activeTabs === jobs.identifier
                        ? "bg-blue-50 dark:bg-blue-900/30 border border-blue-600 dark:border-blue-400 text-blue-700 dark:text-blue-300 shadow-sm"
                        : "bg-white/50 dark:bg-black/20 border border-white/60 dark:border-gray-600/50 text-gray-600 dark:text-gray-300 hover:bg-white/90 dark:hover:bg-black/40 hover:border-blue-300 dark:hover:border-blue-500/60"
                  }
               `}
                  >
                     {jobs.labels}
                  </button>
               ))}
            </div> */}

            {/* Tabs Container (📱 Mobile: Grid | 💻 Desktop: Horizontal Scroll) */}
            {/* Tabs Container (📱 Mobile: 4-3-2 Grid | 💻 Desktop: Horizontal Scroll) */}
            <div
               ref={tabsContainerRef}
               onScroll={handleScroll}
               className={`
      /* 📱 মোবাইলের জন্য: ১২-কলামের গ্রিড লেআউট */
      grid grid-cols-12 gap-2 px-3 py-4 w-full
      
      /* 💻 ডেস্কটপের জন্য: আগের মতোই ফ্লেক্স এবং হরাইজন্টাল স্ক্রল */
      md:flex md:flex-nowrap md:gap-3 md:px-6 md:overflow-x-auto hide-scroll md:snap-x md:snap-mandatory md:scroll-smooth md:touch-pan-x
   `}
            >
               {visibleTabs.map((jobs, index) => {
                  // 🔴 4-3-2 Layout Logic (Based on Index)
                  let mobileGridClass = "";
                  if (index < 4) {
                     mobileGridClass = "col-span-3"; // ১ম ৪টি বাটন (৪ লাইনে বসবে)
                  } else if (index >= 4 && index < 7) {
                     mobileGridClass = "col-span-4"; // পরের ৩টি বাটন (৩ লাইনে বসবে)
                  } else {
                     mobileGridClass = "col-span-6"; // শেষের বাটনগুলো (২ লাইনে বসবে)
                  }

                  return (
                     <button
                        key={jobs.identifier}
                        onClick={(e) => handleTabSelect(jobs.identifier, e)} // ডেস্কটপের স্ক্রল লজিক
                        suppressHydrationWarning
                        className={`
               /* 📱 ডাইনামিক গ্রিড ক্লাসটি এখানে বসানো হলো */
               ${mobileGridClass} 
               
               flex items-center justify-center text-center rounded-md transition-all duration-300 cursor-pointer
               
               /* 📱 মোবাইলের স্টাইল: ফিক্সড হাইট, ছোট টেক্সট, টেক্সট র‍্যাপিং */
               h-11 sm:h-12 px-1 text-[10px] sm:text-[11px] font-bold leading-tight whitespace-normal active:scale-95
               
               /* 💻 ডেস্কটপের স্টাইল: অটো উইডথ, এক লাইনে টেক্সট */
               md:w-auto md:col-span-full md:h-auto md:px-5 md:py-2.5 md:text-sm md:whitespace-nowrap md:shrink-0 md:snap-center
               
               ${
                  activeTabs === jobs.identifier
                     ? "bg-blue-50 dark:bg-blue-900/30 border-2 md:border border-blue-600 dark:border-blue-400 text-blue-700 dark:text-blue-300 shadow-sm"
                     : "bg-white/50 dark:bg-black/20 border border-white/60 dark:border-gray-600/50 text-gray-600 dark:text-gray-300 hover:bg-white/90 dark:hover:bg-black/40 hover:border-blue-300 dark:hover:border-blue-500/60"
               }
            `}
                     >
                        {jobs.labels}
                     </button>
                  );
               })}
            </div>

            {/* ➡️ Right Arrow Button */}
            {showRightArrow && (
               <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center bg-linear-to-l from-white dark:from-gray-900 via-white/80 dark:via-gray-900/80 to-transparent w-16 z-10 pr-2 border-r border-blue-600 dark:border-blue-400">
                  <button
                     onClick={() => scrollTabs("right")}
                     suppressHydrationWarning // 🔴 FIX: এই লাইনটি যুক্ত করা হয়েছে
                     className="flex justify-center items-center w-8 h-8 rounded-full bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shadow-sm hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all focus:outline-none cursor-pointer"
                     aria-label="Scroll right"
                  >
                     <svg
                        className="w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M9 5l7 7-7 7"
                        />
                     </svg>
                  </button>
               </div>
            )}
         </div>

         {/* Tab Content Area */}
         <div className="p-4 sm:p-6 lg:p-8 grow">
            {activeTabs === "personals" && <PersonalsInfo user={user} />}
            {activeTabs === "security" && <SecuritySettings />}
            {activeTabs === "orders" && <Orders orders={orders} />}
            {activeTabs === "invoices-billing" && (
               <BillingTabs user={user} orders={orders} />
            )}
            {activeTabs === "reviews" && (
               <Reviews user={user} orders={orders} />
            )}
            {activeTabs === "posts" && <Posts posts={posts} />}
            {activeTabs === "milestones" && <Milestones orders={orders} />}
            {activeTabs === "files" && <FilesHub user={user} orders={orders} />}
            {activeTabs === "security-settings" && <Settings user={user} />}
            {activeTabs === "tickets" && (
               <Tickets user={user} orders={orders} />
            )}
         </div>
      </div>
   );
}
