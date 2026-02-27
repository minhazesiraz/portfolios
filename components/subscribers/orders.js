// export default function Orders() {
//    return (
//       <div className="animate-in fade-in duration-300 h-full flex flex-col justify-center">
//          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
//             {/* Order History */} Your Orders
//          </h3>
//          <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white/30 dark:bg-black/20 backdrop-blur-sm rounded-md border border-dashed border-gray-400/50 dark:border-gray-600/50">
//             <span className="text-4xl mb-3">📦</span>
//             <p className="text-gray-700 dark:text-gray-300 font-medium">
//                You haven&apos;t submitted any orders yet.
//             </p>
//          </div>
//       </div>
//    );
// }

// "use client";

// import Image from "next/image";

// export default function OrdersAndBilling() {
//    // --- ডামি ডেটা (ব্যাকএন্ড থেকে আসবে) ---
//    const financialSummary = {
//       totalBilled: 1300.0,
//       totalPaid: 850.0,
//       totalDue: 450.0
//    };

//    const transactions = [
//       {
//          id: "TXN-987654",
//          date: "2026-02-15",
//          method: "Bank Transfer",
//          amount: "$850.00",
//          status: "Verified"
//       },
//       {
//          id: "TXN-123456",
//          date: "2026-02-24",
//          method: "bKash",
//          amount: "$450.00",
//          status: "Pending"
//       }
//    ];

//    const orders = [
//       {
//          _id: "ORD-798234",
//          service: {
//             heading: "UI/UX Design",
//             shortDesc:
//                "Designing intuitive, engaging interfaces that prioritize user needs and aesthetics.",
//             picture: "https://i.ibb.co.com/Dg9HzCx7/ui-ux-design.jpg"
//          },
//          billing: { amount: "$450.00", date: "2026-02-24" },
//          status: "In Progress"
//       },
//       {
//          _id: "ORD-349857",
//          service: {
//             heading: "Web Development",
//             shortDesc:
//                "Building responsive, fast, and scalable web applications from scratch.",
//             picture:
//                "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=200&q=80",
//             liveLink: "https://www.minhazesiraz.com/"
//          },
//          billing: { amount: "$850.00", date: "2026-01-15" },
//          status: "Completed"
//       }
//    ];

//    // হেল্পার ফাংশন
//    const formatDate = (dateStr) =>
//       new Date(dateStr).toLocaleDateString(undefined, {
//          year: "numeric",
//          month: "short",
//          day: "numeric"
//       });
//    const getStatusStyles = (status) => {
//       if (status === "Completed" || status === "Verified")
//          return "bg-green-100/80 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
//       if (status === "In Progress")
//          return "bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50";
//       return "bg-amber-100/80 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50";
//    };

//    return (
//       <div className="animate-in fade-in duration-300 space-y-8 max-w-5xl">
//          {/* ========================================== */}
//          {/* 1. FINANCIAL SUMMARY CARDS                 */}
//          {/* ========================================== */}
//          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             {/* Total Billed */}
//             <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm text-center sm:text-left transition-all hover:bg-white/50 dark:hover:bg-black/40">
//                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   Total Payable
//                </p>
//                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
//                   ${financialSummary.totalBilled.toFixed(2)}
//                </h4>
//             </div>

//             {/* Total Paid */}
//             <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm text-center sm:text-left transition-all hover:bg-white/50 dark:hover:bg-black/40">
//                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   Total Paid
//                </p>
//                <h4 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
//                   ${financialSummary.totalPaid.toFixed(2)}
//                </h4>
//             </div>

//             {/* Total Due */}
//             <div className="bg-red-50/50 dark:bg-red-900/10 backdrop-blur-sm border border-red-200/50 dark:border-red-800/30 rounded-md p-5 shadow-sm text-center sm:text-left transition-all">
//                <p className="text-sm font-medium text-red-600/80 dark:text-red-400/80 uppercase tracking-wider">
//                   Due Amount
//                </p>
//                <h4 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
//                   ${financialSummary.totalDue.toFixed(2)}
//                </h4>
//                {financialSummary.totalDue > 0 && (
//                   <button className="mt-2 w-full text-xs font-semibold bg-red-600/90 text-white py-1.5 rounded-md hover:bg-red-700 transition-all active:scale-95 shadow-sm">
//                      Pay Now
//                   </button>
//                )}
//             </div>
//          </div>

//          {/* ========================================== */}
//          {/* 2. PAYMENT INSTRUCTIONS (BANK INFO)        */}
//          {/* ========================================== */}
//          <div className="bg-blue-50/50 dark:bg-blue-900/10 backdrop-blur-sm border border-blue-200/50 dark:border-blue-800/30 rounded-md p-5 shadow-sm">
//             <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
//                🏦 Payment Information
//             </h3>
//             <div className="grid md:grid-cols-2 gap-6 text-sm">
//                <div>
//                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 border-b border-blue-200 dark:border-blue-800/50 pb-1">
//                      Bank Transfer
//                   </h4>
//                   <ul className="space-y-1 text-gray-700 dark:text-gray-300">
//                      <li>
//                         <span className="font-medium">Bank Name:</span>{" "}
//                         Dutch-Bangla Bank Ltd.
//                      </li>
//                      <li>
//                         <span className="font-medium">Account Name:</span>{" "}
//                         Minhaz E Siraz
//                      </li>
//                      <li>
//                         <span className="font-medium">Account No:</span>{" "}
//                         123.456.7890123
//                      </li>
//                      <li>
//                         <span className="font-medium">Branch:</span> Banani
//                         Branch
//                      </li>
//                   </ul>
//                </div>
//                <div>
//                   <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 border-b border-blue-200 dark:border-blue-800/50 pb-1">
//                      Mobile Banking
//                   </h4>
//                   <ul className="space-y-1 text-gray-700 dark:text-gray-300">
//                      <li>
//                         <span className="font-medium">bKash (Personal):</span>{" "}
//                         +880 1712-345678
//                      </li>
//                      <li>
//                         <span className="font-medium">Nagad (Personal):</span>{" "}
//                         +880 1712-345678
//                      </li>
//                      <li className="mt-2 text-xs italic text-gray-500 dark:text-gray-400">
//                         * Please use your Order ID as the reference.
//                      </li>
//                   </ul>
//                </div>
//             </div>
//          </div>

//          {/* ========================================== */}
//          {/* 3. TRANSACTION HISTORY                     */}
//          {/* ========================================== */}
//          <div className="mt-10 mb-8">
//             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
//                Transaction History
//             </h3>

//             <div className="w-full">
//                {/* On Desktop (md and up): Displays as a standard table
//          On Mobile (below md): Hides the table header and stacks the rows into cards
//       */}
//                <table className="w-full text-sm text-left border-collapse">
//                   {/* Desktop Table Header */}
//                   <thead className="hidden md:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border border-white/50 dark:border-gray-600/50 rounded-t-md">
//                      <tr>
//                         <th className="px-5 py-4 font-semibold rounded-tl-md">
//                            Date
//                         </th>
//                         <th className="px-5 py-4 font-semibold">
//                            Transaction ID
//                         </th>
//                         <th className="px-5 py-4 font-semibold">Method</th>
//                         <th className="px-5 py-4 font-semibold">Amount</th>
//                         <th className="px-5 py-4 font-semibold text-right rounded-tr-md">
//                            Status
//                         </th>
//                      </tr>
//                   </thead>

//                   {/* Table Body (Responsive) */}
//                   <tbody className="block md:table-row-group">
//                      {transactions.map((txn, idx) => (
//                         <tr
//                            key={idx}
//                            className="block md:table-row mb-4 md:mb-0 bg-white/40 dark:bg-black/30 backdrop-blur-sm md:bg-transparent md:dark:bg-transparent border border-white/50 dark:border-gray-600/50 md:border-t-0 md:border-x-white/50 md:dark:border-x-gray-600/50 md:border-b-white/20 md:dark:border-b-gray-700/30 rounded-md md:rounded-none p-4 md:p-0 hover:bg-white/60 dark:hover:bg-black/40 transition-colors"
//                         >
//                            {/* Date Cell */}
//                            <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
//                               <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
//                                  Date:
//                               </span>
//                               <span className="text-gray-900 dark:text-gray-300 font-medium md:font-normal">
//                                  {formatDate(txn.date)}
//                               </span>
//                            </td>

//                            {/* Transaction ID Cell */}
//                            <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
//                               <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
//                                  Txn ID:
//                               </span>
//                               <span className="font-medium text-gray-900 dark:text-white font-mono text-xs md:text-sm bg-gray-100 dark:bg-gray-800 md:bg-transparent md:dark:bg-transparent px-1.5 py-0.5 rounded md:p-0">
//                                  {txn.id}
//                               </span>
//                            </td>

//                            {/* Method Cell */}
//                            <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
//                               <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
//                                  Method:
//                               </span>
//                               <span className="text-gray-700 dark:text-gray-300">
//                                  {txn.method}
//                               </span>
//                            </td>

//                            {/* Amount Cell */}
//                            <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
//                               <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
//                                  Amount:
//                               </span>
//                               <span className="font-bold text-gray-900 dark:text-white">
//                                  {txn.amount}
//                               </span>
//                            </td>

//                            {/* Status Cell */}
//                            <td className="flex justify-between md:table-cell px-2 py-2 md:px-5 md:py-4 text-left md:text-right mt-1 md:mt-0">
//                               <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 self-center">
//                                  Status:
//                               </span>
//                               <span
//                                  className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(txn.status)}`}
//                               >
//                                  {txn.status}
//                               </span>
//                            </td>
//                         </tr>
//                      ))}
//                   </tbody>
//                </table>
//             </div>
//          </div>

//          {/* ========================================== */}
//          {/* 4. YOUR ORDERS                             */}
//          {/* ========================================== */}
//          <div className="mt-10">
//             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
//                Your Orders
//             </h3>

//             <div className="space-y-4">
//                {orders.map((order) => (
//                   <div
//                      key={order._id}
//                      className="bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 p-4 shadow-sm flex flex-col md:flex-row gap-5 transition-all hover:bg-white/50 dark:hover:bg-black/40"
//                   >
//                      {/* 1. Service Image */}
//                      <div className="flex-shrink-0 w-full md:w-32 h-24 relative rounded-md overflow-hidden border border-white/40 dark:border-gray-700/50 shadow-sm">
//                         <Image
//                            src={order.service.picture}
//                            alt={order.service.heading}
//                            fill
//                            className="object-cover"
//                         />
//                      </div>

//                      {/* 2. Service Info, Billing & Live Link */}
//                      <div className="flex-grow flex flex-col justify-between">
//                         <div>
//                            <div className="flex justify-between items-start gap-2">
//                               <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
//                                  {order.service.heading}
//                               </h4>
//                               {/* Mobile Status Badge */}
//                               <span
//                                  className={`md:hidden px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(order.status)}`}
//                               >
//                                  {order.status}
//                               </span>
//                            </div>
//                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
//                               {order.service.shortDesc}
//                            </p>
//                         </div>

//                         {/* Billing Info & Live Link Container */}
//                         <div className="flex flex-wrap items-center justify-between gap-4 mt-3">
//                            {/* Order ID and Date */}
//                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-500 dark:text-gray-400">
//                               <p>
//                                  Order ID:{" "}
//                                  <span className="text-gray-800 dark:text-gray-200">
//                                     {order._id}
//                                  </span>
//                               </p>
//                               <span className="hidden sm:inline">•</span>
//                               <p>
//                                  Date:{" "}
//                                  <span className="text-gray-800 dark:text-gray-200">
//                                     {formatDate(order.billing.date)}
//                                  </span>
//                               </p>
//                            </div>

//                            {/* 🔴 NEW: Live Link Button (Rendered only if liveLink exists) */}
//                            {order.service.liveLink && (
//                               <a
//                                  href={order.service.liveLink}
//                                  target="_blank"
//                                  rel="noopener noreferrer"
//                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50/80 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors shadow-sm"
//                               >
//                                  <svg
//                                     xmlns="http://www.w3.org/2000/svg"
//                                     fill="none"
//                                     viewBox="0 0 24 24"
//                                     strokeWidth={2}
//                                     stroke="currentColor"
//                                     className="w-3.5 h-3.5"
//                                  >
//                                     <path
//                                        strokeLinecap="round"
//                                        strokeLinejoin="round"
//                                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
//                                     />
//                                  </svg>
//                                  View Live Project
//                               </a>
//                            )}
//                         </div>
//                      </div>

//                      {/* 3. Price & Status (Desktop) */}
//                      <div className="flex-shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/40 dark:border-gray-600/50 pt-3 md:pt-0 md:pl-5 mt-2 md:mt-0 min-w-[120px]">
//                         <div className="text-left md:text-right">
//                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
//                               Payable Amount
//                            </p>
//                            <p className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-0.5">
//                               {order.billing.amount}
//                            </p>
//                         </div>
//                         {/* Desktop Status Badge */}
//                         <span
//                            className={`hidden md:inline-block mt-3 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(order.status)}`}
//                         >
//                            {order.status}
//                         </span>
//                      </div>
//                   </div>
//                ))}
//             </div>
//          </div>
//       </div>
//    );
// }

"use client";

import Image from "next/image";
import { useState } from "react";

export default function OrdersAndBilling({ orders }) {
   // সর্টিং ট্র্যাক করার জন্য নতুন স্টেট ("default", "asc" বা "desc")
   const [sortOrder, setSortOrder] = useState("default");

   // --- ডামি ডেটা (ব্যাকএন্ড থেকে আসবে) ---
   const financialSummary = {
      totalBilled: 1300.0,
      totalPaid: 850.0,
      totalDue: 450.0
   };

   const transactions = [
      {
         id: "TXN-987654",
         date: "2026-02-15",
         method: "Bank Transfer",
         amount: "$850.00",
         status: "Verified"
      },
      {
         id: "TXN-123456",
         date: "2026-02-24",
         method: "bKash",
         amount: "$450.00",
         status: "Pending"
      },
      {
         id: "TXN-112233",
         date: "2026-02-10",
         method: "Nagad",
         amount: "$250.00",
         status: "Verified"
      }
   ];

   //  const orders = [
   //     {
   //        _id: "ORD-798234",
   //        service: {
   //           heading: "UI/UX Design",
   //           shortDesc:
   //              "Designing intuitive, engaging interfaces that prioritize user needs and aesthetics.",
   //           picture: "https://i.ibb.co.com/Dg9HzCx7/ui-ux-design.jpg"
   //        },
   //        billing: { amount: "$450.00", date: "2026-02-24" },
   //        status: "In Progress"
   //     },
   //     {
   //        _id: "ORD-349857",
   //        service: {
   //           heading: "Web Development",
   //           shortDesc:
   //              "Building responsive, fast, and scalable web applications from scratch.",
   //           picture:
   //              "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=200&q=80",
   //           liveLink: "https://www.minhazesiraz.com/",
   //           filesLink: "https://drive.google.com/...",
   //           hasReviewed: false
   //        },
   //        billing: { amount: "$850.00", date: "2026-01-15" },
   //        status: "Completed"
   //     }
   //  ];

   // --- সর্টিং লজিক (Amount এর উপর ভিত্তি করে) ---
   const sortedTransactions = [...transactions].sort((a, b) => {
      if (sortOrder === "default") return 0; // কোনো সর্ট না থাকলে অরিজিনাল সিরিয়াল

      // "$850.00" থেকে ডলার সাইন রিমুভ করে নাম্বারে কনভার্ট করা
      const valA = parseFloat(a.amount.replace(/[^0-9.-]+/g, ""));
      const valB = parseFloat(b.amount.replace(/[^0-9.-]+/g, ""));

      return sortOrder === "asc" ? valA - valB : valB - valA;
   });

   // সর্টিং টগল ফাংশন
   const handleSortToggle = () => {
      setSortOrder((prev) =>
         prev === "default" ? "asc" : prev === "asc" ? "desc" : "default"
      );
   };

   // হেল্পার ফাংশন
   const formatDate = (dateStr) =>
      new Date(dateStr).toLocaleDateString(undefined, {
         year: "numeric",
         month: "short",
         day: "numeric"
      });

   const getStatusStyles = (status) => {
      if (status === "Completed" || status === "Verified")
         return "bg-green-100/80 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
      if (status === "In Progress")
         return "bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50";
      return "bg-amber-100/80 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50";
   };

   if (!orders || orders.length === 0) {
      return (
         <div className="mt-10 text-center">
            <p className="text-gray-500">
               You haven&apos;t submitted any orders yet.
            </p>
         </div>
      );
   }

   return (
      <div className="animate-in fade-in duration-300 space-y-8 max-w-5xl">
         {/* ========================================== */}
         {/* 1. FINANCIAL SUMMARY CARDS                 */}
         {/* ========================================== */}
         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm text-center sm:text-left transition-all hover:bg-white/50 dark:hover:bg-black/40">
               <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Total Payable
               </p>
               <h4 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  ${financialSummary.totalBilled.toFixed(2)}
               </h4>
            </div>

            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm text-center sm:text-left transition-all hover:bg-white/50 dark:hover:bg-black/40">
               <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Total Paid
               </p>
               <h4 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                  ${financialSummary.totalPaid.toFixed(2)}
               </h4>
            </div>

            <div className="bg-red-50/50 dark:bg-red-900/10 backdrop-blur-sm border border-red-200/50 dark:border-red-800/30 rounded-md p-5 shadow-sm text-center sm:text-left transition-all">
               <p className="text-sm font-medium text-red-600/80 dark:text-red-400/80 uppercase tracking-wider">
                  Due Amount
               </p>
               <h4 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
                  ${financialSummary.totalDue.toFixed(2)}
               </h4>
               {financialSummary.totalDue > 0 && (
                  <button className="mt-2 w-full text-xs font-semibold bg-red-600/90 text-white py-1.5 rounded-md hover:bg-red-700 transition-all active:scale-95 shadow-sm">
                     Pay Now
                  </button>
               )}
            </div>
         </div>

         {/* ========================================== */}
         {/* 2. PAYMENT INSTRUCTIONS (BANK INFO)        */}
         {/* ========================================== */}
         <div className="bg-blue-50/50 dark:bg-blue-900/10 backdrop-blur-sm border border-blue-200/50 dark:border-blue-800/30 rounded-md p-5 shadow-sm">
            <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
               🏦 Payment Information
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
               <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 border-b border-blue-200 dark:border-blue-800/50 pb-1">
                     Bank Transfer
                  </h4>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                     <li>
                        <span className="font-medium">Bank Name:</span>{" "}
                        Dutch-Bangla Bank Ltd.
                     </li>
                     <li>
                        <span className="font-medium">Account Name:</span>{" "}
                        Minhaz E Siraz
                     </li>
                     <li>
                        <span className="font-medium">Account No:</span>{" "}
                        123.456.7890123
                     </li>
                     <li>
                        <span className="font-medium">Branch:</span> Banani
                        Branch
                     </li>
                  </ul>
               </div>
               <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 border-b border-blue-200 dark:border-blue-800/50 pb-1">
                     Mobile Banking
                  </h4>
                  <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                     <li>
                        <span className="font-medium">bKash (Personal):</span>{" "}
                        +880 1712-345678
                     </li>
                     <li>
                        <span className="font-medium">Nagad (Personal):</span>{" "}
                        +880 1712-345678
                     </li>
                     <li className="mt-2 text-xs italic text-gray-500 dark:text-gray-400">
                        * Please use your Order ID as the reference.
                     </li>
                  </ul>
               </div>
            </div>
         </div>

         {/* ========================================== */}
         {/* 3. TRANSACTION HISTORY                     */}
         {/* ========================================== */}
         <div className="mt-10 mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
               Transaction History
            </h3>

            <div className="w-full">
               <table className="w-full text-sm text-left border-collapse">
                  <thead className="hidden md:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border border-white/50 dark:border-gray-600/50 rounded-t-md">
                     <tr>
                        <th className="px-5 py-4 font-semibold rounded-tl-md">
                           Date
                        </th>
                        <th className="px-5 py-4 font-semibold">
                           Transaction ID
                        </th>
                        <th className="px-5 py-4 font-semibold">Method</th>

                        {/* 🔴 NEW: Clickable Sortable Amount Column */}
                        <th
                           className="px-5 py-4 font-semibold cursor-pointer select-none hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                           onClick={handleSortToggle}
                           title="Click to sort by amount"
                        >
                           <div className="flex items-center gap-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              Amount
                              <div className="flex flex-col text-[10px] opacity-60">
                                 <span
                                    className={
                                       sortOrder === "asc"
                                          ? "text-blue-600 dark:text-blue-400 opacity-100 font-black"
                                          : ""
                                    }
                                 >
                                    ▲
                                 </span>
                                 <span
                                    className={
                                       sortOrder === "desc"
                                          ? "text-blue-600 dark:text-blue-400 opacity-100 font-black"
                                          : "-mt-1"
                                    }
                                 >
                                    ▼
                                 </span>
                              </div>
                           </div>
                        </th>

                        <th className="px-5 py-4 font-semibold text-right rounded-tr-md">
                           Status
                        </th>
                     </tr>
                  </thead>

                  <tbody className="block md:table-row-group">
                     {/* 🔴 NEW: Mapping over sortedTransactions instead of transactions */}
                     {sortedTransactions.map((txn, idx) => (
                        <tr
                           key={idx}
                           className="block md:table-row mb-4 md:mb-0 bg-white/40 dark:bg-black/30 backdrop-blur-sm md:bg-transparent md:dark:bg-transparent border border-white/50 dark:border-gray-600/50 md:border-t-0 md:border-x-white/50 md:dark:border-x-gray-600/50 md:border-b-white/20 md:dark:border-b-gray-700/30 rounded-md md:rounded-none p-4 md:p-0 hover:bg-white/60 dark:hover:bg-black/40 transition-colors"
                        >
                           <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
                              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                 Date:
                              </span>
                              <span className="text-gray-900 dark:text-gray-300 font-medium md:font-normal">
                                 {formatDate(txn.date)}
                              </span>
                           </td>

                           <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
                              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                 Txn ID:
                              </span>
                              <span className="font-medium text-gray-900 dark:text-white font-mono text-xs md:text-sm bg-gray-100 dark:bg-gray-800 md:bg-transparent md:dark:bg-transparent px-1.5 py-0.5 rounded md:p-0">
                                 {txn.id}
                              </span>
                           </td>

                           <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
                              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                 Method:
                              </span>
                              <span className="text-gray-700 dark:text-gray-300">
                                 {txn.method}
                              </span>
                           </td>

                           <td className="block md:table-cell px-2 py-1 md:px-5 md:py-4 border-b border-gray-200/50 dark:border-gray-700/50 md:border-none">
                              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                 Amount:
                              </span>
                              <span className="font-bold text-gray-900 dark:text-white">
                                 {txn.amount}
                              </span>
                           </td>

                           <td className="flex justify-between md:table-cell px-2 py-2 md:px-5 md:py-4 text-left md:text-right mt-1 md:mt-0">
                              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400 self-center">
                                 Status:
                              </span>
                              <span
                                 className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(txn.status)}`}
                              >
                                 {txn.status}
                              </span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         {/* ========================================== */}
         {/* 4. YOUR ORDERS                             */}
         {/* ========================================== */}
         <div className="mt-10">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
               Your Orders
            </h3>
            <div className="space-y-4">
               {orders.map((order) => (
                  <div
                     key={order._id}
                     className="bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 p-4 shadow-sm flex flex-col md:flex-row gap-5 transition-all hover:bg-white/50 dark:hover:bg-black/40"
                  >
                     {/* 1. Service Image */}
                     <div className="flex-shrink-0 w-full md:w-32 h-24 relative rounded-md overflow-hidden border border-white/40 dark:border-gray-700/50 shadow-sm">
                        <Image
                           src={order.service.picture}
                           alt={order.service.heading}
                           fill
                           className="object-cover"
                        />
                     </div>

                     {/* 2. Service Info & Links */}
                     <div className="flex-grow flex flex-col justify-between">
                        <div>
                           <div className="flex justify-between items-start gap-2">
                              <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                                 {order.service.heading}
                              </h4>
                              <span
                                 className={`md:hidden px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(order.status)}`}
                              >
                                 {order.status}
                              </span>
                           </div>
                           <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                              {order.service.shortDesc}
                           </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 mt-3">
                           <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                              <p>
                                 Order ID:{" "}
                                 <span className="text-gray-800 dark:text-gray-200">
                                    {order._id}
                                 </span>
                              </p>
                              <span className="hidden sm:inline">•</span>
                              <p>
                                 Date:{" "}
                                 <span className="text-gray-800 dark:text-gray-200">
                                    {formatDate(order.billing.date)}
                                 </span>
                              </p>
                           </div>

                           {/* 🔴 Dynamic Action Buttons Group */}
                           <div className="flex flex-wrap gap-2">
                              {/* NEW: Support Tickets Button (Always available for active/past orders) */}
                              <a
                                 href={`?tabs=tickets&orderId=${order._id}`}
                                 className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-black/40 border border-gray-300/50 dark:border-gray-600/50 rounded-md hover:bg-white/80 dark:hover:bg-black/60 transition-colors shadow-sm"
                              >
                                 <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="w-3.5 h-3.5"
                                 >
                                    <path
                                       strokeLinecap="round"
                                       strokeLinejoin="round"
                                       d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z"
                                    />
                                 </svg>
                                 Support Ticket
                              </a>

                              {/* Live Link Button */}
                              {order.service.liveLink && (
                                 <a
                                    href={order.service.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50/80 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors shadow-sm"
                                 >
                                    <svg
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                       strokeWidth={2}
                                       stroke="currentColor"
                                       className="w-3.5 h-3.5"
                                    >
                                       <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                                       />
                                    </svg>
                                    View Project
                                 </a>
                              )}

                              {/* Download Files Button */}
                              {order.status === "Completed" &&
                                 order.service.filesLink && (
                                    <a
                                       href={order.service.filesLink}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-green-700 dark:text-green-300 bg-green-50/80 dark:bg-green-900/30 border border-green-200 dark:border-green-800/50 rounded-md hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors shadow-sm"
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
                                             d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                                          />
                                       </svg>
                                       Download Files
                                    </a>
                                 )}

                              {/* 🔴 NEW: Review Logic (One review per order) */}
                              {order.status === "Completed" &&
                                 !order.hasReviewed && (
                                    <button
                                       onClick={() =>
                                          (window.location.href = `?tabs=reviews&orderId=${order._id}`)
                                       }
                                       className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 rounded-md hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors shadow-sm"
                                    >
                                       <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          strokeWidth={2}
                                          stroke="currentColor"
                                          className="w-3.5 h-3.5"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385c.148.621-.531 1.115-1.071.8l-4.786-2.775a.562.562 0 00-.542 0l-4.786 2.775c-.54.315-1.219-.179-1.071-.8l1.285-5.385a.563.563 0 00-.182-.557l-4.204-3.602c-.38-.325-.178-.948.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                                          />
                                       </svg>
                                       Write Review
                                    </button>
                                 )}

                              {order.status === "Completed" &&
                                 order.hasReviewed && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100/50 dark:bg-gray-800/30 border border-gray-200/50 dark:border-gray-700/50 rounded-md cursor-not-allowed opacity-80">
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
                                             d="M4.5 12.75l6 6 9-13.5"
                                          />
                                       </svg>
                                       Review Submitted
                                    </span>
                                 )}
                           </div>
                        </div>
                     </div>

                     {/* 3. Price & Status (Desktop) */}
                     <div className="flex-shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/40 dark:border-gray-600/50 pt-3 md:pt-0 md:pl-5 mt-2 md:mt-0 min-w-[120px]">
                        <div className="text-left md:text-right">
                           <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                              Payable Amount
                           </p>
                           <p className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                              {order.billing.amount}
                           </p>
                        </div>
                        <span
                           className={`hidden md:inline-block mt-3 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(order.status)}`}
                        >
                           {order.status}
                        </span>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
   );
}
