"use client";

import { useState } from "react";

export default function AdminOrderManagement() {
   // --- ডামি ডেটা (ব্যাকএন্ড থেকে আসবে) ---
   const users = [
      { _id: "USR-001", name: "Alice Johnson", email: "alice@example.com" },
      { _id: "USR-002", name: "John Doe", email: "john@example.com" }
   ];

   const services = [
      { _id: "SRV-1", heading: "UI/UX Design" },
      { _id: "SRV-2", heading: "Web Development" },
      { _id: "SRV-3", heading: "SEO Optimization" }
   ];

   const activeOrders = [
      { _id: "ORD-798234", customer: "Alice Johnson", due: 450.0 },
      { _id: "ORD-349857", customer: "John Doe", due: 850.0 }
   ];

   // লোডিং স্টেট
   const [isAssigningOrder, setIsAssigningOrder] = useState(false);
   const [isRecordingPayment, setIsRecordingPayment] = useState(false);

   // রিইউজেবল ইনপুট স্টাইল (truncate অ্যাড করা হয়েছে যাতে লম্বা টেক্সট লেআউট না ভাঙে)
   const inputClasses =
      "w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 truncate";
   const labelClasses =
      "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5";

   // হ্যান্ডলার
   const handleAssignOrder = (e) => {
      e.preventDefault();
      setIsAssigningOrder(true);
      setTimeout(() => {
         setIsAssigningOrder(false);
         alert("Order assigned successfully!");
         e.target.reset();
      }, 1500);
   };

   const handleRecordPayment = (e) => {
      e.preventDefault();
      setIsRecordingPayment(true);
      setTimeout(() => {
         setIsRecordingPayment(false);
         alert("Transaction recorded successfully!");
         e.target.reset();
      }, 1500);
   };

   return (
      // ফিক্স: p-4 sm:p-6 যুক্ত করা হয়েছে যাতে স্ক্রিনের এজে লেগে না যায়
      <div className="animate-in fade-in duration-300 max-w-7xl mx-auto space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
         {/* Page Header */}
         <div className="mb-4 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
               Admin: Order & Billing Management
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
               Assign orders and update manual payment transactions for your
               clients.
            </p>
         </div>

         {/* Grid Layout: পিসিতে ২ কলাম, মোবাইলে ১ কলাম */}
         <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* ========================================== */}
            {/* 1. ASSIGN NEW ORDER FORM                   */}
            {/* ========================================== */}
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md shadow-lg p-5 sm:p-8 flex flex-col h-full">
               <div className="mb-6 border-b border-white/40 dark:border-gray-700/50 pb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                     📝 Assign New Order
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                     Create an order and assign it to a customer.
                  </p>
               </div>

               <form
                  onSubmit={handleAssignOrder}
                  className="space-y-5 flex-grow flex flex-col justify-between"
               >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                     {/* Select Customer */}
                     <div className="sm:col-span-2">
                        <label className={labelClasses}>
                           Select Customer{" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <select required className={inputClasses}>
                           <option value="">-- Choose a Customer --</option>
                           {users.map((u) => (
                              <option key={u._id} value={u._id}>
                                 {u.name} ({u.email})
                              </option>
                           ))}
                        </select>
                     </div>

                     {/* Select Service */}
                     <div className="sm:col-span-2">
                        <label className={labelClasses}>
                           Select Service{" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <select required className={inputClasses}>
                           <option value="">-- Choose a Service --</option>
                           {services.map((s) => (
                              <option key={s._id} value={s._id}>
                                 {s.heading}
                              </option>
                           ))}
                        </select>
                     </div>

                     {/* Payable Amount */}
                     <div>
                        <label className={labelClasses}>
                           Payable Amount ($){" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <input
                           type="number"
                           step="0.01"
                           required
                           placeholder="e.g. 450.00"
                           className={inputClasses}
                        />
                     </div>

                     {/* Initial Status */}
                     <div>
                        <label className={labelClasses}>Initial Status</label>
                        <select className={inputClasses}>
                           <option value="Pending">Pending</option>
                           <option value="In Progress">In Progress</option>
                           <option value="Completed">Completed</option>
                        </select>
                     </div>

                     {/* Live Link (Optional) */}
                     <div className="sm:col-span-2">
                        <label className={labelClasses}>
                           Live Project Link (Optional)
                        </label>
                        <input
                           type="url"
                           placeholder="e.g. https://www.minhazesiraz.com/"
                           className={inputClasses}
                        />
                     </div>
                  </div>

                  {/* ফিক্স: মোবাইলে w-full, পিসিতে sm:w-auto */}
                  <div className="pt-6 mt-auto flex justify-end">
                     <button
                        type="submit"
                        disabled={isAssigningOrder}
                        className="w-full sm:w-auto justify-center bg-blue-600/90 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium shadow-md transition-all active:scale-95 disabled:opacity-70 flex items-center gap-2 border border-blue-500/50"
                     >
                        {isAssigningOrder ? "Assigning..." : "Assign Order"}
                     </button>
                  </div>
               </form>
            </div>

            {/* ========================================== */}
            {/* 2. RECORD PAYMENT TRANSACTION              */}
            {/* ========================================== */}
            <div className="bg-green-50/40 dark:bg-green-900/10 backdrop-blur-md border border-green-200/50 dark:border-green-800/30 rounded-md shadow-lg p-5 sm:p-8 flex flex-col h-full">
               <div className="mb-6 border-b border-green-200/50 dark:border-green-800/30 pb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-green-800 dark:text-green-400 flex items-center gap-2">
                     💰 Record Payment
                  </h3>
                  <p className="text-xs sm:text-sm text-green-700/80 dark:text-green-300/80 mt-1">
                     Add a manual transaction receipt to an order.
                  </p>
               </div>

               <form
                  onSubmit={handleRecordPayment}
                  className="space-y-5 flex-grow flex flex-col justify-between"
               >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                     {/* Select Order */}
                     <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-green-800 dark:text-green-300 mb-1.5">
                           Select Active Order{" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <select
                           required
                           className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-gray-100 truncate"
                        >
                           <option value="">-- Choose an Order --</option>
                           {activeOrders.map((o) => (
                              <option key={o._id} value={o._id}>
                                 {o._id} - {o.customer} (Due: ${o.due})
                              </option>
                           ))}
                        </select>
                     </div>

                     {/* Payment Method */}
                     <div>
                        <label className="block text-sm font-medium text-green-800 dark:text-green-300 mb-1.5">
                           Payment Method{" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <select
                           required
                           className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-gray-100 truncate"
                        >
                           <option value="Bank Transfer">Bank Transfer</option>
                           <option value="bKash">bKash</option>
                           <option value="Nagad">Nagad</option>
                           <option value="Cash">Cash / Offline</option>
                        </select>
                     </div>

                     {/* Amount Paid */}
                     <div>
                        <label className="block text-sm font-medium text-green-800 dark:text-green-300 mb-1.5">
                           Amount Paid ($){" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <input
                           type="number"
                           step="0.01"
                           required
                           placeholder="e.g. 450.00"
                           className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500"
                        />
                     </div>

                     {/* Transaction ID */}
                     <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-green-800 dark:text-green-300 mb-1.5">
                           Transaction ID / Reference{" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <input
                           type="text"
                           required
                           placeholder="e.g. TXN-987654ABCD"
                           className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 font-mono"
                        />
                     </div>

                     {/* Payment Status */}
                     <div>
                        <label className="block text-sm font-medium text-green-800 dark:text-green-300 mb-1.5">
                           Payment Status
                        </label>
                        <select className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-gray-100 truncate">
                           <option value="Verified">Verified</option>
                           <option value="Pending">
                              Pending (Awaiting Check)
                           </option>
                        </select>
                     </div>

                     {/* Date */}
                     <div>
                        <label className="block text-sm font-medium text-green-800 dark:text-green-300 mb-1.5">
                           Payment Date
                        </label>
                        <input
                           type="date"
                           defaultValue={new Date().toISOString().split("T")[0]}
                           className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-gray-100"
                        />
                     </div>
                  </div>

                  {/* ফিক্স: মোবাইলে w-full, পিসিতে sm:w-auto */}
                  <div className="pt-6 mt-auto flex justify-end">
                     <button
                        type="submit"
                        disabled={isRecordingPayment}
                        className="w-full sm:w-auto justify-center bg-green-600/90 hover:bg-green-700 text-white px-8 py-3 rounded-md font-medium shadow-md transition-all active:scale-95 disabled:opacity-70 flex items-center gap-2 border border-green-500/50"
                     >
                        {isRecordingPayment ? "Saving..." : "Record Payment"}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      </div>
   );
}
