"use client";

import {
   addTicket,
   deleteTicket,
   updateTicket
} from "@/app/actions/administrator/allocate-orders-acts"; // 🔴 সঠিক পাথ দিন
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function TicketsTabs({ order }) {
   const router = useRouter();
   const [isAdding, setIsAdding] = useState(false);
   const [editingId, setEditingId] = useState(null);
   const [isPending, startTransition] = useTransition();

   const inputClasses =
      "w-full px-3 py-2 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white text-sm";

   // 🔴 ডায়নামিক কালার লজিক (স্ট্যাটাস এবং প্রায়োরিটির ওপর ভিত্তি করে)
   const getTicketStyles = (status, priority) => {
      if (status === "Closed" || status === "Resolved") {
         return "bg-gray-50/50 dark:bg-gray-800/30 border-gray-200 dark:border-gray-700 opacity-70";
      }
      if (priority === "Urgent" || priority === "High") {
         return "bg-red-50/50 dark:bg-red-900/10 border-red-100 dark:border-red-800/30";
      }
      return "bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800/30";
   };

   // 🔴 হ্যান্ডলারগুলো
   const handleAdd = async (formData) => {
      startTransition(async () => {
         const res = await addTicket(order._id, formData);
         if (res.success) {
            setIsAdding(false);
            router.refresh();
         } else alert("❌ " + res.error);
      });
   };

   const handleUpdate = async (formData, ticketId) => {
      startTransition(async () => {
         const res = await updateTicket(order._id, ticketId, formData);
         if (res.success) {
            setEditingId(null);
            router.refresh();
         } else alert("❌ " + res.error);
      });
   };

   const handleDelete = (ticketId) => {
      if (!confirm("Are you sure you want to delete this ticket?")) return;
      startTransition(async () => {
         const res = await deleteTicket(order._id, ticketId);
         if (res.success) router.refresh();
         else alert("❌ " + res.error);
      });
   };

   return (
      <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 sm:p-6 shadow-sm">
         {/* Header */}
         <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3 mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
               Support Tickets
               <span className="bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-400 text-xs px-2 py-0.5 rounded-full font-bold">
                  {order.tickets?.filter(
                     (t) => t.status !== "Closed" && t.status !== "Resolved"
                  ).length || 0}{" "}
                  Open
               </span>
            </h3>
            <button
               onClick={() => {
                  setIsAdding(!isAdding);
                  setEditingId(null);
               }}
               disabled={isPending}
               className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors disabled:opacity-50"
            >
               {isAdding ? "Cancel" : "+ Create Ticket"}
            </button>
         </div>

         <div className="space-y-4">
            {/* 🔴 Add Ticket Form */}
            {isAdding && (
               <form
                  action={handleAdd}
                  className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg border border-blue-100 dark:border-blue-800/30 animate-in fade-in slide-in-from-top-2"
               >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                     <div className="sm:col-span-2">
                        <input
                           type="text"
                           name="subject"
                           placeholder="Ticket Subject (e.g., Change Primary Color)"
                           required
                           className={inputClasses}
                        />
                     </div>
                     <div className="sm:col-span-2">
                        <textarea
                           name="description"
                           rows="2"
                           placeholder="Brief description of the issue..."
                           className={`${inputClasses} resize-none`}
                        ></textarea>
                     </div>
                     <div className="sm:col-span-2">
                        <select name="priority" className={inputClasses}>
                           <option value="Low">Priority: Low</option>
                           <option value="Medium">Priority: Medium</option>
                           <option value="High">Priority: High</option>
                           <option value="Urgent">Priority: Urgent</option>
                        </select>
                     </div>
                  </div>
                  <button
                     type="submit"
                     disabled={isPending}
                     className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-semibold transition-colors disabled:opacity-70"
                  >
                     {isPending ? "Creating..." : "Create Ticket"}
                  </button>
               </form>
            )}

            {/* 🔴 Tickets List */}
            {order.tickets?.length > 0 ? (
               <div className="space-y-4">
                  {order.tickets.map((t) => (
                     <div key={t.id}>
                        {/* 🔴 Edit Ticket Form */}
                        {editingId === t.id ? (
                           <form
                              action={(formData) =>
                                 handleUpdate(formData, t.id)
                              }
                              className="bg-gray-50 dark:bg-gray-800/80 p-4 rounded-lg border border-gray-200 dark:border-gray-700 animate-in fade-in"
                           >
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                                 <div className="sm:col-span-2">
                                    <input
                                       type="text"
                                       name="subject"
                                       defaultValue={t.subject}
                                       required
                                       className={inputClasses}
                                    />
                                 </div>
                                 <div>
                                    <select
                                       name="priority"
                                       defaultValue={t.priority}
                                       className={inputClasses}
                                    >
                                       <option value="Low">Low</option>
                                       <option value="Medium">Medium</option>
                                       <option value="High">High</option>
                                       <option value="Urgent">Urgent</option>
                                    </select>
                                 </div>
                                 <div>
                                    <select
                                       name="status"
                                       defaultValue={t.status}
                                       className={inputClasses}
                                    >
                                       <option value="Open">Open</option>
                                       <option value="In Progress">
                                          In Progress
                                       </option>
                                       <option value="Resolved">
                                          Resolved
                                       </option>
                                       <option value="Closed">Closed</option>
                                    </select>
                                 </div>
                              </div>
                              <div className="flex gap-2">
                                 <button
                                    type="submit"
                                    disabled={isPending}
                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-md text-sm font-semibold transition-colors disabled:opacity-70"
                                 >
                                    {isPending
                                       ? "Updating..."
                                       : "Update Ticket"}
                                 </button>
                                 <button
                                    type="button"
                                    onClick={() => setEditingId(null)}
                                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md text-sm font-semibold"
                                 >
                                    Cancel
                                 </button>
                              </div>
                           </form>
                        ) : (
                           /* 🔴 Ticket Display Card */
                           <div
                              className={`p-4 border rounded-lg transition-colors ${getTicketStyles(t.status, t.priority)}`}
                           >
                              <div className="flex justify-between items-start mb-2">
                                 <div className="flex items-center gap-2">
                                    {/* Status Dot */}
                                    <span
                                       className={`w-2 h-2 rounded-full ${t.status === "Closed" || t.status === "Resolved" ? "bg-gray-400" : "bg-red-500 animate-pulse"}`}
                                    ></span>
                                    <h4
                                       className={`font-bold ${t.status === "Closed" ? "text-gray-600 dark:text-gray-400 line-through" : "text-gray-900 dark:text-white"}`}
                                    >
                                       {t.subject}
                                    </h4>
                                 </div>
                                 {/* Status Badge */}
                                 <span
                                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${
                                       t.status === "Closed" ||
                                       t.status === "Resolved"
                                          ? "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600"
                                          : "bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-200 border-red-300 dark:border-red-800/50"
                                    }`}
                                 >
                                    {t.status}
                                 </span>
                              </div>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 font-medium">
                                 <span className="bg-white/60 dark:bg-black/40 px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700 mr-2 font-mono">
                                    {t.id}
                                 </span>
                                 Priority:{" "}
                                 <span
                                    className={
                                       t.priority === "Urgent"
                                          ? "text-red-600 font-bold"
                                          : ""
                                    }
                                 >
                                    {t.priority}
                                 </span>
                              </p>

                              {/* Action Buttons */}
                              <div className="flex gap-2">
                                 <button
                                    onClick={() => setEditingId(t.id)}
                                    className="text-xs bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 px-3 py-1.5 rounded font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                 >
                                    Edit Status
                                 </button>
                                 <button
                                    onClick={() => handleDelete(t.id)}
                                    className="text-xs bg-white/50 dark:bg-gray-800/50 border border-red-200 dark:border-red-900/50 px-3 py-1.5 rounded font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                                 >
                                    Delete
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
                     No active tickets for this order.
                  </div>
               )
            )}
         </div>
      </div>
   );
}
