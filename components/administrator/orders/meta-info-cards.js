"use client";

import { updateOrderMeta } from "@/app/actions/administrator/allocate-orders-acts"; // 🔴 আপনার প্রজেক্টের সঠিক পাথ দিন
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function MetaInfoCard({ order }) {
   const router = useRouter();
   const [isPendingMeta, startTransitionMeta] = useTransition();

   // কমন স্টাইল ভেরিয়েবল
   const inputClasses =
      "w-full px-3 py-2 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white text-sm";
   const labelClasses =
      "block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5";

   // 🔴 ফর্ম সাবমিট হ্যান্ডলার
   const handleMetaUpdate = (formData) => {
      startTransitionMeta(async () => {
         const res = await updateOrderMeta(order._id, formData);
         if (res.success) {
            router.refresh(); // UI রিয়েল-টাইমে আপডেট করবে
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   // রিভিশন ক্যালকুলেশনের জন্য ফলব্যাক ভ্যালু
   const revisionsUsed = order.revisions?.used || 0;
   const revisionsAllowed = order.revisions?.allowed || 3; // ডিফল্ট ৩টি
   const isLimitReached = revisionsUsed >= revisionsAllowed;

   // প্রগ্রেস বারের পার্সেন্টেজ (১০০% এর বেশি যেন না হয়)
   const revisionProgress = Math.min(
      (revisionsUsed / Math.max(revisionsAllowed, 1)) * 100,
      100
   );

   return (
      <form
         action={handleMetaUpdate}
         className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 shadow-sm space-y-4 relative"
      >
         {/* Title & Save Button */}
         <div className="flex justify-between items-center mb-1">
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
               Project Meta
            </h3>
            <button
               type="submit"
               disabled={isPendingMeta}
               className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-800/50 dark:text-blue-400 font-bold px-3 py-1.5 rounded transition-colors disabled:opacity-50"
            >
               {isPendingMeta ? "Saving..." : "Update"}
            </button>
         </div>

         {/* Priority Level */}
         <div>
            <label className={labelClasses}>Priority Level</label>
            <select
               name="priority"
               defaultValue={order.priority || "Normal"}
               className={inputClasses}
            >
               <option value="Low">Low</option>
               <option value="Normal">Normal</option>
               <option value="High">High</option>
               <option value="Urgent">Urgent</option>
            </select>
         </div>

         {/* Estimated Delivery */}
         <div>
            <label className={labelClasses}>Estimated Delivery</label>
            <input
               type="date"
               name="estimatedDelivery"
               // সেফটি: ডেট null থাকলে ক্র্যাশ করবে না
               defaultValue={
                  order.estimatedDelivery
                     ? order.estimatedDelivery.split("T")[0]
                     : ""
               }
               className={`${inputClasses} dark:[color-scheme:dark]`}
            />
         </div>

         {/* Revisions Settings */}
         <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <label className={labelClasses}>Revisions Settings</label>

            <div className="flex gap-3 mb-3">
               <div className="flex-1">
                  <span className="text-[10px] text-gray-500 block mb-1">
                     Used
                  </span>
                  <input
                     type="number"
                     name="revisionsUsed"
                     min="0"
                     defaultValue={revisionsUsed}
                     className={inputClasses}
                  />
               </div>
               <div className="flex-1">
                  <span className="text-[10px] text-gray-500 block mb-1">
                     Allowed
                  </span>
                  <input
                     type="number"
                     name="revisionsAllowed"
                     min="1"
                     defaultValue={revisionsAllowed}
                     className={inputClasses}
                  />
               </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-1 overflow-hidden">
               <div
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                     isLimitReached ? "bg-red-500" : "bg-amber-500"
                  }`}
                  style={{ width: `${revisionProgress}%` }}
               ></div>
            </div>

            {/* Limit Warning Text */}
            <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-2 text-center font-medium">
               {isLimitReached ? (
                  <span className="text-red-500">
                     ⚠️ Revision limit reached
                  </span>
               ) : (
                  `Revisions remaining: ${revisionsAllowed - revisionsUsed}`
               )}
            </p>
         </div>
      </form>
   );
}
