"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AllOrdersTracking({ orders: initialOrders }) {
   const [orders, setOrders] = useState(initialOrders || []);
   // --- ডামি ডেটা ---
   //  const initialOrders = [
   //     {
   //        _id: "ORD-798234",
   //        date: "2026-02-24T10:30:00Z",
   //        dueDate: "2026-03-15T00:00:00Z",
   //        customer: {
   //           name: "Alice Johnson",
   //           email: "alice@example.com",
   //           avatar: "https://i.pravatar.cc/150?u=alice"
   //        },
   //        service: "UI/UX Design",
   //        billing: { total: 450.0, paid: 200.0, due: 250.0 },
   //        status: "In Progress",
   //        progress: 65,
   //        activeTickets: 1,
   //        hasReviewed: false
   //     },
   //     {
   //        _id: "ORD-349857",
   //        date: "2026-01-15T14:20:00Z",
   //        dueDate: "2026-02-10T00:00:00Z",
   //        customer: {
   //           name: "John Doe",
   //           email: "john@example.com",
   //           avatar: "https://i.pravatar.cc/150?u=john"
   //        },
   //        service: "Web Development",
   //        billing: { total: 850.0, paid: 850.0, due: 0.0 },
   //        status: "Completed",
   //        progress: 100,
   //        activeTickets: 0,
   //        hasReviewed: true
   //     },
   //     {
   //        _id: "ORD-992102",
   //        date: "2026-02-25T09:15:00Z",
   //        dueDate: "2026-03-25T00:00:00Z",
   //        customer: {
   //           name: "Sarah Smith",
   //           email: "sarah@example.com",
   //           avatar: "https://i.pravatar.cc/150?u=sarah"
   //        },
   //        service: "SEO Optimization",
   //        billing: { total: 300.0, paid: 0.0, due: 300.0 },
   //        status: "Pending",
   //        // progress ও activeTickets ইচ্ছে করে দেওয়া হয়নি যাতে fallback লজিক টেস্ট করা যায়
   //        hasReviewed: false
   //     },
   //     {
   //        _id: "ORD-112233",
   //        date: "2025-11-10T09:15:00Z",
   //        dueDate: "2025-12-05T00:00:00Z",
   //        customer: {
   //           name: "Michael J",
   //           email: "michael@example.com",
   //           avatar: "https://i.pravatar.cc/150?u=michael"
   //        },
   //        service: "Brand Identity",
   //        billing: { total: 500.0, paid: 500.0, due: 0.0 },
   //        status: "Completed",
   //        progress: 100,
   //        activeTickets: 0,
   //        hasReviewed: false
   //     }
   //  ];

   //  const [orders, setOrders] = useState(initialOrders);
   const [searchTerm, setSearchTerm] = useState("");
   const [statusFilter, setStatusFilter] = useState("All");

   // --- ফিল্টারিং লজিক ---
   //  const filteredOrders = orders.filter((order) => {
   //     const matchesSearch =
   //        order.orderRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
   //        order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
   //        order.customer.email
   //           .toLowerCase()
   //           .includes(searchTerm.toLowerCase()) ||
   //        order.service.toLowerCase().includes(searchTerm.toLowerCase());
   //     const matchesStatus =
   //        statusFilter === "All" || order.status === statusFilter;
   //     return matchesSearch && matchesStatus;
   //  });

   // --- 🔴 FIX: সেফ ফিল্টারিং লজিক ---
   const filteredOrders = orders.filter((order) => {
      // যদি ডাটা undefined হয়, তাহলে সেটিকে খালি স্ট্রিং ("") হিসেবে ধরে নিবে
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

      return matchesSearch && matchesStatus;
   });

   // --- সামারি ক্যালকুলেশন ---
   const totalRevenue = orders.reduce(
      (acc, order) => acc + order.billing.paid,
      0
   );
   const totalDue = orders.reduce((acc, order) => acc + order.billing.due, 0);
   const activeOrdersCount = orders.filter(
      (o) => o.status === "In Progress" || o.status === "Pending"
   ).length;

   // 🔴 FIX: NaN Error সল্ভ করার জন্য (order.activeTickets || 0) দেওয়া হয়েছে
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
               href="/workspaces/admin/orders/new"
               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md text-sm font-medium transition-colors shadow-sm active:scale-95 flex items-center gap-2"
            >
               <span>+</span> New Order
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
                  ${totalRevenue.toFixed(2)}
               </h4>
            </div>
            <div className="bg-amber-50/50 dark:bg-amber-900/10 backdrop-blur-md border border-amber-200/50 dark:border-amber-800/30 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-amber-600/80 dark:text-amber-400/80 uppercase tracking-wider">
                  Pending Dues
               </p>
               <h4 className="text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1">
                  ${totalDue.toFixed(2)}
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
               <tbody className="block lg:table-row-group divide-y divide-white/30 dark:divide-gray-700/30">
                  {filteredOrders.length > 0 ? (
                     filteredOrders.map((order) => {
                        // 🔴 FIX: Progress Bar Calculation
                        const progressVal =
                           order.progress !== undefined
                              ? order.progress
                              : order.status === "Completed"
                                ? 100
                                : 0;
                        const openTickets = Number(order.activeTickets) || 0;

                        return (
                           <tr
                              key={order.databaseId || order._id}
                              className="block lg:table-row hover:bg-white/50 dark:hover:bg-black/40 transition-colors p-4 lg:p-0"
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
                                          {progressVal}%
                                       </span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                                       {/* 🔴 FIX: Progress Bar width dynamically calculated */}
                                       <div
                                          className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                                          style={{ width: `${progressVal}%` }}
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
                                       Total: ${order.billing.total.toFixed(2)}
                                    </p>
                                    {order.billing.due > 0 ? (
                                       <p className="text-xs font-bold text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded inline-block border border-red-100 dark:border-red-800/30">
                                          Due: ${order.billing.due.toFixed(2)}
                                       </p>
                                    ) : (
                                       <p className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded inline-block border border-green-100 dark:border-green-800/30">
                                          Fully Paid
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

                                    {/* 🔴 FIX: Ticket Alert (Always show something) */}
                                    {openTickets > 0 ? (
                                       <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-100/80 dark:bg-red-900/30 px-2 py-1 rounded-md border border-red-200 dark:border-red-800/50 animate-pulse">
                                          🎫 {openTickets} Open Ticket(s)
                                       </span>
                                    ) : (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-100/50 dark:bg-gray-800/50 px-2 py-1 rounded-md border border-gray-200/50 dark:border-gray-700/50">
                                          ✅ No Issues
                                       </span>
                                    )}

                                    {/* ⭐ FIX: Review Indicator (Never Empty) */}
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
                                    href={`/workspaces/orders/${order._id}`}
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
