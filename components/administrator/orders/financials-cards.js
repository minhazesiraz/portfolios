"use client";

import {
   addDirectPayment,
   updatePaymentStatus
} from "@/app/actions/administrator/allocate-orders-acts"; // 🔴 সঠিক পাথ দিন
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function FinancialsCard({ order }) {
   const router = useRouter();
   const [isPending, startTransition] = useTransition();
   const [showAddForm, setShowAddForm] = useState(false);

   const inputClasses =
      "w-full px-3 py-2 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-700/50 rounded-md focus:ring-2 focus:ring-green-500 outline-none text-gray-900 dark:text-white text-sm";

   // 🔴 পেমেন্ট যোগ করার হ্যান্ডলার
   const handleAddPayment = async (formData) => {
      startTransition(async () => {
         const res = await addDirectPayment(order._id, formData);
         if (res.success) {
            setShowAddForm(false);
            router.refresh();
         } else alert("❌ " + res.error);
      });
   };

   // 🔴 ক্লায়েন্টের পেমেন্ট ভেরিফাই হ্যান্ডলার
   const handleVerify = (paymentId, actionType, amount) => {
      if (!confirm(`Are you sure you want to ${actionType} this payment?`))
         return;
      startTransition(async () => {
         const res = await updatePaymentStatus(
            order._id,
            paymentId,
            actionType,
            amount
         );
         if (res.success) router.refresh();
         else alert("❌ " + res.error);
      });
   };

   // সেফটি ফলব্যাক (যদি ডাটাবেসে payments না থাকে)
   //  const paymentsList = order.payments || [];
   //  const paymentsList = order.billing?.transactions || []; // 🔴 Updated variable
   const paymentsList = order.billing?.transactions || [];

   return (
      <div className="bg-green-50/50 dark:bg-green-900/10 backdrop-blur-md border border-green-200/50 dark:border-green-800/30 rounded-xl shadow-sm overflow-hidden flex flex-col max-h-[600px]">
         {/* --- 1. Master Billing Summary --- */}
         <div className="p-5 border-b border-green-200/50 dark:border-green-800/30 shrink-0">
            {/* <div className="flex justify-between items-center mb-4">
               <h3 className="text-xs font-bold text-green-800 dark:text-green-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span>💳</span> Financials
               </h3>
               <span className="text-xs font-mono bg-green-200/50 dark:bg-green-800/50 text-green-800 dark:text-green-300 px-2 py-0.5 rounded border border-green-300 dark:border-green-700/50">
                  {order.billing?.invoiceId || "DOC-Pending"}
               </span>
            </div> */}
            {/* // মেইন স্ট্যাটাস ব্যাজ (Header এর ভেতরে) */}
            <div className="flex justify-between items-center mb-4">
               <h3 className="text-xs font-bold text-green-800 dark:text-green-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span>💳</span> Financials
               </h3>
               <div className="flex items-center gap-2">
                  {/* 🔴 ডায়নামিক স্ট্যাটাস ব্যাজ */}
                  <span
                     className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                        order.billing?.status === "Paid"
                           ? "bg-green-100 text-green-700 border-green-300 dark:bg-green-900/50 dark:text-green-400"
                           : order.billing?.status === "Partial"
                             ? "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-900/50 dark:text-blue-400"
                             : "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-900/50 dark:text-amber-400"
                     }`}
                  >
                     {order.billing?.status || "Unpaid"}
                  </span>
                  <span className="text-xs font-mono bg-green-200/50 dark:bg-green-800/50 text-green-800 dark:text-green-300 px-2 py-0.5 rounded border border-green-300 dark:border-green-700/50">
                     {order.billing?.invoiceId || "DOC-Pending"}
                  </span>
               </div>
            </div>
            <div className="space-y-2.5 text-sm">
               <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Total Amount</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                     ${order.billing?.totalAmount?.toFixed(2)}
                  </span>
               </div>
               <div className="flex justify-between text-gray-600 dark:text-gray-300">
                  <span>Paid (Approved)</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">
                     ${order.billing?.paidAmount?.toFixed(2)}
                  </span>
               </div>
               <div className="flex justify-between border-t border-green-200 dark:border-green-800/50 pt-2.5 mt-2 bg-white/40 dark:bg-black/20 p-2 rounded-md">
                  <span className="font-bold text-red-600 dark:text-red-400">
                     Total Due
                  </span>
                  <span className="font-bold text-red-600 dark:text-red-400">
                     ${order.billing?.dueAmount?.toFixed(2)}
                  </span>
               </div>
            </div>
            <button
               onClick={() => setShowAddForm(!showAddForm)}
               disabled={isPending}
               className="w-full mt-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-bold transition-colors shadow-sm active:scale-95 disabled:opacity-50"
            >
               {showAddForm ? "Cancel" : "+ Log Direct Payment"}
            </button>
         </div>

         {/* --- 2. Scrollable Transactions & Forms --- */}
         <div className="p-5 overflow-y-auto hide-scroll grow space-y-4">
            {/* Direct Payment Form */}
            {showAddForm && (
               <form
                  action={handleAddPayment}
                  className="bg-white/60 dark:bg-gray-800/60 p-4 rounded-lg border border-green-200 dark:border-green-800/50 animate-in fade-in slide-in-from-top-2"
               >
                  <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-3 border-b border-gray-200 dark:border-gray-700 pb-2">
                     Record a Payment
                  </h4>
                  <div className="space-y-3">
                     <div>
                        <input
                           type="number"
                           name="amount"
                           step="0.01"
                           max={order.billing?.dueAmount}
                           placeholder="Amount (e.g., 200)"
                           required
                           className={inputClasses}
                        />
                        <p className="text-[10px] text-gray-500 mt-1">
                           Max due: ${order.billing?.dueAmount?.toFixed(2)}
                        </p>
                     </div>
                     <select name="method" required className={inputClasses}>
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Stripe / Card">Stripe / Card</option>
                        <option value="PayPal">PayPal</option>
                        <option value="bKash / Mobile">Mobile Money</option>
                        <option value="Cash">Cash</option>
                     </select>
                     <input
                        type="text"
                        name="transactionId"
                        placeholder="Transaction ID (Optional)"
                        className={inputClasses}
                     />
                     <button
                        type="submit"
                        disabled={isPending}
                        className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-bold transition-colors disabled:opacity-70"
                     >
                        {isPending ? "Saving..." : "Save Payment"}
                     </button>
                  </div>
               </form>
            )}

            {/* Transactions List */}
            <div>
               <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                  Payment History
               </h4>

               {paymentsList.length > 0 ? (
                  <div className="space-y-3">
                     {/* আমরা latest পেমেন্ট উপরে দেখানোর জন্য reverse করছি */}
                     {[...paymentsList].reverse().map((payment) => {
                        const isPendingReview =
                           payment.status === "Pending" &&
                           payment.submittedBy === "Client";

                        return (
                           <div
                              key={payment._id || payment.id}
                              className={`p-3 rounded-lg border text-sm transition-colors ${
                                 isPendingReview
                                    ? "bg-amber-50/80 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800/50"
                                    : payment.status === "Rejected"
                                      ? "bg-red-50/50 dark:bg-red-900/10 border-red-100 dark:border-red-800/30 opacity-75"
                                      : "bg-white/60 dark:bg-gray-800/40 border-gray-100 dark:border-gray-700/50"
                              }`}
                           >
                              <div className="flex justify-between items-start mb-1.5">
                                 <div>
                                    <span className="font-bold text-gray-900 dark:text-white">
                                       ${payment.amount.toFixed(2)}
                                    </span>
                                    <span className="text-[10px] ml-2 text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded font-mono uppercase">
                                       {payment.method}
                                    </span>
                                 </div>

                                 {/* Status Badge */}
                                 <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                                       payment.status === "Approved"
                                          ? "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30"
                                          : payment.status === "Rejected"
                                            ? "text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30"
                                            : "text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/30 animate-pulse"
                                    }`}
                                 >
                                    {payment.status}
                                 </span>
                              </div>

                              <p className="text-[11px] text-gray-500 dark:text-gray-400 flex justify-between items-center">
                                 <span
                                    className="truncate pr-2"
                                    title={payment.transactionId}
                                 >
                                    Ref: {payment.transactionId}
                                 </span>
                                 <span className="shrink-0">
                                    {new Date(
                                       payment.date
                                    ).toLocaleDateString()}
                                 </span>
                              </p>

                              {payment.note && (
                                 <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-1 italic border-l-2 border-gray-300 dark:border-gray-600 pl-2">
                                    "{payment.note}"
                                 </p>
                              )}

                              {/* 🔴 Client Verification Actions */}
                              {isPendingReview && (
                                 <div className="flex gap-2 mt-3 pt-3 border-t border-amber-200/50 dark:border-amber-800/30">
                                    <button
                                       onClick={() =>
                                          handleVerify(
                                             payment._id || payment.id,
                                             "Approve",
                                             payment.amount
                                          )
                                       }
                                       disabled={isPending}
                                       className="flex-1 bg-green-600 hover:bg-green-700 text-white text-[11px] font-bold py-1.5 rounded transition-colors disabled:opacity-50"
                                    >
                                       ✅ Approve
                                    </button>
                                    <button
                                       onClick={() =>
                                          handleVerify(
                                             payment._id || payment.id,
                                             "Reject",
                                             payment.amount
                                          )
                                       }
                                       disabled={isPending}
                                       className="flex-1 bg-white dark:bg-gray-800 text-red-600 border border-red-200 dark:border-red-800 text-[11px] font-bold py-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
                                    >
                                       ❌ Reject
                                    </button>
                                 </div>
                              )}
                           </div>
                        );
                     })}
                  </div>
               ) : (
                  <div className="text-center py-6 text-gray-500 dark:text-gray-400 text-[11px] border border-dashed border-green-200 dark:border-green-800/30 rounded-lg">
                     No transactions recorded yet.
                  </div>
               )}
            </div>
         </div>
      </div>
   );
}
