"use client";

import { createOrder } from "@/app/actions/administrator/allocate-orders-acts";
import { useEffect, useRef, useState } from "react";
import CustomSelect from "./dropdowns-options";

// 🔴 Order ID Generate Function
const generateOrderId = () => {
   return `PO-${Math.floor(100000 + Math.random() * 900000)}`;
};

export default function AllocateOrders({ users, services }) {
   // --- ডামি ডেটা: Users (ডাটাবেস থেকে আসবে) ---
   //  const usersList = users || [
   //     { uid: "USR-001", name: "Alice Johnson", email: "alice@example.com" },
   //     { uid: "USR-002", name: "John Doe", email: "john@example.com" },
   //     { uid: "USR-003", name: "Minhaz Siraz", email: "hello@minhazesiraz.com" }
   //  ];

   // --- 🔴 ডামি ডেটা: Services (ডাটাবেস থেকে আসবে) ---
   //  const services = [
   //     {
   //        _id: "SRV-1",
   //        heading: "UI/UX Design",
   //        shortDesc:
   //           "Complete wireframing and prototyping for a modern platform including mobile and desktop views.",
   //        picture:
   //           "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80"
   //     },
   //     {
   //        _id: "SRV-2",
   //        heading: "Full-Stack Web Development",
   //        shortDesc:
   //           "Building a responsive, fast, and scalable web application using Next.js and Tailwind CSS.",
   //        picture:
   //           "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=300&q=80"
   //     },
   //     {
   //        _id: "SRV-3",
   //        heading: "SEO Optimization",
   //        shortDesc:
   //           "Comprehensive SEO audit, keyword research, and on-page optimization to improve rankings.",
   //        picture:
   //           "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80"
   //     }
   //  ];

   // --- States ---
   const [isAssigningOrder, setIsAssigningOrder] = useState(false);
   const [orderId, setOrderId] = useState("");

   // 🔴 Auto-fill এর জন্য Service States
   const [selectedServiceHeading, setSelectedServiceHeading] = useState("");
   const [shortDesc, setShortDesc] = useState("");
   const [pictureUrl, setPictureUrl] = useState("");

   // Searchable Dropdown States
   const [searchQuery, setSearchQuery] = useState("");
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   const [selectedCustomer, setSelectedCustomer] = useState(null);
   const dropdownRef = useRef(null);
   const [selectedStatus, setSelectedStatus] = useState("");

   // 🔴 ডাটাবেস থেকে পাওয়া সার্ভিসগুলোকে ড্রপডাউনের ফরমেটে ম্যাপ করে নিন
   const serviceOptions = services.map((jobs) => ({
      label: jobs.heading,
      value: jobs.heading,
      dotColor: "bg-blue-500"
   }));
   {
      /* // কাস্টম অপশন অ্যাড করতে চাইলে */
   }
   serviceOptions.push({
      label: "Ad-Hoc Services",
      value: "Ad-Hoc Services",
      dotColor: "bg-purple-500"
   });

   const statusOptions = [
      { label: "Pending", value: "Pending", dotColor: "bg-amber-500" },
      { label: "In Progress", value: "In Progress", dotColor: "bg-blue-500" }
   ];

   // Client Side-এ ID জেনারেট
   useEffect(() => {
      setOrderId(generateOrderId());
   }, []);

   // Dropdown এর বাইরে ক্লিক করলে বন্ধ করার লজিক
   useEffect(() => {
      const handleClickOutside = (event) => {
         if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
         ) {
            setIsDropdownOpen(false);
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
         document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   const filteredUsers = users.filter(
      (u) =>
         u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
         u.email.toLowerCase().includes(searchQuery.toLowerCase())
   );

   // স্টাইল ভেরিয়েবল
   const inputClasses =
      "w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-xs focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 truncate";
   const labelClasses =
      "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5";

   // 🔴 Service সিলেক্ট করলে অটো-ফিল করার লজিক
   //  const handleServiceSelect = (e) => {
   //     const heading = e.target.value;
   //     setSelectedServiceHeading(heading);

   //     const service = services.find((s) => s.heading === heading);
   //     if (service) {
   //        setShortDesc(service.shortDesc);
   //        setPictureUrl(service.picture);
   //     } else {
   //        // কাস্টম বা ফাঁকা অপশন সিলেক্ট করলে ক্লিয়ার হয়ে যাবে
   //        setShortDesc("");
   //        setPictureUrl("");
   //     }
   //  };

   const handleServiceSelect = (e) => {
      const heading = e.target.value;
      setSelectedServiceHeading(heading);

      // 🔴 Added fallback (services || []) here too
      const service = (services || []).find((jobs) => jobs.heading === heading);
      if (service) {
         setShortDesc(service.shortDesc);
         setPictureUrl(service.picture);
      } else {
         setShortDesc("");
         setPictureUrl("");
      }
   };

   // হ্যান্ডলার: Assign Order Submit
   //  const handleAssignOrder = (e) => {
   //     e.preventDefault();

   //     if (!selectedCustomer) {
   //        return alert("Please select a customer from the dropdown!");
   //     }

   //     setIsAssigningOrder(true);
   //     const formData = new FormData(e.target);

   //     // Schema অনুযায়ী ডাটা সাজানো
   //     const newOrderData = {
   //        orderRef: orderId,
   //        clientId: selectedCustomer.uid,
   //        service: {
   //           heading: formData.get("serviceHeading"),
   //           shortDesc: formData.get("shortDesc"), // ইউজার চাইলে এডিট করা টেক্সট যাবে
   //           picture: formData.get("pictureUrl") || "",
   //           liveLink: formData.get("liveLink") || ""
   //        },
   //        //  status: formData.get("status"),
   //        status: selectedStatus || "Pending", // ড্রপডাউন থেকে সিলেক্ট করা স্ট্যাটাস
   //        estimatedDelivery: formData.get("estimatedDelivery"),
   //        billing: {
   //           totalAmount: Number(formData.get("totalAmount")),
   //           paidAmount: Number(formData.get("paidAmount") || 0),
   //           dueAmount:
   //              Number(formData.get("totalAmount")) -
   //              Number(formData.get("paidAmount") || 0),
   //           status:
   //              Number(formData.get("totalAmount")) ===
   //              Number(formData.get("paidAmount") || 0)
   //                 ? "Paid"
   //                 : Number(formData.get("paidAmount")) > 0
   //                   ? "Partial"
   //                   : "Unpaid"
   //        }
   //     };

   //     console.log("Submitting Order Data:", newOrderData);

   //     setTimeout(() => {
   //        setIsAssigningOrder(false);
   //        alert("Order assigned successfully! Check console.");
   //        e.target.reset();
   //        setSearchQuery("");
   //        setSelectedCustomer(null);
   //        setSelectedServiceHeading("");
   //        setShortDesc("");
   //        setPictureUrl("");
   //        setOrderId(generateOrderId());
   //     }, 1500);
   //  };

   // হ্যান্ডলার: Assign Order Submit
   const handleAssignOrder = async (e) => {
      // 🔴 async অ্যাড করা হয়েছে
      e.preventDefault();

      if (!selectedCustomer) {
         return alert("Please select a customer from the dropdown!");
      }

      setIsAssigningOrder(true);
      const formData = new FormData(e.target);

      // Schema অনুযায়ী ডাটা সাজানো
      const newOrderData = {
         orderRef: orderId,
         clientId: selectedCustomer.uid || selectedCustomer._id, // ইউজারের আইডি
         service: {
            heading: formData.get("serviceHeading"),
            shortDesc: formData.get("shortDesc"),
            picture: formData.get("pictureUrl") || "",
            liveLink: formData.get("liveLink") || ""
         },
         status: formData.get("status"),
         estimatedDelivery: formData.get("estimatedDelivery"),
         billing: {
            totalAmount: Number(formData.get("totalAmount")),
            paidAmount: Number(formData.get("paidAmount") || 0),
            dueAmount:
               Number(formData.get("totalAmount")) -
               Number(formData.get("paidAmount") || 0),
            status:
               Number(formData.get("totalAmount")) ===
               Number(formData.get("paidAmount") || 0)
                  ? "Paid"
                  : Number(formData.get("paidAmount")) > 0
                    ? "Partial"
                    : "Unpaid"
         }
      };

      try {
         // 🔴 Server Action কল করা হচ্ছে
         const response = await createOrder(newOrderData);

         if (response.success) {
            alert("✅ " + response.message);

            // ফর্ম রিফ্রেশ করা
            e.target.reset();
            setSearchQuery("");
            setSelectedCustomer(null);
            setSelectedServiceHeading("");
            setShortDesc("");
            setPictureUrl("");
            setOrderId(generateOrderId()); // নতুন আইডি
         } else {
            alert("❌ Error: " + response.error);
         }
      } catch (error) {
         console.error("Action Error:", error);
         alert("❌ Something went wrong while assigning the order.");
      } finally {
         setIsAssigningOrder(false); // লোডিং বন্ধ করা
      }
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-4xl mx-auto space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
         {/* Page Header */}
         <div className="mb-4 sm:mb-8 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
               Allocate Orders
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
               Create an orders and allocate it to an existing accounts.
            </p>
         </div>

         {/* ASSIGN NEW ORDER FORM */}
         <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-xs shadow-lg p-5 sm:p-8 flex flex-col">
            <div className="mb-6 border-b border-white/40 dark:border-gray-700/50 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                     ᯓ➤ Purchase Details
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                     Choose how you&apos;d like to proceed and enter billing
                     info.
                  </p>
               </div>
               {/* Order ID Display */}
               {orderId && (
                  <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1.5 rounded-xs text-sm font-mono border border-blue-200 dark:border-blue-700/50 flex items-center gap-3 shadow-sm w-full sm:w-auto justify-between sm:justify-start">
                     <span className="font-semibold">{orderId}</span>
                     <button
                        type="button"
                        onClick={() => setOrderId(generateOrderId())}
                        title="Regenerate ID"
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-transform active:rotate-180 cursor-pointer text-lg"
                     >
                        ↻
                     </button>
                  </div>
               )}
            </div>

            <form onSubmit={handleAssignOrder} className="space-y-6">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  {/* Searchable Customer Dropdown */}
                  <div className="sm:col-span-2 relative" ref={dropdownRef}>
                     <label className={labelClasses}>
                        Allocate to Accounts{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        required={!selectedCustomer}
                        value={searchQuery}
                        onChange={(e) => {
                           setSearchQuery(e.target.value);
                           setIsDropdownOpen(true);
                           setSelectedCustomer(null);
                        }}
                        onFocus={() => setIsDropdownOpen(true)}
                        placeholder="Enter name or business email…"
                        className={`${inputClasses} ${selectedCustomer ? "border-green-500 ring-1 ring-green-500 bg-green-50/30 dark:bg-green-900/20" : ""}`}
                     />
                     {isDropdownOpen && (
                        <ul className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xs shadow-xl max-h-48 overflow-y-auto">
                           {filteredUsers.length > 0 ? (
                              filteredUsers.map((jobs) => (
                                 <li
                                    key={jobs.uid}
                                    onClick={() => {
                                       setSelectedCustomer(jobs);
                                       setSearchQuery(
                                          `${jobs.name} (${jobs.email})`
                                       );
                                       setIsDropdownOpen(false);
                                    }}
                                    className="px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-gray-700 cursor-pointer text-sm text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-700 last:border-0 transition-colors"
                                 >
                                    <div className="font-semibold">
                                       {jobs.name}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                       {jobs.email}
                                    </div>
                                 </li>
                              ))
                           ) : (
                              <li className="px-4 py-3 text-sm text-gray-500 text-center">
                                 No subscribers found.
                              </li>
                           )}
                        </ul>
                     )}
                  </div>
                  {/* 🔴 Database Service Dropdown */}
                  {/* <div className="sm:col-span-2 relative">
                     <label className={labelClasses}>
                        Select Core Service{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <div className="relative">
                        <select
                           name="serviceHeading"
                           required
                           className={`${inputClasses} appearance-none pr-10`}
                           value={selectedServiceHeading}
                           onChange={handleServiceSelect}
                        >
                           <option value="">
                              –– Choose from the options below
                           </option>
                           {(services || []).map((jobs) => (
                              <option key={jobs._id} value={jobs.heading}>
                                 {jobs.heading}
                              </option>
                           ))}
                           <option value="Custom Service">
                              Ad-Hoc Services
                           </option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3">
                           <div

                           //  className="w-5 h-5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white"
                           >
                              <MdOutlineArrowDropDownCircle className="text-blue-600 dark:text-blue-400 text-2xl" />
                           </div>
                        </div>
                     </div>
                  </div> */}
                  {/* // ডাটাবেস থেকে পাওয়া সার্ভিসগুলোকে ড্রপডাউনের ফরমেটে ম্যাপ করে নিন */}
                  {/* // UI তে কল করুন */}
                  <div className="sm:col-span-2">
                     <label className={labelClasses}>
                        Available Plans <span className="text-red-500">*</span>
                     </label>
                     <CustomSelect
                        name="serviceHeading"
                        value={selectedServiceHeading}
                        onChange={(val) =>
                           handleServiceSelect({ target: { value: val } })
                        } // আগের ফাংশনের সাথে সিঙ্ক করতে
                        options={serviceOptions}
                        placeholder="–– Choose from the options below"
                        required={true}
                        className="rounded-xs"
                     />
                  </div>
                  {/* Auto-filled but Editable Short Description */}
                  <div className="sm:col-span-2">
                     <label className={labelClasses}>
                        Notes <span className="text-red-500">*</span>
                     </label>
                     <textarea
                        name="shortDesc"
                        required
                        rows="2"
                        value={shortDesc}
                        onChange={(e) => setShortDesc(e.target.value)}
                        placeholder="Briefly describe the service scope..."
                        className={`${inputClasses} resize-none`}
                     ></textarea>
                  </div>
                  {/* Auto-filled but Editable Cover Picture URL */}
                  <div className="sm:col-span-1">
                     <label className={labelClasses}>Thumbnail</label>
                     <input
                        type="url"
                        name="pictureUrl"
                        value={pictureUrl}
                        onChange={(e) => setPictureUrl(e.target.value)}
                        placeholder="https://en.wikipedia.org/wiki..."
                        className={inputClasses}
                     />
                  </div>
                  {/* Live Link */}
                  <div className="sm:col-span-1">
                     <label className={labelClasses}>Preview</label>
                     <input
                        type="url"
                        name="liveLink"
                        placeholder="https://en.wikipedia.org/wiki..."
                        className={inputClasses}
                     />
                  </div>
                  {/* Billing Row */}
                  <div className="sm:col-span-1">
                     <label className={labelClasses}>
                        Balance to Pay <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="number"
                        name="totalAmount"
                        step="0.01"
                        required
                        placeholder="e.g. ৳1265.31"
                        className={inputClasses}
                     />
                  </div>
                  <div className="sm:col-span-1">
                     <label className={labelClasses}>
                        {/* Balance to Pay */}
                        {/* Your Payments */}
                        You&apos;ve Paid
                        {/* Balance Due */}
                     </label>
                     <input
                        type="number"
                        name="paidAmount"
                        step="0.01"
                        defaultValue="0"
                        placeholder="e.g. ৳632.66"
                        className={inputClasses}
                     />
                  </div>
                  {/* Meta Row */}
                  {/* <div className="sm:col-span-1">
                     <label className={labelClasses}>
                        Est. Delivery Date{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="date"
                        name="estimatedDelivery"
                        required
                        className={inputClasses}
                     />
                  </div> */}
                  <div className="sm:col-span-1">
                     <label className={labelClasses}>
                        Est. Delivery Date{" "}
                        <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="date"
                        name="estimatedDelivery"
                        required
                        className={`${inputClasses} dark:[color-scheme:dark] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60 hover:[&::-webkit-calendar-picker-indicator]:opacity-100`}
                        // style={{ textOverflow: 'clip' }} // যদি truncate এর কারণে আইকন কেটে যায়, তবে এটি আনকমেন্ট করতে পারেন
                     />
                  </div>
                  {/* <div className="sm:col-span-1">
                     <label className={labelClasses}>Project Status</label>
                     <select name="status" className={inputClasses}>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                     </select>
                  </div> */}
                  {/* // UI তে কল করুন */}
                  <div className="sm:col-span-1">
                     <label className={labelClasses}>Status</label>
                     <CustomSelect
                        name="status"
                        value={selectedStatus}
                        onChange={(val) => setSelectedStatus(val)}
                        options={statusOptions}
                        placeholder="––  Progress Flow"
                        className="rounded-xs"
                     />
                  </div>
               </div>

               {/* Submit Button */}
               <div className="pt-6 flex justify-end">
                  <button
                     type="submit"
                     disabled={isAssigningOrder}
                     className="w-full sm:w-auto justify-center bg-blue-600/90 hover:bg-blue-700 text-white px-8 py-3 rounded-xs font-medium shadow-md transition-all active:scale-95 disabled:opacity-70 flex items-center gap-2 border border-blue-500/50"
                  >
                     {isAssigningOrder ? (
                        <span className="flex items-center gap-2">
                           <svg
                              className="animate-spin h-4 w-4 text-white"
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
                           Allocating...
                        </span>
                     ) : (
                        "Allocate to Accounts"
                     )}
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}
