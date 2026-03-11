"use client";

import formatsDate from "@/utils/formats-date";
import { useEffect, useState } from "react";

export default function MilestonesTabs({ orders }) {
   // --- ডামি ডেটা (যদি orders প্রপস না থাকে তবে এটি ব্যবহার করবে) ---
   //  const dummyOrders = [
   //     {
   //        _id: "ORD-798234",
   //        service: { heading: "Full-Stack Web Development" },
   //        status: "In Progress",
   //        estimatedDelivery: "Mar 15, 2026",
   //        milestones: [
   //           {
   //              id: 1,
   //              title: "Requirement Gathering",
   //              desc: "Project scope and features defined.",
   //              status: "Completed",
   //              date: "Feb 10"
   //           },
   //           {
   //              id: 2,
   //              title: "UI/UX Design",
   //              desc: "Figma wireframing and prototyping.",
   //              status: "Completed",
   //              date: "Feb 18"
   //           },
   //           {
   //              id: 3,
   //              title: "Frontend Development",
   //              desc: "Converting designs to Next.js components.",
   //              status: "Active",
   //              date: "Present"
   //           },
   //           {
   //              id: 4,
   //              title: "Backend & Database",
   //              desc: "Setting up API and database schema.",
   //              status: "Pending",
   //              date: "Upcoming"
   //           },
   //           {
   //              id: 5,
   //              title: "Testing & Deployment",
   //              desc: "Final bug fixing and going live.",
   //              status: "Pending",
   //              date: "Upcoming"
   //           }
   //        ]
   //     },
   //     {
   //        _id: "ORD-992102",
   //        service: { heading: "SEO Optimization & Auditing" },
   //        status: "Pending", // সদ্য অর্ডার করা হয়েছে, কাজ শুরু হয়নি
   //        estimatedDelivery: "Mar 05, 2026",
   //        milestones: [
   //           {
   //              id: 1,
   //              title: "Initial Website Audit",
   //              desc: "Checking site health and errors.",
   //              status: "Active",
   //              date: "Present"
   //           },
   //           {
   //              id: 2,
   //              title: "Keyword Research",
   //              desc: "Finding high-volume keywords.",
   //              status: "Pending",
   //              date: "Upcoming"
   //           },
   //           {
   //              id: 3,
   //              title: "On-Page SEO",
   //              desc: "Optimizing meta tags and content.",
   //              status: "Pending",
   //              date: "Upcoming"
   //           },
   //           {
   //              id: 4,
   //              title: "Final Report",
   //              desc: "Detailed performance report delivery.",
   //              status: "Pending",
   //              date: "Upcoming"
   //           }
   //        ]
   //     },
   //     {
   //        _id: "ORD-112233",
   //        service: { heading: "Brand Identity Design" },
   //        status: "Completed", // কমপ্লিট প্রজেক্টগুলো ড্রপডাউনে দেখাব না
   //        estimatedDelivery: "Feb 20, 2026",
   //        milestones: []
   //     }
   //  ];

   // রিয়েল ডেটা বা ডামি ডেটা ব্যবহার
   const activeOrdersList = orders;
   //  const activeOrdersList = dummyOrders;

   // 🔴 শুধুমাত্র "In Progress" এবং "Pending" অর্ডারগুলো ফিল্টার করা
   const runningOrders = activeOrdersList.filter(
      (o) => o.status === "In Progress" || o.status === "Pending"
   );

   const [selectedOrderId, setSelectedOrderId] = useState("");

   // পেজ লোড হলে প্রথম রানিং প্রজেক্ট সিলেক্ট করা
   useEffect(() => {
      if (runningOrders.length > 0 && !selectedOrderId) {
         setSelectedOrderId(runningOrders[0]._id);
      }
   }, [runningOrders, selectedOrderId]);

   // সিলেক্ট করা অর্ডারের বিস্তারিত বের করা
   const activeProject = runningOrders.find((o) => o._id === selectedOrderId);

   // প্রোগ্রেস পারসেন্টেজ হিসাব করা
   const calculateProgress = (milestones) => {
      if (!milestones || milestones.length === 0) return 0;
      const completed = milestones.filter(
         (m) => m.status === "Completed"
      ).length;
      return Math.round((completed / milestones.length) * 100);
   };

   // স্ট্যাটাস অনুযায়ী আইকন ও স্টাইল
   const getMilestoneStyle = (status) => {
      if (status === "Completed")
         return {
            color: "text-green-500 dark:text-green-400",
            bg: "bg-green-500",
            border: "border-green-500 dark:border-green-400",
            icon: "✓"
         };
      if (status === "In Progress")
         return {
            color: "text-blue-500 dark:text-blue-400",
            bg: "bg-blue-500 animate-pulse",
            border: "border-blue-500 dark:border-blue-400 border-2",
            icon: "⚡"
         };
      return {
         color: "text-gray-400 dark:text-gray-600",
         bg: "bg-gray-300 dark:bg-gray-700",
         border: "border-gray-300 dark:border-gray-700",
         icon: "🔒"
      }; // Pending
   };

   // যদি কোনো রানিং প্রজেক্ট না থাকে
   if (runningOrders.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in duration-300">
            <span className="text-5xl mb-4 opacity-80">🚀</span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
               Nothing in progress at the moment.
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm">
               Nothing in progress? Time to change that! Explore offerings for
               new services.
            </p>
         </div>
      );
   }

   return (
      <div className="animate-in fade-in duration-300 max-w-4xl space-y-8">
         {/* --- Header --- */}
         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
               <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {/* Project Roadmap */} Progress in Real-Time
               </h3>
               <p className="text-sm text-gray-600 dark:text-gray-400">
                  The real-time progress and upcoming milestones of your ongoing
                  projects.
               </p>
            </div>

            {/* --- Project Selector Dropdown --- */}
            {runningOrders.length > 1 && (
               <div className="w-full sm:w-64">
                  <label className="sr-only">Select Project</label>
                  <select
                     value={selectedOrderId}
                     onChange={(e) => setSelectedOrderId(e.target.value)}
                     className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 font-medium cursor-pointer shadow-sm text-sm"
                  >
                     {runningOrders.map((order) => (
                        <option key={order.orderRef} value={order._id}>
                           {order.service.heading}
                        </option>
                     ))}
                  </select>
               </div>
            )}
         </div>

         {/* --- Project Overview Card --- */}
         {activeProject && (
            <>
               <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md p-5 sm:p-6 shadow-sm">
                  <div className="flex flex-col md:flex-row justify-between gap-6 mb-6 pb-6 border-b border-gray-200/50 dark:border-gray-700/50">
                     <div>
                        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border bg-blue-50/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50 mb-2 inline-block">
                           {activeProject.status}
                        </span>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                           {activeProject.service.heading}
                        </h4>
                        <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                           {activeProject._id}
                        </p>
                     </div>
                     <div className="md:text-right bg-white/50 dark:bg-black/40 p-4 rounded-md border border-white/50 dark:border-gray-600/50">
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mb-1">
                           Estimated Delivery
                        </p>
                        <p className="text-lg font-bold text-gray-800 dark:text-gray-200">
                           {formatsDate(
                              activeProject.estimatedDelivery ||
                                 activeProject.dueDate
                           )}
                        </p>
                     </div>
                  </div>

                  {/* Overall Progress Bar */}
                  <div>
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                           Progress
                        </span>
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                           {calculateProgress(activeProject.milestones)}%
                        </span>
                     </div>
                     <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden shadow-inner">
                        <div
                           className="bg-linear-to-r from-blue-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                           style={{
                              width: `${calculateProgress(activeProject.milestones)}%`
                           }}
                        ></div>
                     </div>
                  </div>
               </div>

               {/* --- Vertical Timeline (Milestones) --- */}
               <div className="relative pl-4 sm:pl-8 mt-10">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-8">
                     {/* Project Milestones */}Progress Points
                  </h4>

                  <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
                     {activeProject.milestones?.map((milestone, idx) => {
                        const style = getMilestoneStyle(milestone.status);

                        return (
                           <div
                              key={milestone.id || idx}
                              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                           >
                              {/* Icon/Dot */}
                              <div
                                 className={`flex items-center justify-center w-10 h-10 rounded-full border-4 bg-white dark:bg-gray-900 ${style.border} text-sm font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${milestone.status === "Active" ? "ring-4 ring-blue-500/20" : ""}`}
                              >
                                 <span className={style.color}>
                                    {style.icon}
                                 </span>
                              </div>

                              {/* Content Card */}
                              <div
                                 className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-md border shadow-sm transition-all hover:-translate-y-1 hover:shadow-md
                                 ${
                                    milestone.status === "Active"
                                       ? "bg-white/60 dark:bg-gray-800/60 border-blue-300 dark:border-blue-700/50 backdrop-blur-sm"
                                       : "bg-white/30 dark:bg-black/20 border-white/50 dark:border-gray-700/50 backdrop-blur-sm opacity-90"
                                 }
                              `}
                              >
                                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                    <h5
                                       className={`font-bold ${milestone.status === "Active" ? "text-blue-700 dark:text-blue-400" : "text-gray-900 dark:text-white"}`}
                                    >
                                       {milestone.title}
                                    </h5>
                                    <span className="text-xs font-mono font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/50 px-2 py-0.5 rounded-sm inline-block self-start">
                                       {milestone.date}
                                    </span>
                                 </div>
                                 <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {milestone.desc}
                                 </p>
                              </div>
                           </div>
                        );
                     })}
                  </div>
               </div>
            </>
         )}
      </div>
   );
}
