"use client";

import { updateOrderOverview } from "@/app/actions/administrator/allocate-orders-acts";
import { useTransition } from "react";

export default function OverviewsTabs({ order }) {
   const [isPending, startTransition] = useTransition();

   const inputClasses =
      "w-full px-4 py-2 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white text-sm transition-all";
   const labelClasses =
      "block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5";

   // 🔴 অটোমেটিক প্রগ্রেস ক্যালকুলেশন লজিক
   const totalMilestones = order.milestones?.length || 0;
   const completedMilestones =
      order.milestones?.filter((m) => m.status === "Completed").length || 0;

   // যদি কোনো মাইলস্টোন না থাকে, তবে প্রগ্রেস ০%, নাহলে ক্যালকুলেট করবে
   const calculatedProgress =
      totalMilestones === 0
         ? 0
         : Math.round((completedMilestones / totalMilestones) * 100);

   // 🔴 ফর্ম সাবমিট হ্যান্ডলার
   const handleSubmit = async (formData) => {
      startTransition(async () => {
         const res = await updateOrderOverview(order._id, formData);
         if (res.success) {
            alert("✅ " + res.message);
         } else {
            alert("❌ Error: " + res.error);
         }
      });
   };

   return (
      <form
         action={handleSubmit}
         className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 sm:p-6 shadow-sm space-y-5 relative"
      >
         <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3 mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
               Project Details
            </h3>
            {/* 🔴 Save Changes Button */}
            <button
               type="submit"
               disabled={isPending}
               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors shadow-sm active:scale-95 disabled:opacity-70 flex items-center gap-2"
            >
               {isPending ? "Saving..." : "Save Changes"}
            </button>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
               <label className={labelClasses}>Service Heading</label>
               <input
                  type="text"
                  name="heading"
                  defaultValue={order.service.heading}
                  className={inputClasses}
                  required
               />
            </div>
            <div className="sm:col-span-2">
               <label className={labelClasses}>Short Description</label>
               <textarea
                  name="shortDesc"
                  rows="3"
                  defaultValue={order.service.shortDesc}
                  className={`${inputClasses} resize-none`}
                  required
               ></textarea>
            </div>

            {/* 🔴 Dynamic Progress Bar (Read-only UI) */}
            <div className="sm:col-span-2 bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg border border-blue-100 dark:border-blue-800/30">
               <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold text-blue-800 dark:text-blue-300">
                     Project Progress ({completedMilestones}/{totalMilestones}{" "}
                     Milestones)
                  </label>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                     {calculatedProgress}%
                  </span>
               </div>
               {/* Custom Styled Progress Bar (Replacing Range Input) */}
               <div className="w-full bg-blue-200/50 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                  <div
                     className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
                     style={{ width: `${calculatedProgress}%` }}
                  ></div>
               </div>
               <p className="text-xs text-blue-600/80 dark:text-blue-400/80 mt-2">
                  Progress is automatically calculated based on completed
                  milestones.
               </p>
            </div>

            <div>
               <label className={labelClasses}>Status</label>
               <select
                  name="status"
                  defaultValue={order.status}
                  className={inputClasses}
               >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
               </select>
            </div>

            <div>
               <label className={labelClasses}>Live/Figma Link</label>
               <input
                  type="url"
                  name="liveLink"
                  defaultValue={order.service.liveLink}
                  placeholder="https://"
                  className={inputClasses}
               />
            </div>
         </div>
      </form>
   );
}
