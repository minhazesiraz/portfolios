"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AllOrdersTracking({ orders: initialOrders }) {
   const [orders, setOrders] = useState(initialOrders || []);
   const [searchTerm, setSearchTerm] = useState("");
   const [statusFilter, setStatusFilter] = useState("All");

   // --- 🔴 FIX: সেফ ফিল্টারিং এবং সর্টিং লজিক ---
   const filteredAndSortedOrders = orders
      .filter((order) => {
         // ফিল্টারিং লজিক
         const orderId = order._id || "";
         const customerName = order.customer?.name || "";
         const customerEmail = order.customer?.email || "";
         const serviceName = order.service || "";
         const searchLower = searchTerm.toLowerCase();

         const matchesSearch =
            orderId.toLowerCase().includes(searchLower) ||
            customerName.toLowerCase().includes(searchLower) ||
            customerEmail.toLowerCase().includes(searchLower) ||
            serviceName.toLowerCase().includes(searchLower);

         const matchesStatus =
            statusFilter === "All" || order.status === statusFilter;

         // 🔴 ১. চেক করুন ডাটা ঠিকমতো আসছে কি না
         console.log("Full Order Data:", order);
         //  console.log("Milestones Array:", order.milestones);

         return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
         // 🔴 সর্টিং লজিক: Pending (1) -> In Progress (2) -> Completed (3)
         const statusOrder = {
            Pending: 1,
            "In Progress": 2,
            Completed: 3,
            Cancelled: 4 // যদি Cancelled থাকে
         };
         return (statusOrder[a.status] || 5) - (statusOrder[b.status] || 5);
      });

   // --- সামারি ক্যালকুলেশন ---
   const totalRevenue = orders.reduce(
      (acc, order) =>
         acc + (order.billing?.paidAmount || order.billing?.paid || 0),
      0
   );
   const totalDue = orders.reduce(
      (acc, order) =>
         acc + (order.billing?.dueAmount || order.billing?.due || 0),
      0
   );
   const activeOrdersCount = orders.filter(
      (o) => o.status === "In Progress" || o.status === "Pending"
   ).length;

   const totalOpenTickets = orders.reduce(
      (acc, order) => acc + (Number(order.activeTickets) || 0),
      0
   );

   // --- হেল্পার ফাংশন ---
   const formatDate = (dateStr) => {
      if (!dateStr) return "Not Set";
      return new Date(dateStr).toLocaleDateString(undefined, {
         year: "numeric",
         month: "short",
         day: "numeric"
      });
   };

   const getStatusStyles = (status) => {
      if (status === "Completed")
         return "bg-green-100/80 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
      if (status === "In Progress")
         return "bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50";
      return "bg-amber-100/80 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50";
   };

   // --- প্রায়োরিটি অনুযায়ী Row এর ব্যাকগ্রাউন্ড কালার ---
   const getRowStyles = (priority) => {
      if (priority === "Urgent") {
         return "bg-red-50/60 dark:bg-red-900/20 hover:bg-red-100/80 dark:hover:bg-red-900/40 border-l-4 border-l-red-500";
      }
      if (priority === "High") {
         return "bg-orange-50/40 dark:bg-orange-900/20 hover:bg-orange-100/60 dark:hover:bg-orange-900/40 border-l-4 border-l-orange-500";
      }
      // Normal বা Low এর জন্য ডিফল্ট স্টাইল
      return "hover:bg-white/50 dark:hover:bg-black/40 border-l-4 border-l-transparent";
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
         {/* --- 1. Header & Summary Stats --- */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Manage Orders & Projects
               </h2>
               <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
                  Monitor deadlines, client tickets, and track project progress.
               </p>
            </div>
            <Link
               href="/workspaces/allocate-orders"
               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md text-sm font-medium transition-colors shadow-sm active:scale-95 flex items-center gap-2"
            >
               <span>+</span> Allocate Orders
            </Link>
         </div>

         {/* Stats Grid */}
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Active Projects
               </p>
               <h4 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mt-1">
                  {activeOrdersCount}
               </h4>
            </div>
            <div className="bg-red-50/50 dark:bg-red-900/10 backdrop-blur-md border border-red-200/50 dark:border-red-800/30 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-red-600/80 dark:text-red-400/80 uppercase tracking-wider flex items-center gap-1.5">
                  Action Required{" "}
                  <span className="relative flex h-2 w-2">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
               </p>
               <h4 className="text-2xl font-bold text-red-700 dark:text-red-400 mt-1">
                  {totalOpenTickets} Tickets
               </h4>
            </div>
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-green-600/80 dark:text-green-400/80 uppercase tracking-wider">
                  Total Revenue
               </p>
               <h4 className="text-2xl font-bold text-green-700 dark:text-green-400 mt-1">
                  €{totalRevenue.toFixed(2)}
               </h4>
            </div>
            <div className="bg-amber-50/50 dark:bg-amber-900/10 backdrop-blur-md border border-amber-200/50 dark:border-amber-800/30 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-amber-600/80 dark:text-amber-400/80 uppercase tracking-wider">
                  Pending Dues
               </p>
               <h4 className="text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1">
                  €{totalDue.toFixed(2)}
               </h4>
            </div>
         </div>

         {/* --- 2. Toolbar: Search & Filter --- */}
         <div className="flex flex-col sm:flex-row justify-between gap-4 bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md p-4 shadow-sm">
            <div className="relative w-full sm:max-w-md">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
               </svg>
               <input
                  type="text"
                  placeholder="Search order ID, service or client..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/50 dark:bg-black/40 border border-white/50 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white placeholder-gray-500 text-sm"
               />
            </div>
            <select
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
               className="w-full sm:w-auto px-4 py-2.5 bg-white/50 dark:bg-black/40 border border-white/50 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white cursor-pointer text-sm font-medium"
            >
               <option value="All">All Orders</option>
               <option value="Pending">Pending</option>
               <option value="In Progress">In Progress</option>
               <option value="Completed">Completed</option>
               <option value="Cancelled">Cancelled</option>
            </select>
         </div>

         {/* --- 3. Responsive Orders Table --- */}
         <div className="w-full rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm bg-white/40 dark:bg-black/30 backdrop-blur-sm overflow-hidden">
            <table className="w-full text-sm text-left border-collapse">
               {/* Desktop Header */}
               <thead className="hidden lg:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border-b border-white/50 dark:border-gray-600/50 uppercase text-xs tracking-wider">
                  <tr>
                     <th className="px-6 py-4 font-semibold">
                        Project & Client
                     </th>
                     <th className="px-6 py-4 font-semibold w-1/4">
                        Progress & Deadline
                     </th>
                     <th className="px-6 py-4 font-semibold">Financials</th>
                     <th className="px-6 py-4 font-semibold">
                        Health / Status
                     </th>
                     <th className="px-6 py-4 font-semibold text-right">
                        Actions
                     </th>
                  </tr>
               </thead>

               {/* Table Body */}
               <tbody
                  // className="block lg:table-row-group divide-y divide-white/30 dark:divide-gray-700/30"
                  className="block lg:table-row-group divide-y divide-white/30 dark:divide-gray-700/30"
               >
                  {filteredAndSortedOrders.length > 0 ? (
                     filteredAndSortedOrders.map((order) => {
                        // 🔴 FIX: Weighted Progress Bar Calculation
                        const totalMilestones = order.milestones?.length || 0;
                        // console.log(totalMilestones);
                        const completedMilestones =
                           order.milestones?.filter(
                              (m) => m.status === "Completed"
                           ).length || 0;

                        // যদি কোনো মাইলস্টোন না থাকে, তবে প্রগ্রেস ০%, নাহলে ক্যালকুলেট করবে
                        const calculatedProgress =
                           totalMilestones === 0
                              ? 0
                              : Math.round(
                                   (completedMilestones / totalMilestones) * 100
                                );
                        // console.log(completedMilestones);
                        // console.log(calculatedProgress);
                        // let progressScore = 0;

                        // order.milestones?.forEach((m) => {
                        //    if (m.status === "Completed") {
                        //       progressScore += 1;
                        //    } else if (
                        //       m.status === "Pending" ||
                        //       m.status === "In Progress"
                        //    ) {
                        //       progressScore += 0.5;
                        //    }
                        // });

                        // const calculatedProgress =
                        //    totalMilestones === 0
                        //       ? order.status === "Completed"
                        //          ? 100
                        //          : 0
                        //       : Math.round(
                        //            (progressScore / totalMilestones) * 100
                        //         );

                        const openTickets = Number(order.activeTickets) || 0;

                        return (
                           <tr
                              key={order.databaseId || order._id}
                              // className="block lg:table-row hover:bg-white/50 dark:hover:bg-black/40 transition-colors p-4 lg:p-0"
                              className={`block lg:table-row transition-colors p-4 lg:p-0 ${getRowStyles(order.priority)}`}
                           >
                              {/* 1. Project & Client Info */}
                              <td className="block lg:table-cell px-2 py-3 lg:px-6 lg:py-5 align-top">
                                 <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
                                    <Image
                                       src={order.customer.avatar}
                                       alt="Avatar"
                                       width={42}
                                       height={42}
                                       className="hidden lg:block rounded-full border border-gray-200 dark:border-gray-700 shadow-sm shrink-0"
                                    />
                                    <div>
                                       <div className="flex items-center gap-2 mb-1">
                                          <span className="font-mono font-bold text-gray-900 dark:text-white bg-white/60 dark:bg-gray-800/80 px-2 py-0.5 rounded text-xs shadow-sm border border-gray-100 dark:border-gray-700">
                                             {order._id}
                                          </span>
                                          <span className="font-semibold text-gray-800 dark:text-gray-200 text-base">
                                             {order.service}
                                          </span>
                                       </div>
                                       <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                                          <span className="lg:hidden">👤</span>{" "}
                                          {order.customer.name} •{" "}
                                          {order.customer.email}
                                       </p>
                                    </div>
                                 </div>
                              </td>

                              {/* 2. Progress & Deadline */}
                              <td className="block lg:table-cell px-2 py-2 lg:px-6 lg:py-5 align-top">
                                 <div className="mb-2">
                                    <div className="flex justify-between text-xs mb-1">
                                       <span className="font-medium text-gray-600 dark:text-gray-300">
                                          Progress
                                       </span>
                                       <span className="font-bold text-blue-600 dark:text-blue-400">
                                          {calculatedProgress}%
                                       </span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                       <div
                                          className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                                          style={{
                                             width: `${calculatedProgress}%`
                                          }}
                                       ></div>
                                    </div>
                                 </div>
                                 <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                    ⏱️ Due:{" "}
                                    <span className="font-medium text-gray-800 dark:text-gray-200">
                                       {formatDate(order.dueDate)}
                                    </span>
                                 </p>
                              </td>

                              {/* 3. Financials */}
                              <td className="block lg:table-cell px-2 py-2 lg:px-6 lg:py-5 align-top">
                                 <div className="space-y-1">
                                    <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">
                                       Charges: €
                                       {(
                                          order.billing?.total ||
                                          order.billing?.totalAmount ||
                                          0
                                       ).toFixed(2)}
                                    </p>
                                    {(order.billing?.due ||
                                       order.billing?.dueAmount ||
                                       0) > 0 ? (
                                       <p className="text-xs font-bold text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded inline-block border border-red-100 dark:border-red-800/30">
                                          Due: €
                                          {(
                                             order.billing?.due ||
                                             order.billing?.dueAmount ||
                                             0
                                          ).toFixed(2)}
                                       </p>
                                    ) : (
                                       <p className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded inline-block border border-green-100 dark:border-green-800/30">
                                          {/* Nothing Outstanding */}
                                          Paid
                                       </p>
                                    )}
                                 </div>
                              </td>

                              {/* 4. Health / Status (Tickets & Reviews) */}
                              <td className="block lg:table-cell px-2 py-3 lg:px-6 lg:py-5 align-top">
                                 <div className="flex flex-wrap lg:flex-col gap-2 items-start">
                                    {/* Status Badge */}
                                    <span
                                       className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md border ${getStatusStyles(order.status)}`}
                                    >
                                       {order.status}
                                    </span>

                                    {/* Ticket Alert */}
                                    {openTickets > 0 ? (
                                       <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-100/80 dark:bg-red-900/30 px-2 py-1 rounded-md border border-red-200 dark:border-red-800/50 animate-pulse">
                                          🎫 {openTickets} Open Ticket(s)
                                       </span>
                                    ) : (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-100/50 dark:bg-gray-800/50 px-2 py-1 rounded-md border border-gray-200/50 dark:border-gray-700/50">
                                          ✅ No Issues
                                       </span>
                                    )}

                                    {/* Review Indicator */}
                                    {order.hasReviewed ? (
                                       <span className="flex items-center gap-1 text-[11px] font-bold text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-md border border-yellow-200 dark:border-yellow-800/30">
                                          ⭐ Client Reviewed
                                       </span>
                                    ) : order.status === "Completed" ? (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-700">
                                          ⌛ Pending Review
                                       </span>
                                    ) : (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-400 dark:text-gray-500">
                                          — Awaiting Completion
                                       </span>
                                    )}
                                 </div>
                              </td>

                              {/* 5. Actions */}
                              <td className="block lg:table-cell px-2 pt-3 pb-2 lg:px-6 lg:py-5 text-right align-middle mt-2 lg:mt-0 border-t border-white/20 dark:border-gray-700/30 lg:border-none">
                                 <Link
                                    href={`/workspaces/admin/orders/${order._id}`}
                                    className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/80 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-700 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-md border border-gray-200 dark:border-gray-600 transition-all shadow-sm active:scale-95"
                                 >
                                    Manage
                                    <svg
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                       strokeWidth={2.5}
                                       stroke="currentColor"
                                       className="w-4 h-4"
                                    >
                                       <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                       />
                                    </svg>
                                 </Link>
                              </td>
                           </tr>
                        );
                     })
                  ) : (
                     <tr className="block lg:table-row">
                        <td
                           colSpan="5"
                           className="py-16 text-center text-gray-500 dark:text-gray-400 font-medium"
                        >
                           <div className="flex flex-col items-center gap-2">
                              <span className="text-4xl mb-2">📭</span>
                              No orders found matching your criteria.
                           </div>
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>
   );
}
