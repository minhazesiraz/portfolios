"use client";

import { createSupportTicket } from "@/app/actions/subscribers/ticket-acts";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

export default function Tickets({ user, orders }) {
   const router = useRouter();
   const [isPending, startTransition] = useTransition();
   const [selectedOrderId, setSelectedOrderId] = useState("");

   const [selectedTicket, setSelectedTicket] = useState(null);

   // --- ১. ডাটাবেস থেকে সব অর্ডারের টিকেটগুলো বের করে আনা ---
   const allTickets =
      orders?.reduce((acc, order) => {
         if (order.tickets && order.tickets.length > 0) {
            const orderTickets = order.tickets.map((t) => ({
               ...t,
               orderRef: order._id,
               databaseId: order.databaseId,
               createdAt: t.createdAt || new Date()
            }));
            return [...acc, ...orderTickets];
         }
         return acc;
      }, []) || [];

   // নতুন টিকেটগুলো উপরে দেখানোর জন্য সর্টিং
   allTickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

   // ২. পেজ লোড হলে URL থেকে orderId ধরা
   useEffect(() => {
      const params = new URLSearchParams(window.location.search);
      const urlOrderId = params.get("orderId");
      if (urlOrderId) {
         setSelectedOrderId(urlOrderId);
      }
   }, []);

   // ৩. রিয়েল টিকেট সাবমিট হ্যান্ডলার
   const handleSubmitTicket = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const orderId = formData.get("orderId");

      if (!orderId) {
         alert("Please select an order to create a ticket.");
         return;
      }

      const ticketData = {
         subject: formData.get("subject"),
         priority: formData.get("priority"),
         description: formData.get("description")
      };

      startTransition(async () => {
         const res = await createSupportTicket(orderId, ticketData);
         if (res.success) {
            alert("Your ticket has been submitted successfully.");
            e.target.reset();
            setSelectedOrderId("");
            window.history.replaceState(null, null, "?tabs=tickets");
            router.refresh();
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   // স্ট্যাটাস অনুযায়ী ব্যাজের রঙ
   const getStatusStyles = (status) => {
      if (status === "Resolved" || status === "Closed")
         return "bg-green-100/80 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
      if (status === "In Progress")
         return "bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50";
      return "bg-amber-100/80 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50";
   };

   const getPriorityIcon = (priority) => {
      if (priority === "Urgent" || priority === "High")
         return <span className="text-red-500 mr-1.5 font-black">↑</span>;
      if (priority === "Medium")
         return <span className="text-amber-500 mr-1.5 font-black">=</span>;
      return <span className="text-blue-500 mr-1.5 font-black">↓</span>;
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-5xl space-y-8 relative">
         {/* --- Header --- */}
         <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
               Support Help Desk
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
               Need help with your project? Open a ticket and we will resolve it
               as soon as possible.
            </p>
         </div>

         <div className="grid lg:grid-cols-12 gap-8">
            {/* --- Left Column: Create Ticket Form --- */}
            <div className="lg:col-span-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 sm:p-6 shadow-sm h-fit">
               <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200/50 dark:border-gray-700/50 pb-2 flex items-center gap-2">
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth={2}
                     stroke="currentColor"
                     className="w-5 h-5 text-blue-600 dark:text-blue-400"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                     />
                  </svg>
                  Open a New Ticket
               </h4>

               <form onSubmit={handleSubmitTicket} className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Related Order / Project{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <select
                        name="orderId"
                        required
                        value={selectedOrderId}
                        onChange={(e) => setSelectedOrderId(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm"
                     >
                        <option value="">-- Select an Order --</option>
                        {orders
                           ?.filter((o) => o.status !== "Cancelled")
                           .map((order) => (
                              <option
                                 key={order.databaseId}
                                 value={order.databaseId}
                              >
                                 [{order._id}] {order.service.heading}
                                 {order.status === "Completed"
                                    ? " (Completed)"
                                    : ""}
                              </option>
                           ))}
                     </select>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Subject <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        name="subject"
                        required
                        placeholder="e.g. Broken link on homepage"
                        className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500 shadow-inner"
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Priority Level
                     </label>
                     <select
                        name="priority"
                        className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm cursor-pointer"
                     >
                        <option value="Low">Low (General queries)</option>
                        <option value="Medium">
                           Medium (Minor bugs/changes)
                        </option>
                        <option value="High">High (Critical issue)</option>
                        <option value="Urgent">Urgent (Site is down)</option>
                     </select>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Detailed Description{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <textarea
                        name="description"
                        required
                        rows="4"
                        placeholder="Please describe the issue in detail..."
                        className="w-full px-4 py-3 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500 resize-none shadow-inner"
                     ></textarea>
                  </div>

                  <div className="pt-2">
                     <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-blue-600/90 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-bold shadow-md transition-all active:scale-95 disabled:opacity-70 flex justify-center items-center gap-2 border border-blue-500/50"
                     >
                        {isPending ? "Submitting..." : "Submit Ticket"}
                     </button>
                  </div>
               </form>
            </div>

            {/* --- Right Column: Ticket History Table --- */}
            <div className="lg:col-span-7">
               <div className="w-full rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm bg-white/40 dark:bg-black/30 backdrop-blur-sm overflow-hidden">
                  {/* 🔴 NEW: Scrollable Container (max-h-[600px] + custom-scrollbar) */}
                  <div className="max-h-[600px] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-thumb]:bg-gray-600 [&::-webkit-scrollbar-thumb]:rounded-full">
                     <table className="w-full text-sm text-left border-collapse relative">
                        {/* 🔴 NEW: Sticky Header */}
                        <thead className="hidden sm:table-header-group bg-gray-50/95 dark:bg-gray-800/95 backdrop-blur-sm text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 shadow-sm">
                           <tr>
                              <th className="px-5 py-4 font-semibold">
                                 Ticket Details
                              </th>
                              <th className="px-5 py-4 font-semibold">
                                 Status & Priority
                              </th>
                              <th className="px-5 py-4 font-semibold text-right">
                                 Action
                              </th>
                           </tr>
                        </thead>
                        <tbody className="block sm:table-row-group">
                           {allTickets.length > 0 ? (
                              allTickets.map((tkt) => {
                                 // 🔴 NEW: Highlight logic for High/Urgent
                                 const isUrgent =
                                    tkt.priority === "High" ||
                                    tkt.priority === "Urgent";

                                 return (
                                    <tr
                                       key={tkt._id || tkt.ticketId}
                                       className={`block sm:table-row mb-4 sm:mb-0 border-b p-4 sm:p-0 transition-colors ${
                                          isUrgent
                                             ? "bg-red-50/40 dark:bg-red-900/10 border-red-100 dark:border-red-900/30 hover:bg-red-100/50 dark:hover:bg-red-900/20"
                                             : "border-white/30 dark:border-gray-700/30 hover:bg-white/50 dark:hover:bg-black/40"
                                       }`}
                                    >
                                       <td className="block sm:table-cell px-2 py-1 sm:px-5 sm:py-4 align-top">
                                          <span className="sm:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2 block mb-1">
                                             Ticket:
                                          </span>
                                          <div>
                                             <h5
                                                className="font-bold text-gray-900 dark:text-white line-clamp-1"
                                                title={tkt.subject}
                                             >
                                                {tkt.subject}
                                             </h5>
                                             <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                <span className="font-mono bg-white/60 dark:bg-gray-800/60 px-1.5 py-0.5 rounded text-blue-600 dark:text-blue-400 font-semibold border border-gray-100 dark:border-gray-700">
                                                   {tkt.ticketId}
                                                </span>
                                                <span className="hidden sm:inline">
                                                   •
                                                </span>
                                                <span className="font-mono">
                                                   Ref: {tkt.orderRef}
                                                </span>
                                             </div>
                                             <p className="text-[11px] text-gray-400 mt-1">
                                                Created:{" "}
                                                {new Date(
                                                   tkt.createdAt
                                                ).toLocaleDateString("en-US", {
                                                   year: "numeric",
                                                   month: "short",
                                                   day: "numeric"
                                                })}
                                             </p>
                                          </div>
                                       </td>

                                       <td className="block sm:table-cell px-2 py-3 sm:px-5 sm:py-4 align-top border-t sm:border-t-0 border-gray-200/50 dark:border-gray-700/50 mt-2 sm:mt-0">
                                          <div className="flex sm:flex-col items-center sm:items-start justify-between sm:justify-center gap-2">
                                             <span
                                                className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(tkt.status)}`}
                                             >
                                                {tkt.status}
                                             </span>
                                             <span
                                                className={`text-xs font-medium flex items-center ${isUrgent ? "text-red-600 dark:text-red-400" : "text-gray-700 dark:text-gray-300"}`}
                                             >
                                                {getPriorityIcon(tkt.priority)}
                                                {tkt.priority}
                                             </span>
                                          </div>
                                       </td>

                                       <td className="block sm:table-cell px-2 pb-2 pt-1 sm:px-5 sm:py-4 text-right align-middle">
                                          <button
                                             onClick={() =>
                                                setSelectedTicket(tkt)
                                             }
                                             className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 bg-white/80 dark:bg-black/40 border border-gray-300/50 dark:border-gray-600/50 rounded-md hover:bg-white dark:hover:bg-black/60 transition-colors shadow-sm cursor-pointer"
                                          >
                                             <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={2.5}
                                                stroke="currentColor"
                                                className="w-3.5 h-3.5"
                                             >
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                                                />
                                                <path
                                                   strokeLinecap="round"
                                                   strokeLinejoin="round"
                                                   d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                             </svg>
                                             View Details
                                          </button>
                                       </td>
                                    </tr>
                                 );
                              })
                           ) : (
                              <tr className="block sm:table-row">
                                 <td
                                    colSpan="3"
                                    className="py-12 text-center text-gray-500 dark:text-gray-400 font-medium"
                                 >
                                    <span className="text-3xl block mb-2 opacity-50">
                                       📭
                                    </span>
                                    You don&apos;t have any support tickets yet.
                                 </td>
                              </tr>
                           )}
                        </tbody>
                     </table>
                  </div>
               </div>
            </div>
         </div>

         {/* Ticket Details Modal */}
         {selectedTicket && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
               <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-in zoom-in-95 duration-200">
                  <div className="flex justify-between items-center p-5 border-b border-gray-100 dark:border-gray-800">
                     <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        🎫 Ticket Information
                     </h3>
                     <button
                        onClick={() => setSelectedTicket(null)}
                        className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                     >
                        <svg
                           xmlns="http://www.w3.org/2000/svg"
                           fill="none"
                           viewBox="0 0 24 24"
                           strokeWidth={2}
                           stroke="currentColor"
                           className="w-6 h-6"
                        >
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M6 18L18 6M6 6l12 12"
                           />
                        </svg>
                     </button>
                  </div>

                  <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                     <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                           Subject
                        </p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                           {selectedTicket.subject}
                        </p>
                     </div>

                     <div className="grid grid-cols-2 gap-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                        <div>
                           <p className="text-xs text-gray-500 mb-1">
                              Ticket ID
                           </p>
                           <p className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">
                              {selectedTicket.ticketId}
                           </p>
                        </div>
                        <div>
                           <p className="text-xs text-gray-500 mb-1">
                              Order Ref
                           </p>
                           <p className="font-mono text-sm font-semibold">
                              {selectedTicket.orderRef}
                           </p>
                        </div>
                        <div>
                           <p className="text-xs text-gray-500 mb-1">
                              Current Status
                           </p>
                           <span
                              className={`inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(selectedTicket.status)}`}
                           >
                              {selectedTicket.status}
                           </span>
                        </div>
                        <div>
                           <p className="text-xs text-gray-500 mb-1">
                              Priority
                           </p>
                           <p className="text-sm font-medium flex items-center">
                              {getPriorityIcon(selectedTicket.priority)}{" "}
                              {selectedTicket.priority}
                           </p>
                        </div>
                     </div>

                     <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                           Description
                        </p>
                        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                           {selectedTicket.description ||
                              "No description provided."}
                        </div>
                     </div>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                     <button
                        onClick={() => setSelectedTicket(null)}
                        className="px-6 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md text-sm font-semibold transition-colors cursor-pointer"
                     >
                        Close Window
                     </button>
                  </div>
               </div>
            </div>
         )}
      </div>
   );
}
