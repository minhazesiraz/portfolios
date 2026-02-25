"use client";

import { useState } from "react";

export default function Reviews({ user }) {
   const [rating, setRating] = useState(5);
   const [hoverRating, setHoverRating] = useState(0);
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [statusMessage, setStatusMessage] = useState({ text: "", type: "" });

   const handleSubmit = async (e) => {
      e.preventDefault();
      setIsSubmitting(true);
      setStatusMessage({ text: "", type: "" });

      // ফর্ম থেকে ডেটা সংগ্রহ
      const formData = new FormData(e.target);
      const reviewData = {
         name: user?.name || "Anonymous",
         avatar: user?.avatar || "https://i.ibb.co/4pDNDk1/avatar.png",
         designation: formData.get("designation"),
         company: formData.get("company"),
         message: formData.get("message"),
         rating: rating
      };

      console.log("Submitting Review:", reviewData);

      // সিমুলেটেড API কল (এখানে আপনার আসল ডাটাবেস ফাংশন কল করবেন)
      setTimeout(() => {
         setIsSubmitting(false);
         setStatusMessage({
            text: "Thank you! Your review has been submitted.",
            type: "success"
         });
         e.target.reset(); // ফর্ম ক্লিয়ার করা
         setRating(5);
      }, 1500);
   };

   return (
      <div className="animate-in fade-in duration-300">
         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Share Your Experience
         </h3>
         <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            We value your feedback. Let us know how your experience was!
         </p>

         <form onSubmit={handleSubmit} className="space-y-6">
            {/* --- Star Rating Section --- */}
            <div className="p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm flex flex-col items-center justify-center text-center">
               <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                  How would you rate your experience?
               </label>
               <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                     <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="transition-transform hover:scale-110 focus:outline-none"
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
                           className={`w-10 h-10 ${
                              (hoverRating || rating) >= star
                                 ? "text-yellow-500 drop-shadow-md"
                                 : "text-gray-400 dark:text-gray-500"
                           } transition-colors duration-200`}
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
               <p className="mt-3 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {rating === 5
                     ? "Excellent! 🌟"
                     : rating === 4
                       ? "Very Good! ✨"
                       : rating === 3
                         ? "Average 😐"
                         : rating === 2
                           ? "Poor 😕"
                           : "Terrible 😞"}
               </p>
            </div>

            {/* --- Professional Info Section --- */}
            <div className="grid sm:grid-cols-2 gap-6">
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Your Designation / Job Title{" "}
                     <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     name="designation"
                     required
                     placeholder="e.g. Junior Software Engineer"
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     name="company"
                     required
                     placeholder="e.g. Stripe"
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
               </div>
            </div>

            {/* --- Message / Review Section --- */}
            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Your Review <span className="text-red-500">*</span>
               </label>
               <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Tell us what you loved about working with us..."
                  className="w-full px-4 py-3 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 resize-none"
               ></textarea>
            </div>

            {/* --- Status Message --- */}
            {statusMessage.text && (
               <div
                  className={`text-sm font-medium p-3 rounded-md border ${
                     statusMessage.type === "success"
                        ? "bg-green-50/50 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-800/50 dark:text-green-400"
                        : "bg-red-50/50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800/50 dark:text-red-400"
                  }`}
               >
                  {statusMessage.text}
               </div>
            )}

            {/* --- Submit Button --- */}
            <div className="flex justify-end pt-2">
               <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600/90 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium shadow-lg shadow-blue-500/30 border border-blue-500/50 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
               >
                  {isSubmitting ? (
                     <>
                        <svg
                           className="animate-spin h-4 w-4 text-white"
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
                        Submitting...
                     </>
                  ) : (
                     "Submit Review"
                  )}
               </button>
            </div>
         </form>
      </div>
   );
}
