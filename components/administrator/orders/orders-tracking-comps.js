"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FilesTabs from "./files-tabs";
import FinancialsCard from "./financials-cards";
import MetaInfoCard from "./meta-info-cards";
import MilestonesTabs from "./milestones-tabs";
import OverviewsTabs from "./overviews-tabs";
import TicketsTabs from "./tickets-tabs";

export default function SingleOrderManage({ initialData }) {
   // --- ডামি ডেটা (আপনার স্কিমা অনুযায়ী) ---
   //  const [order, setOrder] = useState({
   //     _id: "PO-798234",
   //     service: {
   //        heading: "Full-Stack Web Development",
   //        shortDesc:
   //           "Building a responsive, fast, and scalable web application using Next.js.",
   //        picture:
   //           "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
   //        liveLink: "https://www.minhazesiraz.com/"
   //     },
   //     customer: {
   //        name: "Minhaz E Siraz",
   //        email: "ghorofcode@gmail.com",
   //        avatar: "https://i.ibb.co/RTG1SGs4/minhazesiraz.png"
   //     },
   //     status: "In Progress",
   //     progress: 45,
   //     priority: "High",
   //     revisions: { allowed: 3, used: 1 },
   //     orderDate: "2026-02-01T10:00:00.000Z",
   //     estimatedDelivery: "2026-03-15T18:00:00.000Z",
   //     billing: {
   //        invoiceId: "DOC-798234",
   //        totalAmount: 1000.0,
   //        paidAmount: 500.0,
   //        dueAmount: 500.0,
   //        status: "Partial"
   //     },
   //     milestones: [
   //        {
   //           id: 1,
   //           title: "Frontend Setup",
   //           status: "Completed",
   //           date: "Feb 10, 2026"
   //        },
   //        {
   //           id: 2,
   //           title: "Backend API Integration",
   //           status: "Active",
   //           date: "Present"
   //        }
   //     ],
   //     tickets: [
   //        {
   //           id: "CASE-798234",
   //           subject: "Database Connection Issue",
   //           priority: "High",
   //           status: "Open"
   //        }
   //     ]
   //  });

   const [order, setOrder] = useState(initialData);

   // Tabs State
   const [activeTab, setActiveTab] = useState("overview"); // overview, milestones, files, tickets

   // স্টাইল ভেরিয়েবল
   const inputClasses =
      "w-full px-4 py-2 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-white text-sm";
   const labelClasses =
      "block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5";

   const formatDate = (dateStr) =>
      new Date(dateStr).toLocaleDateString(undefined, {
         year: "numeric",
         month: "short",
         day: "numeric"
      });

   return (
      <div className="animate-in fade-in duration-300 max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
         {/* --- 1. Header Area --- */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 dark:border-gray-700/50 pb-5">
            <div>
               <div className="flex items-center gap-3 mb-1">
                  <Link
                     href="/workspaces/admin/orders"
                     className="text-gray-400 hover:text-blue-500 transition-colors"
                  >
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-5 h-5"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                        />
                     </svg>
                  </Link>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                     Order {order._id}
                  </h2>
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2.5 py-1 text-xs font-bold uppercase rounded-md border border-blue-200 dark:border-blue-800/50">
                     {order.status}
                  </span>
               </div>
               <p className="text-sm text-gray-500 dark:text-gray-400 ml-8">
                  Placed on {formatDate(order.orderDate)}
               </p>
            </div>

            <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors shadow-sm active:scale-95">
               Save Changes
            </button>
         </div>

         {/* --- 2. Main Layout (Grid) --- */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* 🔴 Left Column: Main Content & Tabs (Takes 2 Columns) */}
            <div className="lg:col-span-2 space-y-6">
               {/* Tabs Navigation */}
               <div className="flex overflow-x-auto hide-scroll gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
                  {["overview", "milestones", "tickets", "files"].map((tab) => (
                     <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap capitalize ${
                           activeTab === tab
                              ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm border border-gray-200 dark:border-gray-700"
                              : "text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/50"
                        }`}
                     >
                        {tab}{" "}
                        {tab === "tickets" &&
                           order.tickets.length > 0 &&
                           `(${order.tickets.length})`}
                     </button>
                  ))}
               </div>

               {/* Tab Content: OVERVIEW */}
               {activeTab === "overview" && <OverviewsTabs order={order} />}

               {/* Tab Content: MILESTONES (Simple View) */}
               {activeTab === "milestones" && <MilestonesTabs order={order} />}

               {/* Tab Content: TICKETS */}
               {activeTab === "tickets" && <TicketsTabs order={order} />}

               {/* Tab Content: FILES (Placeholder) */}
               {activeTab === "files" && <FilesTabs order={order} />}
            </div>

            {/* 🔴 Right Column: Sidebar (Takes 1 Column) */}
            <div className="space-y-6">
               {/* Client Info Card */}
               <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 shadow-sm">
                  <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                     Customer Details
                  </h3>
                  <div className="flex items-center gap-4">
                     <Image
                        src={order.customer.avatar}
                        alt="Avatar"
                        width={50}
                        height={50}
                        className="rounded-full border-2 border-white dark:border-gray-700 shadow-sm"
                     />
                     <div>
                        <p className="font-bold text-gray-900 dark:text-white">
                           {order.customer.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                           {order.customer.email}
                        </p>
                     </div>
                  </div>
                  <button className="w-full mt-4 py-2 border border-gray-200 dark:border-gray-700 rounded-md text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                     View Full Profile
                  </button>
               </div>

               {/* Financials / Billing Card */}
               {/* <div className="bg-green-50/50 dark:bg-green-900/10 backdrop-blur-md border border-green-200/50 dark:border-green-800/30 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                     <h3 className="text-xs font-bold text-green-700 dark:text-green-400 uppercase tracking-wider">
                        Financials
                     </h3>
                     <span className="text-xs font-mono bg-green-200/50 dark:bg-green-800/50 text-green-800 dark:text-green-300 px-2 py-0.5 rounded">
                        {order.billing.invoiceId}
                     </span>
                  </div>

                  <div className="space-y-2 text-sm">
                     <div className="flex justify-between text-gray-600 dark:text-gray-300">
                        <span>Total Amount</span>
                        <span className="font-semibold text-gray-900 dark:text-white">
                           ${order.billing.totalAmount.toFixed(2)}
                        </span>
                     </div>
                     <div className="flex justify-between text-gray-600 dark:text-gray-300">
                        <span>Paid Advance</span>
                        <span className="font-semibold text-green-600 dark:text-green-400">
                           ${order.billing.paidAmount.toFixed(2)}
                        </span>
                     </div>
                     <div className="flex justify-between border-t border-green-200 dark:border-green-800/50 pt-2 mt-2">
                        <span className="font-bold text-red-600 dark:text-red-400">
                           Due Amount
                        </span>
                        <span className="font-bold text-red-600 dark:text-red-400">
                           ${order.billing.dueAmount.toFixed(2)}
                        </span>
                     </div>
                  </div>
                  <button className="w-full mt-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-bold transition-colors">
                     Update Payment
                  </button>
               </div> */}
               <FinancialsCard order={order} />

               {/* Meta Info Card */}

               {/* Meta Info (Dates & Revisions) */}
               <MetaInfoCard order={order} />
            </div>
         </div>
      </div>
   );
}
