"use client";

import {
   sendPaymentReminder,
   sendReviewReminder
} from "@/app/actions/administrator/allocate-orders-acts";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CustomSelect from "../allocate-orders/dropdowns-options";

export default function AllOrdersTracking({ orders: initialOrders }) {
   const [orders, setOrders] = useState(initialOrders || []);
   const [searchTerm, setSearchTerm] = useState("");
   const [statusFilter, setStatusFilter] = useState("In Progress");

   const statusOptions = [
      { label: "All Orders", value: "All Orders", dotColor: "bg-gray-500" },
      // 🔴 এখানে textColor যুক্ত করা হয়েছে
      {
         label: "Pending",
         value: "Pending",
         dotColor: "bg-red-500",
         textColor: "text-red-600 dark:text-red-400"
      },
      {
         label: "In Progress",
         value: "In Progress",
         dotColor: "bg-blue-500",
         textColor: "text-blue-600 dark:text-blue-400"
      },
      {
         label: "Completed",
         value: "Completed",
         dotColor: "bg-green-500",
         textColor: "text-green-600 dark:text-green-400"
      },
      {
         label: "Canceled",
         value: "Canceled",
         dotColor: "bg-gray-500",
         textColor: "text-gray-500"
      }
   ];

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
            statusFilter === "All Orders" || order.status === statusFilter;

         // 🔴 ১. চেক করুন ডাটা ঠিকমতো আসছে কি না
         //  console.log("Full Order Data:", order);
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
      if (!dateStr) return "N/A";
      return new Date(dateStr).toLocaleDateString(undefined, {
         year: "numeric",
         month: "short",
         day: "numeric"
      });
   };

   //  const handleSendReminder = async (orderId, customerEmail, type) => {
   //     const msgType =
   //        type === "payment"
   //           ? "Payment Invoice/Reminder"
   //           : "Feedback/Review Reminder";

   //     if (!confirm(`Send ${msgType} email to ${customerEmail}?`)) return;

   //     try {
   //        if (type === "payment") {
   //           // Call the Server Action
   //           const res = await sendPaymentReminder(orderId, customerEmail);

   //           if (res.success) {
   //              alert(`✅ ${msgType} successfully sent to ${customerEmail}`);
   //           } else {
   //              alert(`❌ ${res.error}`);
   //           }
   //        } else if (type === "review") {
   //           // We will add the review logic here next!
   //           alert("Review logic coming soon!");
   //        }
   //     } catch (error) {
   //        console.error("Reminder Error:", error);
   //        alert(`❌ Failed to send ${type} reminder.`);
   //     }
   //  };

   // --- ইমেইল রিমাইন্ডার পাঠানোর লজিক ---
   const handleSendReminder = async (orderId, customerEmail, type) => {
      const msgType =
         type === "payment"
            ? "Payment Invoice/Reminder"
            : "Feedback/Review Reminder";

      if (!confirm(`Send ${msgType} email to ${customerEmail}?`)) return;

      try {
         let res;

         if (type === "payment") {
            // পেমেন্ট সার্ভার অ্যাকশন কল
            res = await sendPaymentReminder(orderId, customerEmail);
         } else if (type === "review") {
            // 🔴 নতুন রিভিউ সার্ভার অ্যাকশন কল
            res = await sendReviewReminder(orderId, customerEmail);
         }

         // রেসপন্স চেক করা
         if (res && res.success) {
            alert(`✅ ${msgType} successfully sent to ${customerEmail}`);
         } else {
            alert(`❌ ${res?.error || "Unknown error occurred"}`);
         }
      } catch (error) {
         console.error("Reminder Error:", error);
         alert(`❌ Failed to send ${type} reminder.`);
      }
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
      <div className="animate-in fade-in duration-300 max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 pt-12 sm:p-6 lg:p-8">
         {/* --- 1. Header & Summary Stats --- */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Orders & Workflow
               </h2>
               <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
                  Coordinate work progress, deadlines, and tickets.
               </p>
            </div>
            <Link
               href="/workspaces/allocate-orders"
               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xs text-sm font-medium transition-colors shadow-sm active:scale-95 flex items-center gap-2"
            >
               <span>+</span> Allocate Orders
            </Link>
         </div>

         {/* Stats Grid */}
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-xs p-5 shadow-sm">
               <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Ongoing Projects
               </p>
               <h4 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mt-1">
                  {activeOrdersCount}
               </h4>
            </div>
            <div className="bg-red-50/50 dark:bg-red-900/10 backdrop-blur-md border border-red-200/50 dark:border-red-800/30 rounded-xs p-5 shadow-sm">
               <p className="text-xs font-bold text-red-600/80 dark:text-red-400/80 uppercase tracking-wider flex items-center gap-1.5">
                  Awaiting Response{" "}
                  <span className="relative flex h-2 w-2">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
               </p>
               <h4 className="text-2xl font-bold text-red-700 dark:text-red-400 mt-1">
                  {totalOpenTickets} Tickets
               </h4>
            </div>
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-xs p-5 shadow-sm">
               <p className="text-xs font-bold text-green-600/80 dark:text-green-400/80 uppercase tracking-wider">
                  Lifetime Revenue
               </p>
               <h4 className="text-2xl font-bold text-green-700 dark:text-green-400 mt-1">
                  €{totalRevenue.toFixed(2)}
               </h4>
            </div>
            <div className="bg-amber-50/50 dark:bg-amber-900/10 backdrop-blur-md border border-amber-200/50 dark:border-amber-800/30 rounded-xs p-5 shadow-sm">
               <p className="text-xs font-bold text-amber-600/80 dark:text-amber-400/80 uppercase tracking-wider">
                  Pending Dues
               </p>
               <h4 className="text-2xl font-bold text-amber-700 dark:text-amber-400 mt-1">
                  €{totalDue.toFixed(2)}
               </h4>
            </div>
         </div>

         {/* --- 2. Toolbar: Search & Filter --- */}
         {/* --- 2. Toolbar: Search & Filter (Unified Design) --- */}
         <div className="relative z-20 w-full mb-6">
            {/* Main Wrapper: পুরোটা একসাথে রাখার জন্য */}
            <div className="flex flex-col sm:flex-row items-stretch w-full rounded-xs border border-gray-300 dark:border-gray-700 shadow-lg bg-white/30 dark:bg-[#1a1f2e]/20 backdrop-blur-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
               {/* 1. Left: Custom Select (Dropdown) */}
               {/* ডান পাশে শুধু একটি বর্ডার (border-r) দেওয়া হয়েছে আলাদা বোঝানোর জন্য */}
               {/* মেইন ডিজাইনে CustomSelect কল করার সময় */}
               <div className="relative z-50 w-full sm:w-auto min-w-50 border-b sm:border-b-0 sm:border-r border-gray-300 dark:border-gray-700 flex items-center">
                  <CustomSelect
                     name="status"
                     value={statusFilter}
                     onChange={(val) => setStatusFilter(val)}
                     options={statusOptions}
                     placeholder="–– Choose from the options below"
                     // 🔴 FIX: এখান থেকে আপনি ইচ্ছেমতো স্টাইল পাঠাতে পারবেন!
                     // আগের Unified Search Bar এর জন্য ব্যাকগ্রাউন্ড এবং বর্ডার সরাতে এটি ব্যবহার করুন:
                     className="bg-transparent border-none rounded-t-xs sm:rounded-tl-xs sm:rounded-bl-xs sm:rounded-tr-none"

                     // অথবা আপনি যদি অন্য কোথাও রাউন্ডেড করতে চান:
                     // className="rounded-s-md rounded-r-lg bg-red-50 border-red-200"
                  />
               </div>

               {/* 2. Middle: Search Input */}
               <div className="relative flex-1 flex items-center bg-transparent">
                  <input
                     type="text"
                     placeholder="Enter PO details or name..."
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     // bg-transparent এবং border-none দেওয়া হয়েছে যাতে ভেতরের কোনো বর্ডার না থাকে
                     className="w-full px-4 py-3 bg-transparent border-none focus:ring-0 outline-none text-gray-900 dark:text-white placeholder-gray-500 text-sm"
                  />
               </div>

               {/* 3. Right: Search Button */}
               <button className="w-full sm:w-auto bg-[#2970ff] hover:bg-blue-600 text-white px-6 py-3 text-sm font-semibold flex justify-center items-center gap-2 rounded-b-xs sm:rounded-r-xs sm:rounded-l-none transition-colors shrink-0">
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
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                     />
                  </svg>
                  Locate Orders
               </button>
            </div>
         </div>

         {/* --- 3. Responsive Orders Table --- */}
         <div className="w-full rounded-xs border border-white/50 dark:border-gray-600/50 shadow-sm bg-white/40 dark:bg-black/30 backdrop-blur-sm z-0">
            <table className="w-full text-sm text-left border-collapse">
               {/* Desktop Header */}
               <thead className="hidden lg:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border-b border-white/50 dark:border-gray-600/50 tracking-wider">
                  <tr>
                     <th className="px-6 py-4 font-semibold">
                        Orders & Accounts
                     </th>
                     <th className="px-6 py-4 font-semibold w-1/4">
                        Progress & Deadline
                     </th>
                     <th className="px-6 py-4 font-semibold">Financials</th>
                     <th className="px-6 py-4 font-semibold">Status</th>
                     <th className="px-6 py-4 font-semibold text-right">
                        Activities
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

                        // ... প্রগ্রেস ক্যালকুলেশন লজিকের নিচে ...
                        // const openTickets = Number(order.activeTickets) || 0;
                        const dueAmount =
                           order.billing?.due || order.billing?.dueAmount || 0;

                        // 🔴 Button Rendering Conditions
                        const showReviewReminder =
                           order.status === "Completed" && !order.hasReviewed;
                        const showPaymentReminder =
                           order.status === "Pending" ||
                           (order.status === "In Progress" && dueAmount > 0);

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
                                    {/* ✃ Due Date  */}
                                    ───{" "}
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
                                          {/* Paid in Full */}
                                          {/* Paid Off */}
                                          Balance Paid
                                       </p>
                                    )}
                                 </div>
                              </td>

                              {/* 4. Health / Status (Tickets & Reviews) */}
                              <td className="block lg:table-cell px-2 py-3 lg:px-6 lg:py-5 align-top">
                                 <div className="flex flex-wrap lg:flex-col gap-2 items-start">
                                    {/* Status Badge */}
                                    <span
                                       className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-xs border ${getStatusStyles(order.status)}`}
                                    >
                                       {order.status}
                                    </span>

                                    {/* Ticket Alert */}
                                    {openTickets > 0 ? (
                                       <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-100/80 dark:bg-red-900/30 px-2 py-1 rounded-xs border border-red-200 dark:border-red-800/50 animate-pulse">
                                          ⚠︎ {openTickets} Pending Ticket(s)
                                       </span>
                                    ) : (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-100/50 dark:bg-gray-800/50 px-2 py-1 rounded-xs border border-gray-200/50 dark:border-gray-700/50">
                                          ꪜ Nothing Pending
                                       </span>
                                    )}

                                    {/* Review Indicator */}
                                    {order.hasReviewed ? (
                                       <span className="flex items-center gap-1 text-[11px] font-bold text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-xs border border-yellow-200 dark:border-yellow-800/30">
                                          ⋆˙⟡ With Ratings
                                       </span>
                                    ) : order.status === "Completed" ? (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-xs border border-gray-200 dark:border-gray-700">
                                          ⚠︎ Pending Ratings
                                       </span>
                                    ) : (
                                       <span className="flex items-center gap-1 text-[11px] font-medium text-gray-400 dark:text-gray-500">
                                          — Underway
                                       </span>
                                    )}
                                 </div>
                              </td>

                              {/* 5. Actions */}
                              {/* <td className="block lg:table-cell px-2 pt-3 pb-2 lg:px-6 lg:py-5 text-right align-middle mt-2 lg:mt-0 border-t border-white/20 dark:border-gray-700/30 lg:border-none">
                                 <Link
                                    href={`/workspaces/orders/${order._id}`}
                                    className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/80 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-700 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-xs border border-gray-200 dark:border-gray-600 transition-all shadow-sm active:scale-95"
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
                                    <CiLocationArrow1 />
                                 </Link>
                              </td> */}
                              {/* 5. Actions (Responsive Group Buttons) */}
                              {/* 5. Actions (Responsive Group Buttons) */}
                              {/* 5. Actions (Responsive Group Buttons) */}
                              <td className="block lg:table-cell px-2 pt-4 pb-2 lg:px-6 lg:py-5 text-right align-middle mt-2 lg:mt-0 border-t border-white/20 dark:border-gray-700/30 lg:border-none">
                                 {/* Button Group Container */}
                                 <div className="flex flex-row lg:flex-col justify-end w-full lg:w-auto border border-gray-300 dark:border-gray-700 rounded-md overflow-hidden divide-x lg:divide-x-0 lg:divide-y divide-gray-300 dark:divide-gray-700">
                                    {/* 1. Primary Button: Configure / Manage (Always Visible) */}
                                    <Link
                                       href={`/workspaces/admin/orders/${order._id}`}
                                       className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold bg-white dark:bg-[#1a1f2e] text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors"
                                    >
                                       <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          strokeWidth={2}
                                          stroke="currentColor"
                                          className="w-4 h-4 shrink-0"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z"
                                          />
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                          />
                                       </svg>
                                       Manage
                                    </Link>

                                    {/* 2. Review Reminder Button */}
                                    {showReviewReminder && (
                                       <button
                                          onClick={() =>
                                             handleSendReminder(
                                                order._id,
                                                order.customer?.email,
                                                "review"
                                             )
                                          }
                                          // 🔴 Hover Color: Purple (বেগুনি)
                                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold bg-white dark:bg-[#1a1f2e] text-gray-800 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 transition-colors"
                                       >
                                          <svg
                                             xmlns="http://www.w3.org/2000/svg"
                                             fill="none"
                                             viewBox="0 0 24 24"
                                             strokeWidth={2}
                                             stroke="currentColor"
                                             className="w-4 h-4 shrink-0"
                                          >
                                             <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                                             />
                                          </svg>
                                          Ask Review
                                       </button>
                                    )}

                                    {/* 3. Payment Reminder Button */}
                                    {showPaymentReminder && (
                                       <button
                                          onClick={() =>
                                             handleSendReminder(
                                                order._id,
                                                order.customer?.email,
                                                "payment"
                                             )
                                          }
                                          // 🔴 Hover Color: Amber/Orange (কমলা)
                                          className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold bg-white dark:bg-[#1a1f2e] text-gray-800 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-600 transition-colors"
                                       >
                                          <svg
                                             xmlns="http://www.w3.org/2000/svg"
                                             fill="none"
                                             viewBox="0 0 24 24"
                                             strokeWidth={2}
                                             stroke="currentColor"
                                             className="w-4 h-4 shrink-0"
                                          >
                                             <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V4.245c0-.754-.726-1.294-1.453-1.096a60.07 60.07 0 01-15.797 2.101v13.5zM15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                             />
                                             <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M19.5 5.25v13.5m-3-13.5v13.5"
                                             />
                                          </svg>
                                          Ask Pay
                                       </button>
                                    )}
                                 </div>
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
                              <span className="text-4xl mb-2">ⓘ</span>
                              No orders found.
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
