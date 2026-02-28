"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AllOrdersTracking() {
   // --- ডামি ডেটা (ব্যাকএন্ড থেকে আসবে) ---
   const initialOrders = [
      {
         _id: "ORD-798234",
         date: "2026-02-24T10:30:00Z",
         customer: {
            name: "Alice Johnson",
            email: "alice@example.com",
            avatar: "https://i.pravatar.cc/150?u=alice"
         },
         service: "UI/UX Design",
         billing: { total: 450.0, paid: 200.0, due: 250.0 },
         status: "In Progress"
      },
      {
         _id: "ORD-349857",
         date: "2026-01-15T14:20:00Z",
         customer: {
            name: "John Doe",
            email: "john@example.com",
            avatar: "https://i.pravatar.cc/150?u=john"
         },
         service: "Web Development",
         billing: { total: 850.0, paid: 850.0, due: 0.0 },
         status: "Completed"
      },
      {
         _id: "ORD-992102",
         date: "2026-02-25T09:15:00Z",
         customer: {
            name: "Sarah Smith",
            email: "sarah@example.com",
            avatar: "https://i.pravatar.cc/150?u=sarah"
         },
         service: "SEO Optimization",
         billing: { total: 300.0, paid: 0.0, due: 300.0 },
         status: "Pending"
      }
   ];

   const [orders, setOrders] = useState(initialOrders);
   const [searchTerm, setSearchTerm] = useState("");
   const [statusFilter, setStatusFilter] = useState("All");

   // --- ফিল্টারিং লজিক ---
   const filteredOrders = orders.filter((order) => {
      const matchesSearch =
         order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
         order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         order.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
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

   // --- হেল্পার ফাংশন ---
   const formatDate = (dateStr) =>
      new Date(dateStr).toLocaleDateString(undefined, {
         year: "numeric",
         month: "short",
         day: "numeric"
      });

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
         <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
               Orders Tracking Dashboard
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
               Monitor, filter, and manage all customer orders from one place.
            </p>
         </div>

         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Total Orders
               </p>
               <h4 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {orders.length}
               </h4>
            </div>
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-blue-600/80 dark:text-blue-400/80 uppercase tracking-wider">
                  Active Orders
               </p>
               <h4 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mt-1">
                  {activeOrdersCount}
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
            <div className="bg-red-50/50 dark:bg-red-900/10 backdrop-blur-md border border-red-200/50 dark:border-red-800/30 rounded-md p-5 shadow-sm">
               <p className="text-xs font-bold text-red-600/80 dark:text-red-400/80 uppercase tracking-wider">
                  Pending Dues
               </p>
               <h4 className="text-2xl font-bold text-red-700 dark:text-red-400 mt-1">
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
                  placeholder="Search by Order ID, Name, or Email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-black/40 border border-white/50 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white placeholder-gray-500"
               />
            </div>
            <select
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
               className="w-full sm:w-auto px-4 py-2 bg-white/50 dark:bg-black/40 border border-white/50 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white cursor-pointer"
            >
               <option value="All">All Statuses</option>
               <option value="Pending">Pending</option>
               <option value="In Progress">In Progress</option>
               <option value="Completed">Completed</option>
            </select>
         </div>

         {/* --- 3. Responsive Orders Table --- */}
         <div className="w-full rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm bg-white/40 dark:bg-black/30 backdrop-blur-sm overflow-hidden">
            <table className="w-full text-sm text-left border-collapse">
               {/* Desktop Header */}
               <thead className="hidden lg:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border-b border-white/50 dark:border-gray-600/50">
                  <tr>
                     <th className="px-5 py-4 font-semibold">Order Info</th>
                     <th className="px-5 py-4 font-semibold">Customer</th>
                     <th className="px-5 py-4 font-semibold">Service</th>
                     <th className="px-5 py-4 font-semibold">Financials</th>
                     <th className="px-5 py-4 font-semibold">Status</th>
                     <th className="px-5 py-4 font-semibold text-right">
                        Actions
                     </th>
                  </tr>
               </thead>

               {/* Table Body */}
               <tbody className="block lg:table-row-group">
                  {filteredOrders.length > 0 ? (
                     filteredOrders.map((order) => (
                        <tr
                           key={order._id}
                           className="block lg:table-row mb-4 lg:mb-0 border-b border-white/30 dark:border-gray-700/30 p-4 lg:p-0 hover:bg-white/50 dark:hover:bg-black/40 transition-colors"
                        >
                           {/* Order Info */}
                           <td className="block lg:table-cell px-2 py-1 lg:px-5 lg:py-4 align-top">
                              <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                 Order:
                              </span>
                              <div className="inline-block lg:block">
                                 <p className="font-mono font-medium text-gray-900 dark:text-white bg-white/50 dark:bg-gray-800/50 px-1.5 py-0.5 rounded-md text-xs inline-block mb-1">
                                    {order._id}
                                 </p>
                                 <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {formatDate(order.date)}
                                 </p>
                              </div>
                           </td>

                           {/* Customer */}
                           <td className="block lg:table-cell px-2 py-2 lg:px-5 lg:py-4 align-top">
                              <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2 block mb-2">
                                 Customer:
                              </span>
                              <div className="flex items-center gap-3">
                                 <Image
                                    src={order.customer.avatar}
                                    alt="Avatar"
                                    width={36}
                                    height={36}
                                    className="rounded-full border border-gray-200 dark:border-gray-700"
                                 />
                                 <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                       {order.customer.name}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                       {order.customer.email}
                                    </p>
                                 </div>
                              </div>
                           </td>

                           {/* Service */}
                           <td className="block lg:table-cell px-2 py-2 lg:px-5 lg:py-4 align-top">
                              <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                 Service:
                              </span>
                              <span className="font-medium text-gray-800 dark:text-gray-200">
                                 {order.service}
                              </span>
                           </td>

                           {/* Financials */}
                           <td className="block lg:table-cell px-2 py-2 lg:px-5 lg:py-4 align-top">
                              <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2 block mb-1">
                                 Financials:
                              </span>
                              <div className="space-y-1 text-xs sm:text-sm">
                                 <p className="text-gray-700 dark:text-gray-300 flex justify-between lg:justify-start gap-4">
                                    <span>Total:</span>{" "}
                                    <span className="font-semibold">
                                       ${order.billing.total.toFixed(2)}
                                    </span>
                                 </p>
                                 <p className="text-green-600 dark:text-green-400 flex justify-between lg:justify-start gap-4">
                                    <span>Paid:</span>{" "}
                                    <span className="font-semibold">
                                       ${order.billing.paid.toFixed(2)}
                                    </span>
                                 </p>
                                 {order.billing.due > 0 && (
                                    <p className="text-red-600 dark:text-red-400 flex justify-between lg:justify-start gap-4">
                                       <span>Due:</span>{" "}
                                       <span className="font-semibold">
                                          ${order.billing.due.toFixed(2)}
                                       </span>
                                    </p>
                                 )}
                              </div>
                           </td>

                           {/* Status */}
                           <td className="flex justify-between lg:table-cell px-2 py-3 lg:px-5 lg:py-4 align-top border-t border-white/20 dark:border-gray-700/30 lg:border-none mt-2 lg:mt-0">
                              <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 self-center">
                                 Status:
                              </span>
                              <span
                                 className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md border ${getStatusStyles(order.status)}`}
                              >
                                 {order.status}
                              </span>
                           </td>

                           {/* Actions */}
                           <td className="block lg:table-cell px-2 pb-2 pt-1 lg:px-5 lg:py-4 text-right align-middle">
                              {/* এই লিংকটি আপনার অর্ডার ডিটেইলস পেজে নিয়ে যাবে */}
                              <Link
                                 href={`/workspaces/admin/orders/${order._id}`}
                                 className="w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white/60 dark:bg-gray-800/80 hover:bg-white dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400 text-sm font-semibold rounded-md border border-gray-200 dark:border-gray-600 transition-all shadow-sm active:scale-95"
                              >
                                 <span>Manage</span>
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
                                       d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                    />
                                 </svg>
                              </Link>
                           </td>
                        </tr>
                     ))
                  ) : (
                     <tr className="block lg:table-row">
                        <td
                           colSpan="6"
                           className="py-12 text-center text-gray-500 dark:text-gray-400 font-medium"
                        >
                           No orders found matching your criteria.
                        </td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>
   );
}
