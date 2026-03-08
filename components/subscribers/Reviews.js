"use client";

import { submitReviewAction } from "@/app/actions/subscribers/review-acts"; // 🔴 সঠিক পাথ দিন
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

export default function Reviews({ user, orders }) {
   const router = useRouter();
   const [isPending, startTransition] = useTransition();

   const [selectedOrderId, setSelectedOrderId] = useState("");
   const [rating, setRating] = useState(5);
   const [hoverRating, setHoverRating] = useState(0);

   // 🔴 NEW LOGIC: ক্লায়েন্টের আগের কোনো রিভিউ আছে কি না সেটা খোঁজা
   // (যেহেতু অর্ডারগুলো নতুন থেকে পুরোনো হিসেবে সাজানো থাকে, তাই .find() দিলে সবচেয়ে লেটেস্ট রিভিউটিই পাবে)
   const lastReviewedOrder = orders?.find((o) => o.hasReviewed && o.review);
   const previousReview = lastReviewedOrder?.review;

   // যদি আগের রিভিউ থাকে, তবে সেখান থেকে designation ও company নিবে, নাহলে User প্রোফাইল থেকে নিবে, নাহলে খালি থাকবে।
   const defaultDesignation =
      previousReview?.designation || user?.designation || "";
   const defaultCompany = previousReview?.company || user?.company || "";

   // ছবি আপলোডের স্টেট
   const [isUploading, setIsUploading] = useState(false);
   const [avatarUrl, setAvatarUrl] = useState(
      user?.avatar || user?.picture || ""
   );

   // শুধুমাত্র Completed এবং রিভিউ দেওয়া হয়নি (hasReviewed: false) এমন অর্ডারগুলো
   const pendingReviews =
      orders?.filter((o) => o.status === "Completed" && !o.hasReviewed) || [];

   useEffect(() => {
      const params = new URLSearchParams(window.location.search);
      const urlOrderId = params.get("orderId");

      if (
         urlOrderId &&
         pendingReviews.some(
            (o) => o.databaseId === urlOrderId || o._id === urlOrderId
         )
      ) {
         setSelectedOrderId(urlOrderId);
      } else if (pendingReviews.length > 0) {
         setSelectedOrderId(
            pendingReviews[0].databaseId || pendingReviews[0]._id
         );
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [orders]);

   const handleOrderChange = (e) => {
      const newOrderId = e.target.value;
      setSelectedOrderId(newOrderId);
      window.history.replaceState(
         null,
         null,
         `?tabs=reviews&orderId=${newOrderId}`
      );
      setRating(5);
   };

   const targetOrder = pendingReviews.find(
      (o) => (o.databaseId || o._id) === selectedOrderId
   );

   // ImgBB-তে ছবি আপলোড
   const handleImageUpload = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      setIsUploading(true);
      const formData = new FormData();
      formData.append("image", file);

      try {
         const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
         const res = await fetch(
            `https://api.imgbb.com/1/upload?key=${apiKey}`,
            {
               method: "POST",
               body: formData
            }
         );
         const data = await res.json();

         if (data.success) {
            setAvatarUrl(data.data.url);
         } else {
            throw new Error("Upload failed");
         }
      } catch (error) {
         console.error("Image upload error:", error);
         alert("Failed to upload image. Please check your ImgBB API Key.");
      } finally {
         setIsUploading(false);
      }
   };

   // ফর্ম সাবমিট হ্যান্ডলার
   const handleSubmit = (e) => {
      e.preventDefault();

      const formData = new FormData(e.target);
      const reviewData = {
         //  orderId: targetOrder.databaseId || targetOrder._id,
         orderRef: targetOrder._id || targetOrder.databaseId,
         clientId: user.uid || user._id,
         name: user?.name || "Anonymous Client", // User স্কিমা থেকে নাম
         designation: formData.get("designation"),
         company: formData.get("company"),
         avatar: avatarUrl,
         message: formData.get("message"),
         rating: rating
      };

      startTransition(async () => {
         // ডাটাবেসের আসল _id পাঠানো হচ্ছে
         const orderDbId = targetOrder.databaseId || targetOrder._id;

         const res = await submitReviewAction(orderDbId, reviewData);
         if (res.success) {
            alert("🎉 " + res.message);
            router.refresh(); // UI আপডেট করার জন্য

            // যদি আর কোনো পেন্ডিং রিভিউ না থাকে, ইউআরএল ক্লিন করা
            if (pendingReviews.length <= 1) {
               window.history.replaceState(null, null, "?tabs=reviews");
            }
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   // যদি কোনো পেন্ডিং রিভিউ না থাকে
   if (pendingReviews.length === 0) {
      return (
         <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in-95 duration-500 bg-white/30 dark:bg-black/20 backdrop-blur-sm border border-white/50 dark:border-gray-700/50 rounded-xl shadow-sm">
            <span className="text-6xl mb-5 drop-shadow-md">🎉</span>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">
               All Caught Up!
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-sm font-medium">
               You have reviewed all your completed orders. Thank you for your
               amazing feedback!
            </p>
         </div>
      );
   }

   return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto">
         <div className="mb-8 text-center sm:text-left">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">
               Write a Review
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
               Share your experience regarding your recently completed projects.
            </p>
         </div>

         {pendingReviews.length > 1 && (
            <div className="mb-6 p-4 bg-blue-50/80 dark:bg-blue-900/10 backdrop-blur-md rounded-xl border border-blue-200/60 dark:border-blue-800/40 shadow-sm">
               <label className="block text-sm font-bold text-blue-900 dark:text-blue-300 mb-2">
                  Select a project to review:
               </label>
               <select
                  value={selectedOrderId}
                  onChange={handleOrderChange}
                  className="w-full px-4 py-3 bg-white/80 dark:bg-black/40 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 font-semibold cursor-pointer shadow-inner transition-all"
               >
                  {pendingReviews.map((order) => (
                     <option
                        key={order.databaseId || order._id}
                        value={order.databaseId || order._id}
                     >
                        {order.service.heading} (Ref:{" "}
                        {order.orderRef || order._id})
                     </option>
                  ))}
               </select>
            </div>
         )}

         {targetOrder && (
            <form onSubmit={handleSubmit} className="space-y-6">
               {/* --- Order Info Header --- */}
               <div className="flex items-center gap-4 p-4 bg-white/60 dark:bg-gray-800/40 backdrop-blur-md rounded-xl border border-gray-200/80 dark:border-gray-700/50 shadow-sm">
                  {targetOrder.service.picture ? (
                     <div className="shrink-0 w-16 h-16 relative rounded-lg overflow-hidden shadow-sm border border-gray-200 dark:border-gray-600">
                        <Image
                           src={targetOrder.service.picture}
                           alt={targetOrder.service.heading}
                           fill
                           className="object-cover"
                        />
                     </div>
                  ) : (
                     <div className="shrink-0 w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-2xl">
                        📁
                     </div>
                  )}
                  <div className="grow">
                     <h4 className="font-bold text-gray-900 dark:text-white line-clamp-1 text-lg">
                        {targetOrder.service.heading}
                     </h4>
                     <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
                        Ref:{" "}
                        <span className="font-mono text-blue-600 dark:text-blue-400">
                           {targetOrder.orderRef || targetOrder._id}
                        </span>
                     </p>
                  </div>
               </div>

               {/* --- Star Rating Section --- */}
               <div className="p-4 bg-white/60 dark:bg-gray-800/40 backdrop-blur-md rounded-xl border border-gray-200/80 dark:border-gray-700/50 shadow-sm flex flex-col items-center justify-center text-center">
                  <label className="block text-sm font-black text-gray-800 dark:text-gray-200 mb-5 uppercase tracking-widest">
                     Rate Your Experience
                  </label>
                  <div className="flex gap-3">
                     {[1, 2, 3, 4, 5].map((star) => (
                        <button
                           key={star}
                           type="button"
                           onClick={() => setRating(star)}
                           onMouseEnter={() => setHoverRating(star)}
                           onMouseLeave={() => setHoverRating(0)}
                           className="transition-all hover:scale-125 focus:outline-none"
                        >
                           <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill={
                                 (hoverRating || rating) >= star
                                    ? "#F59E0B"
                                    : "none"
                              }
                              stroke={
                                 (hoverRating || rating) >= star
                                    ? "#F59E0B"
                                    : "currentColor"
                              }
                              strokeWidth="1.5"
                              className={`w-12 h-12 ${(hoverRating || rating) >= star ? "text-yellow-500 drop-shadow-lg" : "text-gray-300 dark:text-gray-600"} transition-all duration-300`}
                           >
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385c.148.621-.531 1.115-1.071.8l-4.786-2.775a.562.562 0 00-.542 0l-4.786 2.775c-.54.315-1.219-.179-1.071-.8l1.285-5.385a.563.563 0 00-.182-.557l-4.204-3.602c-.38-.325-.178-.948.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                              />
                           </svg>
                        </button>
                     ))}
                  </div>
                  <div className="mt-5 h-8">
                     <span
                        className={`text-sm font-bold px-4 py-1.5 rounded-full transition-all ${
                           rating === 5
                              ? "text-green-700 bg-green-100 border border-green-200"
                              : rating === 4
                                ? "text-blue-700 bg-blue-100 border border-blue-200"
                                : rating === 3
                                  ? "text-amber-700 bg-amber-100 border border-amber-200"
                                  : "text-red-700 bg-red-100 border border-red-200"
                        }`}
                     >
                        {rating === 5
                           ? "Excellent! 🌟"
                           : rating === 4
                             ? "Very Good! ✨"
                             : rating === 3
                               ? "Average 😐"
                               : rating === 2
                                 ? "Poor 😕"
                                 : "Terrible 😞"}
                     </span>
                  </div>
               </div>

               {/* --- Professional Info & Avatar Upload --- */}
               <div className="grid sm:grid-cols-2 gap-5 p-4 bg-white/60 dark:bg-gray-800/40 backdrop-blur-md rounded-xl border border-gray-200/80 dark:border-gray-700/50 shadow-sm">
                  <div>
                     <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                        Designation <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        name="designation"
                        required
                        defaultValue={user?.designation || ""}
                        placeholder={
                           defaultDesignation || "e.g. Marketing Director"
                        }
                        className="w-full px-4 py-2.5 bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-400 shadow-inner font-medium"
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                        Company Name <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        name="company"
                        required
                        defaultValue={user?.company || ""}
                        placeholder={defaultCompany || "e.g. Google Inc."}
                        className="w-full px-4 py-2.5 bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-400 shadow-inner font-medium"
                     />
                  </div>

                  <div className="sm:col-span-2">
                     <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 flex items-center justify-between">
                        <span>Profile Picture (Avatar)</span>
                        <span className="text-[10px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded tracking-wide uppercase">
                           Square Image Preferred
                        </span>
                     </label>
                     <div className="flex items-center gap-4 p-4 bg-gray-50/50 dark:bg-black/20 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                        <div className="relative w-16 h-16 shrink-0 bg-white dark:bg-gray-800 rounded-full overflow-hidden border-2 border-white shadow-sm flex items-center justify-center">
                           {isUploading ? (
                              <svg
                                 className="animate-spin h-6 w-6 text-blue-500"
                                 viewBox="0 0 24 24"
                              >
                                 <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                 ></circle>
                                 <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                 ></path>
                              </svg>
                           ) : avatarUrl ? (
                              <Image
                                 src={avatarUrl}
                                 alt="Avatar Preview"
                                 fill
                                 className="object-cover"
                              />
                           ) : (
                              <span className="text-3xl">👤</span>
                           )}
                        </div>
                        <div className="grow">
                           <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="block w-full text-sm text-gray-700 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 dark:file:bg-blue-900/50 dark:file:text-blue-300 cursor-pointer"
                           />
                        </div>
                     </div>
                  </div>
               </div>

               {/* --- Review Textarea --- */}
               <div className="p-4 bg-white/60 dark:bg-gray-800/40 backdrop-blur-md rounded-xl border border-gray-200/80 dark:border-gray-700/50 shadow-sm">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                     Your Review <span className="text-red-500">*</span>
                  </label>
                  <textarea
                     name="message"
                     required
                     rows="5"
                     placeholder="Tell us what you loved about this service..."
                     className="w-full px-4 py-3 bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none shadow-inner font-medium"
                  ></textarea>
               </div>

               {/* --- Submit Button --- */}
               <div className="flex justify-end pt-2">
                  <button
                     type="submit"
                     disabled={isPending || isUploading}
                     className="bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-gray-900 px-8 py-3 rounded-lg font-bold shadow-lg transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                     {isPending ? (
                        <>
                           <svg
                              className="animate-spin h-5 w-5"
                              viewBox="0 0 24 24"
                           >
                              <circle
                                 className="opacity-25"
                                 cx="12"
                                 cy="12"
                                 r="10"
                                 stroke="currentColor"
                                 strokeWidth="4"
                                 fill="none"
                              ></circle>
                              <path
                                 className="opacity-75"
                                 fill="currentColor"
                                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                           </svg>
                           Publishing...
                        </>
                     ) : isUploading ? (
                        "Uploading Image..."
                     ) : (
                        <>
                           Submit Review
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
                                 d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                              />
                           </svg>
                        </>
                     )}
                  </button>
               </div>
            </form>
         )}
      </div>
   );
}

// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";

// export default function Reviews({ user, orders }) {
//    const [selectedOrderId, setSelectedOrderId] = useState("");
//    const [rating, setRating] = useState(5);
//    const [hoverRating, setHoverRating] = useState(0);
//    const [isSubmitting, setIsSubmitting] = useState(false);

//    // ছবি আপলোডের স্টেট
//    const [isUploading, setIsUploading] = useState(false);
//    const [avatarUrl, setAvatarUrl] = useState(user?.avatar || "");

//    // শুধুমাত্র সেই অর্ডারগুলো ফিল্টার করা যেগুলো Completed কিন্তু এখনো রিভিউ দেওয়া হয়নি
//    const pendingReviews =
//       orders?.filter((o) => o.status === "Completed" && !o.hasReviewed) || [];

//    // পেজ লোড হলে ইউআরএল থেকে orderId নেওয়া
//    useEffect(() => {
//       const params = new URLSearchParams(window.location.search);
//       const urlOrderId = params.get("orderId");

//       if (urlOrderId && pendingReviews.some((o) => o._id === urlOrderId)) {
//          setSelectedOrderId(urlOrderId);
//       } else if (pendingReviews.length > 0) {
//          setSelectedOrderId(pendingReviews[0]._id);
//       }
//       // eslint-disable-next-line react-hooks/exhaustive-deps
//    }, [orders]);

//    const handleOrderChange = (e) => {
//       const newOrderId = e.target.value;
//       setSelectedOrderId(newOrderId);
//       window.history.replaceState(
//          null,
//          null,
//          `?tabs=reviews&orderId=${newOrderId}`
//       );
//       setRating(5);
//    };

//    const targetOrder = pendingReviews.find((o) => o._id === selectedOrderId);

//    // 🔴 ImgBB-তে ছবি আপলোড করার ফাংশন
//    const handleImageUpload = async (e) => {
//       const file = e.target.files[0];
//       if (!file) return;

//       setIsUploading(true);
//       const formData = new FormData();
//       formData.append("image", file);

//       try {
//          // আপনার ImgBB API Key .env.local ফাইলে NEXT_PUBLIC_IMGBB_API_KEY নামে সেভ করে রাখবেন
//          const apiKey =
//             process.env.NEXT_PUBLIC_IMGBB_API_KEY || "YOUR_IMGBB_API_KEY_HERE";
//          const res = await fetch(
//             `https://api.imgbb.com/1/upload?key=${apiKey}`,
//             {
//                method: "POST",
//                body: formData
//             }
//          );
//          const data = await res.json();

//          if (data.success) {
//             setAvatarUrl(data.data.url); // ImgBB থেকে পাওয়া লাইভ লিংকটি সেভ করা হলো
//          }
//       } catch (error) {
//          console.error("Image upload failed:", error);
//          alert("Failed to upload image. Please try again.");
//       } finally {
//          setIsUploading(false);
//       }
//    };

//    const handleSubmit = (e) => {
//       e.preventDefault();
//       setIsSubmitting(true);

//       const formData = new FormData(e.target);
//       const reviewData = {
//          orderId: targetOrder?._id,
//          rating: rating,
//          designation: formData.get("designation"),
//          company: formData.get("company"),
//          avatar: avatarUrl, // 🔴 ImgBB-এর লিংকটি ডাটাবেসে যাবে
//          message: formData.get("message")
//       };

//       console.log("Submitting Review for:", reviewData);

//       // সিমুলেটেড API কল (আপনার ডাটাবেস ফাংশন এখানে বসবে)
//       setTimeout(() => {
//          setIsSubmitting(false);
//          //  window.location.href = "?tabs=orders";
//       }, 1500);
//    };

//    if (pendingReviews.length === 0) {
//       return (
//          <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in duration-300">
//             <span className="text-5xl mb-4 opacity-90 drop-shadow-md">🎉</span>
//             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
//                All Caught Up!
//             </h3>
//             <p className="text-gray-600 dark:text-gray-400 max-w-sm">
//                You have reviewed all your completed orders. Thank you for your
//                amazing feedback!
//             </p>
//          </div>
//       );
//    }

//    return (
//       <div className="animate-in fade-in duration-300 max-w-3xl">
//          <div className="mb-6">
//             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
//                Write a Review
//             </h3>
//             <p className="text-sm text-gray-600 dark:text-gray-400">
//                Share your experience regarding your recently completed services.
//             </p>
//          </div>

//          {pendingReviews.length > 1 && (
//             <div className="mb-6 p-4 bg-blue-50/50 dark:bg-blue-900/10 backdrop-blur-sm rounded-md border border-blue-200/50 dark:border-blue-800/30 shadow-sm">
//                <label className="block text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
//                   Select an order to review:
//                </label>
//                <select
//                   value={selectedOrderId}
//                   onChange={handleOrderChange}
//                   className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 font-medium cursor-pointer"
//                >
//                   {pendingReviews.map((order) => (
//                      <option key={order._id} value={order._id}>
//                         {order.service.heading} (ID: {order._id})
//                      </option>
//                   ))}
//                </select>
//             </div>
//          )}

//          {targetOrder && (
//             <form onSubmit={handleSubmit} className="space-y-6">
//                {/* --- Order Info Header --- */}
//                <div className="flex items-center gap-4 p-4 bg-white/40 dark:bg-black/20 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/30 shadow-sm transition-all hover:bg-white/50 dark:hover:bg-black/30">
//                   <div className="shrink-0 w-16 h-16 relative rounded-md overflow-hidden shadow-sm border border-white/40 dark:border-gray-600/50">
//                      <Image
//                         src={targetOrder.service.picture}
//                         alt={targetOrder.service.heading}
//                         fill
//                         className="object-cover"
//                      />
//                   </div>
//                   <div className="grow">
//                      <h4 className="font-bold text-gray-900 dark:text-white line-clamp-1">
//                         {targetOrder.service.heading}
//                      </h4>
//                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">
//                         Order ID:{" "}
//                         <span className="font-mono text-gray-800 dark:text-gray-200 bg-white/50 dark:bg-gray-800/50 px-1.5 py-0.5 rounded">
//                            {targetOrder._id}
//                         </span>
//                      </p>
//                   </div>
//                </div>

//                {/* --- Star Rating Section --- */}
//                <div className="p-4 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm flex flex-col items-center justify-center text-center transition-all hover:bg-white/50 dark:hover:bg-black/40">
//                   <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider">
//                      Rate Your Experience
//                   </label>
//                   <div className="flex gap-2">
//                      {[1, 2, 3, 4, 5].map((star) => (
//                         <button
//                            key={star}
//                            type="button"
//                            onClick={() => setRating(star)}
//                            onMouseEnter={() => setHoverRating(star)}
//                            onMouseLeave={() => setHoverRating(0)}
//                            className="transition-transform hover:scale-110 focus:outline-none"
//                         >
//                            <svg
//                               xmlns="http://www.w3.org/2000/svg"
//                               viewBox="0 0 24 24"
//                               fill={
//                                  (hoverRating || rating) >= star
//                                     ? "#F59E0B"
//                                     : "none"
//                               }
//                               stroke={
//                                  (hoverRating || rating) >= star
//                                     ? "#F59E0B"
//                                     : "currentColor"
//                               }
//                               strokeWidth="1.5"
//                               className={`w-10 h-10 ${(hoverRating || rating) >= star ? "text-yellow-500 drop-shadow-md" : "text-gray-300 dark:text-gray-600"} transition-colors duration-200`}
//                            >
//                               <path
//                                  strokeLinecap="round"
//                                  strokeLinejoin="round"
//                                  d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385c.148.621-.531 1.115-1.071.8l-4.786-2.775a.562.562 0 00-.542 0l-4.786 2.775c-.54.315-1.219-.179-1.071-.8l1.285-5.385a.563.563 0 00-.182-.557l-4.204-3.602c-.38-.325-.178-.948.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
//                               />
//                            </svg>
//                         </button>
//                      ))}
//                   </div>
//                   <p className="mt-3 text-sm font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full">
//                      {rating === 5
//                         ? "Excellent! 🌟"
//                         : rating === 4
//                           ? "Very Good! ✨"
//                           : rating === 3
//                             ? "Average 😐"
//                             : rating === 2
//                               ? "Poor 😕"
//                               : "Terrible 😞"}
//                   </p>
//                </div>

//                {/* --- Professional Info & Avatar Upload --- */}
//                <div className="grid sm:grid-cols-2 gap-5">
//                   <div>
//                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
//                         Designation / Job Title{" "}
//                         <span className="text-red-500">*</span>
//                      </label>
//                      {/* 🔴 NEW: defaultValue added from user prop */}
//                      <input
//                         type="text"
//                         name="designation"
//                         required
//                         defaultValue={user?.designation || ""}
//                         placeholder="e.g. Marketing Director"
//                         className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 shadow-inner"
//                      />
//                   </div>
//                   <div>
//                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
//                         Company Name <span className="text-red-500">*</span>
//                      </label>
//                      {/* 🔴 NEW: defaultValue added from user prop */}
//                      <input
//                         type="text"
//                         name="company"
//                         required
//                         defaultValue={user?.company || ""}
//                         placeholder="e.g. Tech Solutions Inc."
//                         className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 shadow-inner"
//                      />
//                   </div>

//                   {/* 🔴 NEW: Avatar Image Upload Area */}
//                   <div className="sm:col-span-2">
//                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center justify-between">
//                         <span>Profile Picture (Avatar)</span>
//                         <span className="text-[11px] font-normal text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-800/50 px-2 py-0.5 rounded">
//                            Guide: 416x570px (Vertical)
//                         </span>
//                      </label>

//                      <div className="flex items-center gap-4 p-3 bg-white/30 dark:bg-black/20 border border-white/40 dark:border-gray-600/50 rounded-md shadow-inner">
//                         {/* Avatar Preview */}
//                         <div className="relative w-16 h-20 shrink-0 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden border border-gray-300 dark:border-gray-600 flex items-center justify-center">
//                            {isUploading ? (
//                               <svg
//                                  className="animate-spin h-5 w-5 text-gray-500"
//                                  viewBox="0 0 24 24"
//                               >
//                                  <circle
//                                     className="opacity-25"
//                                     cx="12"
//                                     cy="12"
//                                     r="10"
//                                     stroke="currentColor"
//                                     strokeWidth="4"
//                                     fill="none"
//                                  ></circle>
//                                  <path
//                                     className="opacity-75"
//                                     fill="currentColor"
//                                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                                  ></path>
//                               </svg>
//                            ) : avatarUrl ? (
//                               <Image
//                                  src={avatarUrl}
//                                  alt="Avatar Preview"
//                                  fill
//                                  className="object-cover"
//                               />
//                            ) : (
//                               <span className="text-2xl text-gray-400">👤</span>
//                            )}
//                         </div>

//                         {/* Upload Input */}
//                         <div className="grow">
//                            <input
//                               type="file"
//                               accept="image/*"
//                               onChange={handleImageUpload}
//                               className="block w-full text-sm text-gray-700 dark:text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-gray-800 dark:file:text-gray-200 cursor-pointer"
//                            />
//                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                               Upload a professional picture for your review
//                               card.
//                            </p>
//                         </div>
//                      </div>
//                   </div>
//                </div>

//                {/* --- Review Textarea --- */}
//                <div>
//                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
//                      Your Review <span className="text-red-500">*</span>
//                   </label>
//                   <textarea
//                      name="message"
//                      required
//                      rows="5"
//                      placeholder="Tell us what you loved about this service..."
//                      className="w-full px-4 py-3 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 resize-none shadow-inner"
//                   ></textarea>
//                </div>

//                {/* --- Submit Button --- */}
//                <div className="flex justify-end pt-2">
//                   <button
//                      type="submit"
//                      disabled={isSubmitting || isUploading} // আপলোড চলাকালীন বাটন ডিসেবল থাকবে
//                      className="bg-amber-600/90 hover:bg-amber-700 text-white px-8 py-2.5 rounded-md font-medium shadow-lg shadow-amber-500/30 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 border border-amber-500/50"
//                   >
//                      {isSubmitting ? (
//                         <>
//                            <svg
//                               className="animate-spin h-4 w-4 text-white"
//                               viewBox="0 0 24 24"
//                            >
//                               <circle
//                                  className="opacity-25"
//                                  cx="12"
//                                  cy="12"
//                                  r="10"
//                                  stroke="currentColor"
//                                  strokeWidth="4"
//                                  fill="none"
//                               ></circle>
//                               <path
//                                  className="opacity-75"
//                                  fill="currentColor"
//                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                               ></path>
//                            </svg>
//                            Submitting...
//                         </>
//                      ) : isUploading ? (
//                         "Uploading Image..."
//                      ) : (
//                         "Submit Review"
//                      )}
//                   </button>
//                </div>
//             </form>
//          )}
//       </div>
//    );
// }
