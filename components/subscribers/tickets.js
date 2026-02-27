"use client";

import { useEffect, useState } from "react";

export default function Tickets({ user, orders }) {
   // --- ডামি ডেটা (যদি প্রপস থেকে ডেটা না আসে) ---
   const defaultOrders = orders || [
      {
         _id: "ORD-798234",
         service: { heading: "UI/UX Design for E-commerce" }
      },
      { _id: "ORD-349857", service: { heading: "Full-Stack Web Development" } }
   ];

   const initialTickets = [
      {
         id: "TKT-1029",
         subject: "Bug in the checkout process",
         orderRef: "ORD-349857",
         priority: "High",
         status: "Open", // Open, In Progress, Resolved
         date: "2026-02-26",
         lastUpdated: "2 hours ago"
      },
      {
         id: "TKT-0984",
         subject: "Please update the hero image",
         orderRef: "ORD-798234",
         priority: "Medium",
         status: "In Progress",
         date: "2026-02-20",
         lastUpdated: "1 day ago"
      },
      {
         id: "TKT-0812",
         subject: "Cannot access the database",
         orderRef: "ORD-349857",
         priority: "High",
         status: "Resolved",
         date: "2026-01-18",
         lastUpdated: "1 month ago"
      }
   ];

   const [tickets, setTickets] = useState(initialTickets);
   const [selectedOrderId, setSelectedOrderId] = useState("");
   const [isSubmitting, setIsSubmitting] = useState(false);

   // ১. পেজ লোড হলে URL থেকে orderId ধরা (Orders ট্যাব থেকে আসলে অটো সিলেক্ট হবে)
   useEffect(() => {
      const params = new URLSearchParams(window.location.search);
      const urlOrderId = params.get("orderId");
      if (urlOrderId) {
         setSelectedOrderId(urlOrderId);
      }
   }, []);

   // ২. টিকিট সাবমিট হ্যান্ডলার
   const handleSubmitTicket = (e) => {
      e.preventDefault();
      setIsSubmitting(true);

      const formData = new FormData(e.target);
      const newTicket = {
         id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`, // র‍্যান্ডম আইডি জেনারেট
         subject: formData.get("subject"),
         orderRef: formData.get("orderRef"),
         priority: formData.get("priority"),
         status: "Open",
         date: new Date().toISOString().split("T")[0],
         lastUpdated: "Just now"
      };

      console.log("New Ticket Data:", newTicket);

      // সিমুলেটেড API কল
      setTimeout(() => {
         // নতুন টিকিটটি লিস্টের শুরুতে যোগ করা হলো
         setTickets([newTicket, ...tickets]);
         setIsSubmitting(false);
         alert(
            "Your ticket has been submitted successfully. We will get back to you soon!"
         );
         e.target.reset(); // ফর্ম ক্লিয়ার
         setSelectedOrderId(""); // সিলেকশন রিসেট

         // URL থেকে orderId সরিয়ে দেওয়া
         window.history.replaceState(null, null, "?tabs=tickets");
      }, 1500);
   };

   // স্ট্যাটাস এবং প্রায়োরিটি স্টাইলিং
   const getStatusStyles = (status) => {
      if (status === "Resolved")
         return "bg-green-100/80 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
      if (status === "In Progress")
         return "bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50";
      return "bg-red-100/80 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800/50"; // Open
   };

   const getPriorityIcon = (priority) => {
      if (priority === "High")
         return <span className="text-red-500 mr-1.5 font-black">↑</span>;
      if (priority === "Medium")
         return <span className="text-amber-500 mr-1.5 font-black">=</span>;
      return <span className="text-blue-500 mr-1.5 font-black">↓</span>; // Low
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-5xl space-y-8">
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
                        name="orderRef"
                        required
                        value={selectedOrderId}
                        onChange={(e) => setSelectedOrderId(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm"
                     >
                        <option value="">-- Select an Order --</option>
                        <option value="General Support">
                           General Support (No specific order)
                        </option>
                        {defaultOrders.map((order) => (
                           <option key={order._id} value={order._id}>
                              {order.service.heading} ({order._id})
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
                        <option value="High">
                           High (Site is down/critical issue)
                        </option>
                     </select>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Detailed Message <span className="text-red-500">*</span>
                     </label>
                     <textarea
                        name="message"
                        required
                        rows="4"
                        placeholder="Please describe the issue in detail..."
                        className="w-full px-4 py-3 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500 resize-none shadow-inner"
                     ></textarea>
                  </div>

                  {/* File Attachment */}
                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Attachment (Optional)
                     </label>
                     <input
                        type="file"
                        className="block w-full text-sm text-gray-700 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-gray-800 dark:file:text-gray-200 cursor-pointer border border-white/40 dark:border-gray-600/50 rounded-md bg-white/30 dark:bg-black/20"
                     />
                  </div>

                  <div className="pt-2">
                     <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-blue-600/90 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-bold shadow-md transition-all active:scale-95 disabled:opacity-70 flex justify-center items-center gap-2 border border-blue-500/50"
                     >
                        {isSubmitting ? (
                           <>
                              <svg
                                 className="animate-spin h-4 w-4 text-white"
                                 viewBox="0 0 24 24"
                              >
                                 <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                 ></circle>
                                 <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                 ></path>
                              </svg>
                              Submitting...
                           </>
                        ) : (
                           "Submit Ticket"
                        )}
                     </button>
                  </div>
               </form>
            </div>

            {/* --- Right Column: Ticket History Table --- */}
            <div className="lg:col-span-7">
               <div className="w-full rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm bg-white/40 dark:bg-black/30 backdrop-blur-sm overflow-hidden">
                  <table className="w-full text-sm text-left border-collapse">
                     <thead className="hidden sm:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border-b border-white/50 dark:border-gray-600/50">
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
                        {tickets.length > 0 ? (
                           tickets.map((tkt) => (
                              <tr
                                 key={tkt.id}
                                 className="block sm:table-row mb-4 sm:mb-0 border-b border-white/30 dark:border-gray-700/30 p-4 sm:p-0 hover:bg-white/50 dark:hover:bg-black/40 transition-colors"
                              >
                                 {/* Ticket Details */}
                                 <td className="block sm:table-cell px-2 py-1 sm:px-5 sm:py-4 align-top">
                                    <span className="sm:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2 block mb-1">
                                       Ticket:
                                    </span>
                                    <div>
                                       <h5 className="font-bold text-gray-900 dark:text-white line-clamp-1">
                                          {tkt.subject}
                                       </h5>
                                       <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-500 dark:text-gray-400">
                                          <span className="font-mono bg-white/50 dark:bg-gray-800/50 px-1.5 py-0.5 rounded">
                                             {tkt.id}
                                          </span>
                                          <span className="hidden sm:inline">
                                             •
                                          </span>
                                          <span>Ref: {tkt.orderRef}</span>
                                          <span className="hidden sm:inline">
                                             •
                                          </span>
                                          <span>{tkt.date}</span>
                                       </div>
                                    </div>
                                 </td>

                                 {/* Status & Priority */}
                                 <td className="block sm:table-cell px-2 py-3 sm:px-5 sm:py-4 align-top border-t sm:border-t-0 border-gray-200/50 dark:border-gray-700/50 mt-2 sm:mt-0">
                                    <div className="flex sm:flex-col items-center sm:items-start justify-between sm:justify-center gap-2">
                                       <span
                                          className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(tkt.status)}`}
                                       >
                                          {tkt.status}
                                       </span>
                                       <span className="text-xs font-medium text-gray-700 dark:text-gray-300 flex items-center">
                                          {getPriorityIcon(tkt.priority)}
                                          {tkt.priority} Priority
                                       </span>
                                    </div>
                                 </td>

                                 {/* Action */}
                                 <td className="block sm:table-cell px-2 pb-2 pt-1 sm:px-5 sm:py-4 text-right align-middle">
                                    <button className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-black/40 border border-gray-300/50 dark:border-gray-600/50 rounded-md hover:bg-white/80 dark:hover:bg-black/60 transition-colors shadow-sm">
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
                                       View
                                    </button>
                                    <p className="hidden sm:block text-[10px] text-gray-400 dark:text-gray-500 mt-1.5">
                                       Updated {tkt.lastUpdated}
                                    </p>
                                 </td>
                              </tr>
                           ))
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
   );
}
