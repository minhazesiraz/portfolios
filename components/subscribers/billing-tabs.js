"use client";

import {
   saveBillingInfo,
   submitPaymentProof
} from "@/app/actions/subscribers/billing-acts"; // 🔴 সঠিক পাথ দিন
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";

// 🔴 FIX: user প্রপস যুক্ত করা হয়েছে
export default function BillingTabs({ orders, user }) {
   const router = useRouter();
   const [isPending, startTransition] = useTransition();
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [selectedOrderTransactions, setSelectedOrderTransactions] =
      useState(null);
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
      setMounted(true);
   }, []);

   // --- ১. ডায়নামিক সামারি ক্যালকুলেশন ---
   const summary = {
      totalPaid:
         orders?.reduce((sum, order) => sum + (order.billing?.paid || 0), 0) ||
         0,
      outstanding:
         orders?.reduce((sum, order) => sum + (order.billing?.due || 0), 0) || 0
   };

   // --- ২. ডায়নামিক ইনভয়েস লিস্ট ---
   const invoices =
      orders?.map((order) => {
         const total = order.billing?.total || 0;
         const paid = order.billing?.paid || 0;
         const due = order.billing?.due || 0;

         // স্ট্যাটাস লজিক
         let status = "Unpaid";
         if (order.billing?.paymentStatus === "Pending Verification") {
            status = "Pending Verification";
         } else if (paid >= total && total > 0) {
            status = "Paid";
         } else if (paid > 0 && paid < total) {
            status = "Partial";
         }

         return {
            _id: order._id, // ডাটাবেস আপডেট করার জন্য আসল আইডি
            id:
               order.orderRef ||
               `INV-${order._id.substring(0, 6).toUpperCase()}`, // ডিসপ্লে আইডি
            transactions: order.billing?.transactions || [], // 🔴 এই লাইনটি যুক্ত করুন
            date: new Date(order.date || order.createdAt).toLocaleDateString(
               "en-US",
               {
                  year: "numeric",
                  month: "short",
                  day: "numeric"
               }
            ),
            orderRef: order.orderRef || order._id,
            serviceName: order.service?.heading || "Custom Service",
            total,
            paid,
            due,
            status
         };
      }) || [];

   // --- ৩. বিলিং স্টেট (ইউজারের ডাটাবেস থেকে আসা) ---
   const [billingInfo, setBillingInfo] = useState({
      companyName: user?.billingInfo?.companyName || "",
      taxId: user?.billingInfo?.taxId || "",
      address: user?.billingInfo?.address || ""
   });

   const [generatingPdfId, setGeneratingPdfId] = useState(null);

   // --- ডায়নামিক PDF জেনারেট ফাংশন (আগের মতোই আছে) ---
   const handleDownloadPDF = (invoice) => {
      setGeneratingPdfId(invoice.id);

      setTimeout(() => {
         const printWindow = window.open("", "_blank", "width=800,height=900");
         const htmlTemplate = `
            <html>
               <head>
                  <title>Invoice_${invoice.id}</title>
                  <style>
                     body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
                     .header { display: flex; justify-content: space-between; border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; margin-bottom: 30px; }
                     .header-left h1 { font-size: 32px; color: #1e3a8a; margin: 0; letter-spacing: 1px; }
                     .header-left p { margin: 4px 0; color: #6b7280; font-size: 14px; }
                     .header-right { text-align: right; }
                     .header-right h2 { margin: 0; font-size: 20px; color: #111827; }
                     .header-right p { margin: 4px 0; font-size: 14px; color: #4b5563; }

                     .billing-section { display: flex; justify-content: space-between; margin-bottom: 40px; }
                     .bill-to h3 { margin: 0 0 10px 0; font-size: 16px; color: #9ca3af; text-transform: uppercase; }
                     .bill-to p { margin: 4px 0; font-size: 15px; font-weight: 500; }

                     .status-badge { display: inline-block; padding: 6px 12px; border-radius: 4px; font-weight: bold; font-size: 12px; text-transform: uppercase; margin-top: 10px; }
                     .status-Paid { background: #dcfce7; color: #166534; }
                     .status-Partial { background: #dbeafe; color: #1e40af; }
                     .status-Unpaid { background: #fef3c7; color: #92400e; }
                     .status-Pending { background: #f3e8ff; color: #6b21a8; }

                     table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
                     th, td { padding: 14px; text-align: left; border-bottom: 1px solid #e5e7eb; }
                     th { background-color: #f9fafb; font-weight: 600; color: #374151; font-size: 14px; }
                     td { font-size: 15px; color: #1f2937; }

                     .totals { width: 300px; margin-left: auto; }
                     .totals-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; }
                     .totals-row.due { font-size: 18px; font-weight: bold; color: ${invoice.due > 0 ? "#dc2626" : "#166534"}; border-top: 2px solid #e5e7eb; border-bottom: none; padding-top: 12px; }

                     .footer { margin-top: 60px; text-align: center; font-size: 13px; color: #9ca3af; border-top: 1px solid #e5e7eb; padding-top: 20px; }
                  </style>
               </head>
               <body>
                  <div class="header">
                     <div class="header-left">
                        <h1>INVOICE</h1>
                        <p><strong>Invoice No:</strong> ${invoice.id}</p>
                        <p><strong>Date of Issue:</strong> ${invoice.date}</p>
                        <p><strong>Order Ref:</strong> ${invoice.orderRef}</p>
                        <span class="status-badge status-${invoice.status.split(" ")[0]}">${invoice.status}</span>
                     </div>
                     <div class="header-right">
                        <h2>Minhaz E Siraz</h2>
                        <p>Full-Stack Developer</p>
                        <p>www.minhazesiraz.com</p>
                        <p>Dhaka, Bangladesh</p>
                     </div>
                  </div>

                  <div class="billing-section">
                     <div class="bill-to">
                        <h3>Billed To:</h3>
                        <p>${billingInfo.companyName || user?.name || "Client"}</p>
                        <p style="font-weight: normal; color: #4b5563;">${billingInfo.address || "Address not provided"}</p>
                        <p style="font-weight: normal; color: #4b5563;">Tax ID: ${billingInfo.taxId || "N/A"}</p>
                     </div>
                  </div>

                  <table>
                     <thead>
                        <tr>
                           <th>Description</th>
                           <th style="text-align: right;">Total Amount</th>
                        </tr>
                     </thead>
                     <tbody>
                        <tr>
                           <td>
                              <strong>${invoice.serviceName}</strong><br/>
                              <span style="font-size:13px; color:#6b7280;">Order Ref: ${invoice.orderRef}</span>
                           </td>
                           <td style="text-align: right;">$${invoice.total.toFixed(2)}</td>
                        </tr>
                     </tbody>
                  </table>

                  <div class="totals">
                     <div class="totals-row">
                        <span>Subtotal:</span>
                        <span>$${invoice.total.toFixed(2)}</span>
                     </div>
                     <div class="totals-row">
                        <span>Amount Paid:</span>
                        <span style="color: #166534;">-$${invoice.paid.toFixed(2)}</span>
                     </div>
                     <div class="totals-row due">
                        <span>Balance Due:</span>
                        <span>$${invoice.due.toFixed(2)}</span>
                     </div>
                  </div>

                  <div class="footer">
                     Thank you for your business!<br/>
                     For any inquiries regarding this invoice, please contact via the Support Tickets portal.
                  </div>

                  <script>
                     window.onload = function() {
                        setTimeout(function() { window.print(); }, 500);
                     }
                  </script>
               </body>
            </html>
         `;
         printWindow.document.open();
         printWindow.document.write(htmlTemplate);
         printWindow.document.close();
         setGeneratingPdfId(null);
      }, 800);
   };

   // --- Server Actions Handlers ---
   const handleSaveBillingInfo = (e) => {
      e.preventDefault();
      startTransition(async () => {
         const res = await saveBillingInfo(user._id, billingInfo); // 🔴 Server Action
         if (res.success) {
            alert("Billing information saved successfully!");
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   const handlePaymentSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const orderId = formData.get("orderId"); // UI তে orderId পাস করা হচ্ছে

      const paymentData = {
         method: formData.get("method"),
         amount: formData.get("amount"),
         trxId: formData.get("trxId")
      };

      startTransition(async () => {
         const res = await submitPaymentProof(orderId, paymentData); // 🔴 Server Action
         if (res.success) {
            alert(
               "Payment reported successfully! It is now pending verification."
            );
            e.target.reset();
            router.refresh();
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   // স্ট্যাটাস অনুযায়ী ব্যাজের রঙ
   const getStatusStyles = (status) => {
      if (status === "Paid")
         return "bg-green-100/80 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
      if (status === "Partial")
         return "bg-blue-100/80 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800/50";
      if (status === "Pending Verification")
         return "bg-purple-100/80 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800/50";
      return "bg-amber-100/80 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50";
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-5xl space-y-8">
         {/* Header */}
         <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
               Invoices & Billing
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
               Manage your payments, report manual transactions, and download
               invoices.
            </p>
         </div>

         {/* 1. Financial Overview Cards */}
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 shadow-sm flex items-center justify-between">
               <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                     Total Paid
                  </p>
                  <h4 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                     ${summary.totalPaid.toFixed(2)}
                  </h4>
               </div>
               <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth={2}
                     stroke="currentColor"
                     className="w-6 h-6"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                     />
                  </svg>
               </div>
            </div>

            <div className="bg-red-50/50 dark:bg-red-900/10 backdrop-blur-sm border border-red-200/50 dark:border-red-800/30 rounded-md p-5 shadow-sm flex items-center justify-between">
               <div>
                  <p className="text-sm font-medium text-red-600/80 dark:text-red-400/80 uppercase tracking-wider">
                     Outstanding Balance
                  </p>
                  <h4 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
                     ${summary.outstanding.toFixed(2)}
                  </h4>
               </div>
               <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400">
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth={2}
                     stroke="currentColor"
                     className="w-6 h-6"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                     />
                  </svg>
               </div>
            </div>
         </div>

         {/* 2. Bank Info & Submit Payment */}
         <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-blue-50/50 dark:bg-blue-900/10 backdrop-blur-sm border border-blue-200/50 dark:border-blue-800/30 rounded-md p-5 sm:p-6 shadow-sm h-full">
               <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2">
                  🏦 Where to Pay
               </h3>
               <div className="space-y-5 text-sm">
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
                           <span className="font-medium">
                              bKash (Personal):
                           </span>{" "}
                           +880 1712-345678
                        </li>
                        <li>
                           <span className="font-medium">
                              Nagad (Personal):
                           </span>{" "}
                           +880 1712-345678
                        </li>
                     </ul>
                  </div>
                  <div className="p-3 bg-blue-100/50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800/50 text-xs text-blue-800 dark:text-blue-300">
                     <span className="font-bold">Note:</span> Please use your
                     Order ID or Invoice ID as the payment reference.
                  </div>
               </div>
            </div>

            <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 sm:p-6 shadow-sm">
               <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                  🧾 Report a Payment
               </h3>
               <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">
                  Submit your transaction details after sending money.
               </p>

               <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Select Invoice/Order{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <select
                        name="orderId"
                        required
                        className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm"
                     >
                        <option value="">
                           -- Choose Unpaid/Partial Invoice --
                        </option>
                        {/* 🔴 FIX: রিয়েল ইনভয়েস ম্যাপ করা হচ্ছে */}
                        {invoices
                           .filter(
                              (i) =>
                                 i.status !== "Paid" &&
                                 i.status !== "Pending Verification"
                           )
                           .map((inv) => (
                              <option key={inv._id} value={inv._id}>
                                 {inv.id} (Due: ${inv.due.toFixed(2)})
                              </option>
                           ))}
                     </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                           Method <span className="text-red-500">*</span>
                        </label>
                        <select
                           name="method"
                           required
                           className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm"
                        >
                           <option value="Bank">Bank Transfer</option>
                           <option value="bKash">bKash</option>
                           <option value="Nagad">Nagad</option>
                        </select>
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                           Amount Sent ($){" "}
                           <span className="text-red-500">*</span>
                        </label>
                        <input
                           type="number"
                           name="amount"
                           step="0.01"
                           required
                           placeholder="e.g. 500"
                           className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500"
                        />
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Transaction ID (TrxID){" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        name="trxId"
                        required
                        placeholder="Enter Transaction ID"
                        className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500 font-mono"
                     />
                  </div>

                  <div className="pt-2 flex justify-end">
                     <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-gray-900 hover:bg-black dark:bg-gray-100 dark:hover:bg-white text-white dark:text-gray-900 px-6 py-2.5 rounded-md font-medium shadow-sm transition-all active:scale-95 disabled:opacity-70 text-sm flex justify-center items-center gap-2"
                     >
                        {isPending ? "Submitting..." : "Submit Payment Details"}
                     </button>
                  </div>
               </form>
            </div>
         </div>

         {/* 3. Invoices History Table */}
         <div className="mt-10">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
               Invoice History
            </h4>
            <div className="w-full">
               <table className="w-full text-sm text-left border-collapse">
                  <thead className="hidden lg:table-header-group bg-white/50 dark:bg-black/40 text-gray-600 dark:text-gray-300 border border-white/50 dark:border-gray-600/50 rounded-t-md">
                     <tr>
                        <th className="px-5 py-4 font-semibold rounded-tl-md">
                           Invoice Info
                        </th>
                        <th className="px-5 py-4 font-semibold w-1/3">
                           Payment Breakdown
                        </th>
                        <th className="px-5 py-4 font-semibold">Status</th>
                        <th className="px-5 py-4 font-semibold text-right rounded-tr-md">
                           Action
                        </th>
                     </tr>
                  </thead>
                  <tbody className="block lg:table-row-group">
                     {invoices.map((inv) => {
                        const progressPercent =
                           Math.round((inv.paid / inv.total) * 100) || 0;
                        return (
                           <tr
                              key={inv._id}
                              className="block lg:table-row mb-4 lg:mb-0 bg-white/40 dark:bg-black/30 backdrop-blur-sm lg:bg-transparent lg:dark:bg-transparent border border-white/50 dark:border-gray-600/50 lg:border-t-0 lg:border-x-white/50 lg:dark:border-x-gray-600/50 lg:border-b-white/20 lg:dark:border-b-gray-700/30 rounded-md lg:rounded-none p-4 lg:p-0 hover:bg-white/60 dark:hover:bg-black/40 transition-colors"
                           >
                              <td className="block lg:table-cell px-2 py-1 lg:px-5 lg:py-4 border-b border-gray-200/50 dark:border-gray-700/50 lg:border-none align-top">
                                 <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2 block mb-1">
                                    Invoice:
                                 </span>
                                 <div>
                                    <span className="font-mono font-medium text-gray-900 dark:text-white bg-white/50 dark:bg-gray-800/50 px-1.5 py-0.5 rounded text-sm">
                                       {inv.id}
                                    </span>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                       Ref: {inv.orderRef}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                       Date: {inv.date}
                                    </p>
                                 </div>
                              </td>
                              <td className="block lg:table-cell px-2 py-3 lg:px-5 lg:py-4 border-b border-gray-200/50 dark:border-gray-700/50 lg:border-none align-top">
                                 <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2 block mb-2">
                                    Breakdown:
                                 </span>
                                 <div className="w-full">
                                    <div className="flex justify-between text-xs mb-1.5">
                                       <span className="text-gray-600 dark:text-gray-400">
                                          Total:{" "}
                                          <strong className="text-gray-900 dark:text-gray-100">
                                             ${inv.total.toFixed(2)}
                                          </strong>
                                       </span>
                                       <span className="text-gray-600 dark:text-gray-400">
                                          Paid:{" "}
                                          <strong className="text-green-600 dark:text-green-400">
                                             ${inv.paid.toFixed(2)}
                                          </strong>
                                       </span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1.5 overflow-hidden">
                                       <div
                                          className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                                          style={{
                                             width: `${progressPercent}%`
                                          }}
                                       ></div>
                                    </div>
                                    {inv.due > 0 && (
                                       <div className="text-right text-[11px] text-red-500 font-medium">
                                          Due: ${inv.due.toFixed(2)}
                                       </div>
                                    )}
                                 </div>
                              </td>
                              <td className="block lg:table-cell px-2 py-3 lg:px-5 lg:py-4 lg:align-middle">
                                 <span className="lg:hidden font-semibold text-gray-500 dark:text-gray-400 mr-2">
                                    Status:
                                 </span>
                                 <span
                                    className={`inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded border ${getStatusStyles(inv.status)}`}
                                 >
                                    {inv.status}
                                 </span>
                              </td>
                              {/* <td className="flex lg:table-cell justify-end px-2 pt-2 lg:px-5 lg:py-4 lg:text-right border-t border-gray-200/50 dark:border-gray-700/50 lg:border-none">
                                 
                                 {inv.transactions &&
                                    inv.transactions.length > 0 && (
                                       <button
                                          onClick={() => {
                                             setSelectedOrderTransactions(
                                                inv.transactions
                                             );
                                             setIsModalOpen(true);
                                          }}
                                          className="আপনার-পছন্দমতো-ডিজাইন-ক্লাস-দিন"
                                       >
                                          View History
                                       </button>
                                    )}
                                 <button
                                    onClick={() => handleDownloadPDF(inv)}
                                    disabled={generatingPdfId === inv.id}
                                    className="inline-flex items-center justify-center w-full lg:w-auto gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50/80 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/50 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
                                 >
                                    {generatingPdfId === inv.id
                                       ? "Generating..."
                                       : "Get PDF"}
                                 </button>
                              </td> */}
                              <td className="flex lg:table-cell justify-end px-2 pt-3 pb-2 lg:px-5 lg:py-4 lg:text-right border-t border-gray-200/50 dark:border-gray-700/50 lg:border-none align-middle">
                                 {/* 🔴 NEW: Grouped Button Container (ছবির মতো একসাথে লাগানো) */}
                                 <div className="inline-flex flex-row items-center border border-gray-300 dark:border-gray-700 rounded-md overflow-hidden divide-x divide-gray-300 dark:divide-gray-700 shadow-sm w-full lg:w-auto">
                                    {/* 1. View History Button (Neutral Action) */}
                                    {inv.transactions &&
                                       inv.transactions.length > 0 && (
                                          <button
                                             onClick={() => {
                                                setSelectedOrderTransactions(
                                                   inv.transactions
                                                );
                                                setIsModalOpen(true);
                                             }}
                                             className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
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
                                                   d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                                                />
                                             </svg>
                                             History
                                          </button>
                                       )}

                                    {/* 2. Get PDF Button (Primary Action - Soft Blue) */}
                                    <button
                                       onClick={() => handleDownloadPDF(inv)}
                                       disabled={generatingPdfId === inv.id}
                                       className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20 hover:bg-blue-100/60 dark:hover:bg-blue-900/40 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                       {generatingPdfId === inv.id ? (
                                          <>
                                             <svg
                                                className="animate-spin h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                             >
                                                <circle
                                                   className="opacity-25"
                                                   cx="12"
                                                   cy="12"
                                                   r="10"
                                                   stroke="currentColor"
                                                   strokeWidth="4"
                                                ></circle>
                                                <path
                                                   className="opacity-75"
                                                   fill="currentColor"
                                                   d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                ></path>
                                             </svg>
                                             Wait...
                                          </>
                                       ) : (
                                          <>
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
                                             Get PDF
                                          </>
                                       )}
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        );
                     })}
                  </tbody>
               </table>
               {invoices.length === 0 && (
                  <p className="text-center py-8 text-gray-500 text-sm border border-dashed border-gray-300 dark:border-gray-700 rounded-b-md">
                     No invoices found.
                  </p>
               )}
            </div>
         </div>

         {/* 4. Billing Details Form */}
         <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-5 sm:p-6 shadow-sm mt-8">
            <div className="flex items-center justify-between border-b border-gray-200/50 dark:border-gray-700/50 pb-3 mb-4">
               <div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                     Billing Information
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                     This information will appear on your PDF invoices.
                  </p>
               </div>
            </div>
            <form
               onSubmit={handleSaveBillingInfo}
               className="grid sm:grid-cols-2 gap-5"
            >
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Company Name
                  </label>
                  <input
                     type="text"
                     value={billingInfo.companyName}
                     onChange={(e) =>
                        setBillingInfo({
                           ...billingInfo,
                           companyName: e.target.value
                        })
                     }
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-gray-100"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Tax ID / VAT Number
                  </label>
                  <input
                     type="text"
                     value={billingInfo.taxId}
                     onChange={(e) =>
                        setBillingInfo({
                           ...billingInfo,
                           taxId: e.target.value
                        })
                     }
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-gray-100"
                  />
               </div>
               <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Billing Address
                  </label>
                  <input
                     type="text"
                     value={billingInfo.address}
                     onChange={(e) =>
                        setBillingInfo({
                           ...billingInfo,
                           address: e.target.value
                        })
                     }
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-gray-100"
                  />
               </div>
               <div className="sm:col-span-2 flex justify-end mt-2">
                  <button
                     type="submit"
                     disabled={isPending}
                     className="bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-6 py-2.5 rounded-md font-medium shadow-sm transition-all active:scale-95 disabled:opacity-70 text-sm border border-gray-300 dark:border-gray-600"
                  >
                     {isPending ? "Saving..." : "Save Details"}
                  </button>
               </div>
            </form>
         </div>

         {mounted &&
            selectedOrderTransactions &&
            createPortal(
               <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                  <div className="bg-white dark:bg-gray-900 w-full max-w-2xl rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-in zoom-in-95 duration-200">
                     {/* --- Header --- */}
                     <div className="flex justify-between items-center p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                           💳 Payment History
                        </h3>
                        <button
                           //  onClick={() => setIsModalOpen(false)} // অথবা setSelectedOrderTransactions(null) যদি স্টেট সেটা হয়
                           onClick={() => setSelectedOrderTransactions(null)}
                           className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                        >
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2.5}
                              stroke="currentColor"
                              className="w-5 h-5"
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 d="M6 18L18 6M6 6l12 12"
                              />
                           </svg>
                        </button>
                     </div>

                     {/* --- Body (Transaction List) --- */}
                     <div className="p-6 max-h-[65vh] overflow-y-auto space-y-4">
                        {selectedOrderTransactions.length > 0 ? (
                           selectedOrderTransactions.map((trx, idx) => {
                              // স্ট্যাটাসের জন্য ডাইনামিক কালার লজিক
                              let statusClass =
                                 "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700";
                              if (
                                 trx.status === "Verified" ||
                                 trx.status === "Completed" ||
                                 trx.status === "Approved"
                              ) {
                                 statusClass =
                                    "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800/50";
                              } else if (
                                 trx.status === "Pending" ||
                                 trx.status === "In Progress"
                              ) {
                                 statusClass =
                                    "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50";
                              } else if (
                                 trx.status === "Rejected" ||
                                 trx.status === "Failed" ||
                                 trx.status === "Cancelled"
                              ) {
                                 statusClass =
                                    "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800/50";
                              }

                              return (
                                 <div
                                    key={idx}
                                    className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30 p-4 rounded-lg hover:shadow-sm transition-shadow"
                                 >
                                    {/* Left Side: ID & Info */}
                                    <div>
                                       <p className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">
                                          {trx.transactionId}
                                       </p>
                                       <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">
                                          {new Date(trx.date).toLocaleString(
                                             "en-US",
                                             {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit"
                                             }
                                          )}{" "}
                                          <span className="mx-1">•</span>
                                          <span className="font-semibold text-gray-700 dark:text-gray-300">
                                             {trx.method}
                                          </span>
                                       </p>

                                       {/* যদি রিজেক্ট হয় এবং নোট থাকে */}
                                       {trx.status === "Rejected" &&
                                          trx.note && (
                                             <div className="mt-2 p-2.5 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/30 rounded text-xs text-red-600 dark:text-red-400">
                                                <span className="font-bold">
                                                   Reason:
                                                </span>{" "}
                                                {trx.note}
                                             </div>
                                          )}
                                    </div>

                                    {/* Right Side: Amount & Status */}
                                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 border-gray-200 dark:border-gray-700 pt-3 sm:pt-0">
                                       <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                                          €{trx.amount.toFixed(2)}
                                       </p>
                                       <span
                                          className={`mt-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${statusClass}`}
                                       >
                                          {trx.status}
                                       </span>
                                    </div>
                                 </div>
                              );
                           })
                        ) : (
                           // Empty State
                           <div className="py-10 text-center">
                              <span className="text-4xl block mb-3 opacity-50">
                                 🧾
                              </span>
                              <h4 className="text-gray-700 dark:text-gray-300 font-medium">
                                 No transactions found
                              </h4>
                              <p className="text-xs text-gray-500 mt-1">
                                 Payments made for this order will appear here.
                              </p>
                           </div>
                        )}
                     </div>

                     {/* --- Footer --- */}
                     <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 flex justify-end">
                        <button
                           //  onClick={() => setIsModalOpen(false)} // অথবা setSelectedOrderTransactions(null)
                           onClick={() => setSelectedOrderTransactions(null)}
                           className="px-6 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md text-sm font-semibold transition-colors cursor-pointer"
                        >
                           Close History
                        </button>
                     </div>
                  </div>
               </div>,
               document.body
            )}
      </div>
   );
}
