"use client";

import {
   addMilestone,
   deleteMilestone,
   updateMilestone
} from "@/app/actions/administrator/allocate-orders-acts"; // 🔴 updateMilestone ইমপোর্ট করুন
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function MilestonesTabs({ order }) {
   const [isAdding, setIsAdding] = useState(false);
   const [editingId, setEditingId] = useState(null); // 🔴 কোন মাইলস্টোনটি এডিট হচ্ছে তা ট্র্যাক করার জন্য
   const [isPending, startTransition] = useTransition();
   const router = useRouter();

   const inputClasses =
      "w-full px-3 py-2 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white text-sm";

   // 🔴 অ্যাড হ্যান্ডলার
   //  const handleAdd = async (formData) => {
   //     startTransition(async () => {
   //        const res = await addMilestone(order._id, formData);
   //        if (res.success) {
   //           setIsAdding(false);
   //        } else {
   //           alert("❌ " + res.error);
   //        }
   //     });
   //  };

   //  // 🔴 আপডেট/এডিট হ্যান্ডলার
   //  const handleUpdate = async (formData, milestoneId) => {
   //     startTransition(async () => {
   //        const res = await updateMilestone(order._id, milestoneId, formData);
   //        if (res.success) {
   //           setEditingId(null); // আপডেট হলে এডিট মোড বন্ধ করে দিবে
   //        } else {
   //           alert("❌ " + res.error);
   //        }
   //     });
   //  };

   //  // 🔴 ডিলিট হ্যান্ডলার
   //  const handleDelete = (milestoneId) => {
   //     if (!confirm("Are you sure you want to delete this milestone?")) return;

   //     startTransition(async () => {
   //        const res = await deleteMilestone(order._id, milestoneId);
   //        if (!res.success) {
   //           alert("❌ " + res.error);
   //        }
   //     });
   //  };

   // 🔴 অ্যাড হ্যান্ডলার
   const handleAdd = async (formData) => {
      startTransition(async () => {
         const res = await addMilestone(order._id, formData);
         if (res.success) {
            setIsAdding(false);
            router.refresh(); // 🔴 Server থেকে নতুন ডাটা এনে UI আপডেট করবে
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   // 🔴 আপডেট/এডিট হ্যান্ডলার
   const handleUpdate = async (formData, milestoneId) => {
      startTransition(async () => {
         const res = await updateMilestone(order._id, milestoneId, formData);
         if (res.success) {
            setEditingId(null);
            router.refresh(); // 🔴 Server থেকে নতুন ডাটা এনে UI আপডেট করবে
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   // 🔴 ডিলিট হ্যান্ডলার
   const handleDelete = (milestoneId) => {
      if (!confirm("Are you sure you want to delete this milestone?")) return;

      startTransition(async () => {
         const res = await deleteMilestone(order._id, milestoneId);
         if (res.success) {
            router.refresh(); // 🔴 Server থেকে নতুন ডাটা এনে UI আপডেট করবে
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   return (
      <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 sm:p-6 shadow-sm">
         <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3 mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
               Milestones
               <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-0.5 rounded-full">
                  {order.milestones?.length || 0}
               </span>
            </h3>
            <button
               onClick={() => {
                  setIsAdding(!isAdding);
                  setEditingId(null); // অ্যাড করার সময় এডিট মোড বন্ধ রাখা
               }}
               disabled={isPending}
               className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors disabled:opacity-50"
            >
               {isAdding ? "Cancel" : "+ Add Milestone"}
            </button>
         </div>

         <div className="space-y-4">
            {/* 🔴 Add Milestone Form */}
            {isAdding && (
               <form
                  action={handleAdd}
                  className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg border border-blue-100 dark:border-blue-800/30 animate-in fade-in slide-in-from-top-2"
               >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                     <div className="sm:col-span-2">
                        <input
                           type="text"
                           name="title"
                           placeholder="Milestone Title (e.g., Frontend Setup)"
                           required
                           className={inputClasses}
                        />
                     </div>
                     <div>
                        <input
                           type="text"
                           name="date"
                           placeholder="Date (e.g., Oct 25 or Present)"
                           required
                           className={inputClasses}
                        />
                     </div>
                     <div>
                        <select name="status" className={inputClasses}>
                           <option value="Pending">Pending</option>
                           <option value="In Progress">In Progress</option>
                           <option value="Completed">Completed</option>
                        </select>
                     </div>
                  </div>
                  <button
                     type="submit"
                     disabled={isPending}
                     className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-semibold transition-colors disabled:opacity-70"
                  >
                     {isPending ? "Saving..." : "Save Milestone"}
                  </button>
               </form>
            )}

            {/* 🔴 Milestones List */}
            {order.milestones?.length > 0 ? (
               <div className="space-y-3">
                  {order.milestones.map((m) => (
                     <div key={m.id}>
                        {/* 🔴 Edit Form View (যদি এই আইটেমটি এডিট মোডে থাকে) */}
                        {editingId === m.id ? (
                           <form
                              action={(formData) =>
                                 handleUpdate(formData, m.id)
                              }
                              className="bg-gray-50 dark:bg-gray-800/80 p-4 rounded-lg border border-gray-200 dark:border-gray-700 animate-in fade-in"
                           >
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                                 <div className="sm:col-span-2">
                                    <input
                                       type="text"
                                       name="title"
                                       defaultValue={m.title}
                                       required
                                       className={inputClasses}
                                    />
                                 </div>
                                 <div>
                                    <input
                                       type="text"
                                       name="date"
                                       defaultValue={m.date}
                                       required
                                       className={inputClasses}
                                    />
                                 </div>
                                 <div>
                                    {/* স্ট্যাটাস অপশনগুলো আপডেট করা হয়েছে */}
                                    <select
                                       name="status"
                                       defaultValue={m.status}
                                       className={inputClasses}
                                    >
                                       <option value="Pending">Pending</option>
                                       <option value="In Progress">
                                          In Progress
                                       </option>
                                       <option value="Completed">
                                          Completed
                                       </option>
                                    </select>
                                 </div>
                              </div>
                              <div className="flex gap-2">
                                 <button
                                    type="submit"
                                    disabled={isPending}
                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-md text-sm font-semibold transition-colors disabled:opacity-70"
                                 >
                                    {isPending ? "Updating..." : "Update"}
                                 </button>
                                 <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md text-sm font-semibold transition-colors"
                                 >
                                    Cancel
                                 </button>
                              </div>
                           </form>
                        ) : (
                           /* 🔴 Read-only View (সাধারণ অবস্থায়) */
                           <div
                              className={`flex items-center justify-between p-3 bg-white/60 dark:bg-gray-800/60 rounded-lg border transition-colors ${
                                 m.status === "Completed"
                                    ? "border-green-200 dark:border-green-900/50"
                                    : "border-gray-100 dark:border-gray-700"
                              }`}
                           >
                              <div className="flex items-center gap-3">
                                 <span
                                    className={`w-3 h-3 rounded-full shrink-0 shadow-sm ${
                                       m.status === "Completed"
                                          ? "bg-green-500"
                                          : m.status === "In Progress" ||
                                              m.status === "Active"
                                            ? "bg-blue-500 animate-pulse"
                                            : "bg-amber-400"
                                    }`}
                                 ></span>
                                 <div>
                                    <p
                                       className={`font-semibold text-sm ${m.status === "Completed" ? "text-gray-500 dark:text-gray-400 line-through" : "text-gray-800 dark:text-gray-200"}`}
                                    >
                                       {m.title}
                                    </p>
                                    <div className="flex items-center gap-2 mt-0.5">
                                       <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                                          📅 {m.date}
                                       </span>
                                       <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500">
                                          • {m.status}
                                       </span>
                                    </div>
                                 </div>
                              </div>

                              {/* 🔴 Action Buttons (Edit & Delete) */}
                              <div className="flex items-center gap-1">
                                 {/* Edit Button */}
                                 <button
                                    onClick={() => {
                                       setEditingId(m.id);
                                       setIsAdding(false); // এডিট করার সময় অ্যাড ফর্ম বন্ধ করে দিবে
                                    }}
                                    disabled={isPending}
                                    title="Edit Milestone"
                                    className="text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors disabled:opacity-50 p-2 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                 >
                                    <svg
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                       strokeWidth={2}
                                       stroke="currentColor"
                                       className="w-4 h-4"
                                    >
                                       <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                                       />
                                    </svg>
                                 </button>

                                 {/* Delete Button */}
                                 <button
                                    onClick={() => handleDelete(m.id)}
                                    disabled={isPending}
                                    title="Delete Milestone"
                                    className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors disabled:opacity-50 p-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
                                 >
                                    <svg
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                       strokeWidth={2}
                                       stroke="currentColor"
                                       className="w-4 h-4"
                                    >
                                       <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                       />
                                    </svg>
                                 </button>
                              </div>
                           </div>
                        )}
                     </div>
                  ))}
               </div>
            ) : (
               !isAdding && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm border border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                     No milestones added yet. Click &quot;+ Add Milestone&quot;
                     to create one.
                  </div>
               )
            )}
         </div>
      </div>
   );
}
