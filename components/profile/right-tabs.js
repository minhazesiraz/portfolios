"use client";

import { useState } from "react";

export default function RightTabs({ user }) {
   const [activeTab, setActiveTab] = useState("personal");

   const tabs = [
      { id: "personal", label: "Personal Info" },
      { id: "security", label: "Security" },
      { id: "orders", label: "Orders" },
      { id: "posts", label: "Posts" },
      { id: "settings", label: "Settings" }
   ];

   // Reusable input styles (Glassmorphism + rounded-md)
   const inputStyles =
      "w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400";
   const labelStyles =
      "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5";

   return (
      <div className="md:col-span-8 lg:col-span-9 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl flex flex-col">
         {/* Tabs Header */}
         <div className="flex overflow-x-auto hide-scrollbar border-b border-white/40 dark:border-gray-700/50 p-4 gap-2">
            {tabs.map((tab) => (
               <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 ${
                     activeTab === tab.id
                        ? "bg-blue-600/90 text-white shadow-lg shadow-blue-500/30 border border-blue-500/50"
                        : "bg-white/30 dark:bg-black/20 text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/40 border border-transparent hover:border-white/40 dark:hover:border-gray-600/50"
                  }`}
               >
                  {tab.label}
               </button>
            ))}
         </div>

         {/* Tab Content Area */}
         <div className="p-6 sm:p-8 flex-grow">
            {activeTab === "personal" && (
               <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                     Personal Information
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                     <div>
                        <label className={labelStyles}>Full Name</label>
                        <input
                           type="text"
                           defaultValue={user.name}
                           className={inputStyles}
                        />
                     </div>
                     <div>
                        <label className={labelStyles}>Username</label>
                        <input
                           type="text"
                           defaultValue={`${user.name?.toLowerCase().replace(/\s+/g, "") || "user"}`}
                           className={`${inputStyles} disabled:bg-gray-200 dark:disabled:bg-gray-700/50 disabled:text-gray-500 dark:disabled:text-gray-400 cursor-not-allowed`}
                           disabled
                        />
                     </div>
                     <div className="sm:col-span-2">
                        <label className={labelStyles}>Email Address</label>
                        <input
                           type="email"
                           defaultValue={user.email}
                           className={`${inputStyles} disabled:bg-gray-200 dark:disabled:bg-gray-700/50 disabled:text-gray-500 dark:disabled:text-gray-400 cursor-not-allowed`}
                           disabled
                        />
                     </div>
                     <div className="sm:col-span-2">
                        <label className={labelStyles}>Website</label>
                        <input
                           type="url"
                           defaultValue={user.website}
                           className={inputStyles}
                        />
                     </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                     <button className="bg-blue-600/90 hover:bg-blue-700/90 text-white px-8 py-3 rounded-md font-medium shadow-lg shadow-blue-500/30 border border-blue-500/50 transition-all active:scale-95">
                        Save Changes
                     </button>
                  </div>
               </div>
            )}

            {activeTab === "security" && (
               <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                     Security Settings
                  </h3>
                  <div className="space-y-5 max-w-md">
                     <div>
                        <label className={labelStyles}>Current Password</label>
                        <input
                           type="password"
                           placeholder="••••••••"
                           className={inputStyles}
                        />
                     </div>
                     <div>
                        <label className={labelStyles}>New Password</label>
                        <input
                           type="password"
                           placeholder="••••••••"
                           className={inputStyles}
                        />
                     </div>
                  </div>
                  <div className="mt-8">
                     <button className="bg-gray-900/90 dark:bg-white/90 text-white dark:text-gray-900 px-8 py-3 rounded-md font-medium hover:bg-gray-800 dark:hover:bg-gray-100 shadow-lg border border-gray-700/50 dark:border-gray-200/50 transition-all active:scale-95">
                        Update Password
                     </button>
                  </div>
               </div>
            )}

            {activeTab === "orders" && (
               <div className="animate-in fade-in duration-300 h-full flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                     Order History
                  </h3>
                  <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white/30 dark:bg-black/20 backdrop-blur-sm rounded-md border border-dashed border-gray-400/50 dark:border-gray-600/50">
                     <span className="text-4xl mb-3">📦</span>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">
                        No orders found yet.
                     </p>
                  </div>
               </div>
            )}

            {activeTab === "posts" && (
               <div className="animate-in fade-in duration-300 h-full flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                     My Posts
                  </h3>
                  <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white/30 dark:bg-black/20 backdrop-blur-sm rounded-md border border-dashed border-gray-400/50 dark:border-gray-600/50">
                     <span className="text-4xl mb-3">📝</span>
                     <p className="text-gray-700 dark:text-gray-300 font-medium">
                        You haven't published any posts.
                     </p>
                  </div>
               </div>
            )}

            {activeTab === "settings" && (
               <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                     Preferences
                  </h3>
                  <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm">
                     <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                           Dark Mode
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                           Toggle the visual appearance of the app.
                        </p>
                     </div>
                     <button className="bg-white/60 dark:bg-gray-800/80 backdrop-blur-md border border-white/80 dark:border-gray-600 text-gray-900 dark:text-white px-5 py-2.5 rounded-md font-medium hover:bg-white/80 dark:hover:bg-gray-700 transition-all shadow-sm">
                        Toggle Theme
                     </button>
                  </div>
               </div>
            )}
         </div>
      </div>
   );
}
