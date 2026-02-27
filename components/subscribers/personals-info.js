"use client";

import { useState } from "react";
// Make sure this import path matches where you put the server action
import { updateUserPersonalsInfo } from "@/app/actions/administrator/user-acts";

export default function PersonalsInfo({ user }) {
   const [isSaving, setIsSaving] = useState(false);
   const [statusMessage, setStatusMessage] = useState({ text: "", type: "" });

   const handleSubmit = async (e) => {
      e.preventDefault();
      setIsSaving(true);
      setStatusMessage({ text: "", type: "" });

      // Grab the data from the form
      const formData = new FormData(e.target);

      // Call the server action
      const response = await updateUserPersonalsInfo(user._id, formData);

      if (response.success) {
         setStatusMessage({ text: response.message, type: "success" });
      } else {
         setStatusMessage({ text: response.message, type: "error" });
      }

      setIsSaving(false);

      // Optional: Clear the success message after 3 seconds
      if (response.success) {
         setTimeout(() => setStatusMessage({ text: "", type: "" }), 3000);
      }
   };

   return (
      <div className="animate-in fade-in duration-300">
         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            About You
         </h3>

         {/* Converted to a form */}
         <form onSubmit={handleSubmit}>
            <div className="grid sm:grid-cols-2 gap-6">
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Name (as per ID)
                  </label>
                  <input
                     type="text"
                     name="name" // Required for FormData
                     required
                     defaultValue={user.name}
                     suppressHydrationWarning // 🔴 FIX: এই লাইনটি যুক্ত করা হয়েছে
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Username
                  </label>
                  <input
                     type="text"
                     defaultValue={`${user.name?.toLowerCase().replace(/\s+/g, "") || "user"}`}
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 disabled:bg-gray-200 dark:disabled:bg-gray-700/50 disabled:text-gray-500 dark:disabled:text-gray-400 cursor-not-allowed"
                     disabled
                  />
               </div>

               <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Work email address
                  </label>
                  <input
                     type="email"
                     defaultValue={user.email}
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 disabled:bg-gray-200 dark:disabled:bg-gray-700/50 disabled:text-gray-500 dark:disabled:text-gray-400 cursor-not-allowed"
                     disabled
                  />
               </div>

               <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                     Web Address
                  </label>
                  <input
                     type="url"
                     name="website" // Required for FormData
                     defaultValue={user.website}
                     placeholder="https://en.wikipedia.org"
                     className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
               </div>
            </div>

            {/* Status Message Display */}
            {statusMessage.text && (
               <div
                  className={`mt-4 text-sm font-medium ${statusMessage.type === "success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
               >
                  {statusMessage.text}
               </div>
            )}

            <div className="mt-8 flex justify-end">
               <button
                  type="submit"
                  disabled={isSaving}
                  className="bg-blue-600/90 hover:bg-blue-700/90 text-white px-8 py-3 rounded-md font-medium shadow-lg shadow-blue-500/30 border border-blue-500/50 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
               >
                  {isSaving ? (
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
                        Saving...
                     </>
                  ) : (
                     "Save Changes"
                  )}
               </button>
            </div>
         </form>
      </div>
   );
}
