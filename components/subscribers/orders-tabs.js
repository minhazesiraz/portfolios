"use client";

import Image from "next/image";
import { useState } from "react";
import { FiDownloadCloud } from "react-icons/fi";
import { GrLinkNext, GrLinkPrevious } from "react-icons/gr";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { MdOutlineAddTask, MdPanoramaFishEye } from "react-icons/md";

export default function OrdersTabs({ orders }) {
   const [currentPage, setCurrentPage] = useState(1);
   const ordersPerPage = 5;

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
      if (status === "Cancelled")
         return "bg-red-100/80 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800/50";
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

   // 🔴 NEW: কাস্টম স্ট্যাটাস সর্টিং লজিক (Priority Map)
   const statusPriority = {
      Pending: 1,
      "In Progress": 2,
      Completed: 3,
      Cancelled: 4
   };

   // অর্ডারগুলোকে প্রায়োরিটি অনুযায়ী সাজানো হচ্ছে
   const sortedOrders = [...orders].sort((a, b) => {
      // যদি কোনো অজানা স্ট্যাটাস থাকে, তবে তাকে শেষে (99) পাঠাবে
      const priorityA = statusPriority[a.status] || 99;
      const priorityB = statusPriority[b.status] || 99;
      return priorityA - priorityB;
   });

   // 🔴 FIX: এখন sortedOrders থেকে ডেটা নিয়ে প্যাগিনেশন করা হচ্ছে
   const indexOfLastOrder = currentPage * ordersPerPage;
   const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
   const currentOrders = sortedOrders.slice(
      indexOfFirstOrder,
      indexOfLastOrder
   );
   const totalPages = Math.ceil(sortedOrders.length / ordersPerPage);

   const handleNextPage = () => {
      if (currentPage < totalPages) setCurrentPage(currentPage + 1);
   };

   const handlePrevPage = () => {
      if (currentPage > 1) setCurrentPage(currentPage - 1);
   };

   return (
      <div className="animate-in fade-in duration-300 space-y-8 max-w-5xl">
         <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
               Your Orders
            </h3>
            <div className="space-y-4">
               {currentOrders.map((order) => (
                  <div
                     key={order._id}
                     className="bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 p-4 shadow-sm flex flex-col md:flex-row gap-5 transition-all hover:bg-white/50 dark:hover:bg-black/40"
                  >
                     {/* 1. Service Image */}
                     <div className="shrink-0 w-full md:w-32 h-24 relative rounded-md overflow-hidden border border-white/40 dark:border-gray-700/50 shadow-sm">
                        <Image
                           src={order.service.picture}
                           alt={order.service.heading}
                           fill
                           className="object-cover"
                        />
                     </div>

                     {/* 2. Service Info & Links */}
                     <div className="grow flex flex-col justify-between">
                        <div>
                           <div className="flex justify-between items-start gap-2">
                              <div className="flex flex-row items-center gap-2">
                                 <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                                    {order.service.heading}
                                 </h4>
                                 <span className="hidden md:inline-block">
                                    {order.status === "Completed" &&
                                       !order.hasReviewed && (
                                          <button
                                             onClick={() =>
                                                (window.location.href = `?tabs=reviews&key=${order._id}`)
                                             }
                                             className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 rounded-xs hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors shadow-sm cursor-pointer"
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
                                             {/* Rate Experience */} How Did We
                                             Do?
                                          </button>
                                       )}

                                    {order.status === "Completed" &&
                                       order.hasReviewed && (
                                          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100/50 dark:bg-gray-800/30 border border-gray-200/50 dark:border-gray-700/50 rounded-xs cursor-not-allowed opacity-80 tracking-tight">
                                             <IoMdCheckmarkCircleOutline className="w-3.5 h-3.5" />
                                             Thanks for the Rating
                                          </span>
                                       )}
                                 </span>
                              </div>
                              <span
                                 className={`md:hidden px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-xs border ${getStatusStyles(order.status)}`}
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
                                 <span className="text-gray-800 dark:text-gray-200">
                                    {order._id}
                                 </span>
                              </p>
                              <span className="hidden sm:inline">•</span>
                              <p>
                                 Created On —{" "}
                                 <span className="text-gray-800 dark:text-gray-200">
                                    {formatDate(order.date)}
                                 </span>
                              </p>
                           </div>

                           <div className="grid grid-cols-2 lg:flex lg:flex-row justify-end w-full lg:w-auto border border-gray-300 dark:border-gray-700 rounded-xs overflow-hidden lg:divide-x divide-gray-300 dark:divide-gray-700">
                              <a
                                 href={`?tabs=tickets&ref=${order._id}`}
                                 className="inline-flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                              >
                                 <MdOutlineAddTask className="w-3.5 h-3.5" />
                                 {/* Oops? */} Uh Oh?
                              </a>

                              {order.service.liveLink && (
                                 <a
                                    href={order.service.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20 hover:bg-blue-100/60 dark:hover:bg-blue-900/40 transition-colors"
                                 >
                                    <MdPanoramaFishEye className="w-3.5 h-3.5" />
                                    {/* Try It Live */}
                                    {/* Try Interactive GitHub */} Wireframes
                                 </a>
                              )}

                              {order.status === "Completed" &&
                                 order.service.filesLink && (
                                    <a
                                       href={order.service.filesLink}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       className="inline-flex items-center justify-center gap-1.5 px-1.5 lg:px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-900/20 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/40 transition-colors tracking-tighter"
                                    >
                                       {/* <svg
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
                                             d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                                          />
                                       </svg> */}
                                       <FiDownloadCloud className="w-3.5 h-3.5" />
                                       Deliverables Bundle
                                       {/* Downloads */}
                                    </a>
                                 )}

                              {order.status === "Completed" &&
                                 !order.hasReviewed && (
                                    <button
                                       onClick={() =>
                                          (window.location.href = `?tabs=reviews&key=${order._id}`)
                                       }
                                       className="md:hidden inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-xs text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-900/20 hover:bg-amber-100/60 dark:hover:bg-amber-900/40 transition-colors cursor-pointer tracking-tighter"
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
                                       {/* Rate Experience */} How Did We Do?
                                    </button>
                                 )}

                              {order.status === "Completed" &&
                                 order.hasReviewed && (
                                    <span className="md:hidden inline-flex items-center justify-center gap-0.5 px-1 lg:px-3 py-2.5 rounded-xs text-xs font-medium text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/40 cursor-not-allowed tracking-tighter">
                                       <IoMdCheckmarkCircleOutline className="w-3.5 h-3.5" />
                                       Thanks for the Rating
                                    </span>
                                 )}
                           </div>
                        </div>
                     </div>

                     {/* 3. Price & Status (Desktop) */}
                     <div className="shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/40 dark:border-gray-600/50 pt-3 md:pt-0 md:pl-5 mt-2 md:mt-0 min-w-30">
                        {order.billing.total === order.billing.paid ? (
                           <div className="flex flex-row md:flex-col items-center justify-center text-left md:text-right">
                              <p className="text-md text-gray-500 dark:text-gray-400 font-medium pr-0.75">
                                 Charges —
                              </p>
                              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                 <span className="font-extrabold">৳</span>
                                 {order.billing.total
                                    .toFixed(0)
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                              </p>
                           </div>
                        ) : (
                           <div className="flex flex-row items-center justify-center text-left md:text-right tracking-tighter">
                              <p className="text-md text-gray-500 dark:text-gray-400 font-medium pr-0.75">
                                 Charges —{" "}
                              </p>
                              <p className="text-md lg:text-lg font-bold text-blue-600 dark:text-blue-400">
                                 <span className="font-extrabold">৳</span>
                                 {order.billing.total
                                    .toFixed(0)
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                              </p>
                           </div>
                        )}
                        {order.billing.total !== order.billing.paid && (
                           <div className="flex flex-row items-center justify-center text-left md:text-right tracking-tighter">
                              <span className="text-md text-gray-500 dark:text-gray-400 font-medium pr-0.75">
                                 {/* Due */}
                                 Outstanding —{" "}
                              </span>
                              <span className="text-md lg:text-lg font-bold text-red-600 dark:text-red-400">
                                 <span className="font-extrabold">৳</span>
                                 {order.billing.due
                                    .toFixed(0)
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                              </span>
                           </div>
                        )}
                        <span
                           className={`hidden md:inline-block mt-3 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-xs border ${getStatusStyles(order.status)}`}
                        >
                           {order.status}
                        </span>
                     </div>
                  </div>
               ))}
            </div>

            {/* Pagination Buttons */}
            {totalPages > 1 && (
               <div className="flex items-center justify-between pt-4 mt-6 border-t border-gray-200 dark:border-gray-700">
                  {/* <span className="text-sm text-gray-500 dark:text-gray-400">
                     Page{" "}
                     <span className="font-medium text-gray-900 dark:text-white">
                        {currentPage}
                     </span>{" "}
                     of{" "}
                     <span className="font-medium text-gray-900 dark:text-white">
                        {totalPages}
                     </span>
                  </span> */}
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                     Showing{" "}
                     <span className="font-medium text-gray-900 dark:text-white">
                        {sortedOrders.length === 0 ? 0 : indexOfFirstOrder + 1}
                     </span>{" "}
                     to{" "}
                     <span className="font-medium text-gray-900 dark:text-white">
                        {Math.min(indexOfLastOrder, sortedOrders.length)}
                     </span>{" "}
                     of{" "}
                     <span className="font-medium text-gray-900 dark:text-white">
                        {sortedOrders.length}
                     </span>{" "}
                     results
                  </span>
                  <div className="flex flex-row gap-2">
                     <button
                        onClick={handlePrevPage}
                        disabled={currentPage === 1}
                        className="px-2.5 py-2.5 text-sm font-extrabold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                     >
                        <GrLinkPrevious />
                        {/* Previous */}
                     </button>
                     <button
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages}
                        className="px-2.5 py-2.5 text-sm font-extrabold text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                     >
                        {/* Next  */}
                        <GrLinkNext />
                     </button>
                  </div>
               </div>
            )}
         </div>
      </div>
   );
}
