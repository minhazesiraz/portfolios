"use client";

import { useRef, useState } from "react";

export default function ProfilePage() {
   const [activeTab, setActiveTab] = useState("personal");

   // Modal states
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [selectedImage, setSelectedImage] = useState(null);
   const fileInputRef = useRef(null);

   const user = {
      name: "Minhaz E Siraz",
      email: "minhaz@example.com",
      website: "https://www.minhazesiraz.com/",
      role: "Admin",
      image: "https://i.ibb.co/4pDNDk1/avatar.png",
      joined: "January 2025"
   };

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

   // Handle image selection for the modal
   const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
         const imageUrl = URL.createObjectURL(file);
         setSelectedImage(imageUrl);
      }
   };

   return (
      // Full screen height with gradient background
      <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-200 overflow-y-auto">
         <div className="w-full max-w-6xl grid md:grid-cols-12 gap-6 lg:gap-8 my-auto">
            {/* ========================================= */}
            {/* LEFT SIDE - PROFILE CARD                  */}
            {/* ========================================= */}
            <div className="md:col-span-4 lg:col-span-3">
               <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl p-6 text-center sticky top-6">
                  <div className="relative inline-block">
                     <img
                        src={user.image}
                        alt={user.name}
                        className="w-32 h-32 mx-auto rounded-full border-4 border-white/50 dark:border-gray-700/50 shadow-md object-cover"
                     />
                     <span className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-white/80 dark:border-gray-800 rounded-full"></span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                     {user.name}
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
                     {user.email}
                  </p>

                  <div className="mt-4 flex justify-center">
                     <span className="px-4 py-1.5 text-xs font-semibold bg-white/60 dark:bg-black/40 text-blue-700 dark:text-blue-300 border border-white/40 dark:border-gray-600/50 rounded-md shadow-sm">
                        {user.role}
                     </span>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/40 dark:border-gray-700/50">
                     <p className="text-sm text-gray-700 dark:text-gray-300">
                        Member since{" "}
                        <span className="font-semibold text-gray-900 dark:text-white">
                           {user.joined}
                        </span>
                     </p>
                     <button
                        onClick={() => setIsModalOpen(true)}
                        className="mt-6 w-full bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 text-blue-700 dark:text-blue-400 py-2.5 rounded-md font-medium hover:bg-white/80 dark:hover:bg-black/60 transition-all duration-200"
                     >
                        Change Avatar
                     </button>
                  </div>
               </div>
            </div>

            {/* ========================================= */}
            {/* RIGHT SIDE - TABS & CONTENT               */}
            {/* ========================================= */}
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
                                 defaultValue="minhaz_siraz"
                                 className={inputStyles}
                              />
                           </div>
                           <div className="sm:col-span-2">
                              <label className={labelStyles}>
                                 Email Address
                              </label>
                              <input
                                 type="email"
                                 defaultValue={user.email}
                                 className={inputStyles}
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
                              <label className={labelStyles}>
                                 Current Password
                              </label>
                              <input
                                 type="password"
                                 placeholder="••••••••"
                                 className={inputStyles}
                              />
                           </div>
                           <div>
                              <label className={labelStyles}>
                                 New Password
                              </label>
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
         </div>

         {/* ========================================= */}
         {/* CHANGE AVATAR POPUP (MODAL)               */}
         {/* ========================================= */}
         {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity">
               <div className="w-full max-w-md bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl border border-white/50 dark:border-gray-600/50 rounded-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                  {/* Modal Header */}
                  <div className="flex justify-between items-center p-5 border-b border-white/40 dark:border-gray-700/50">
                     <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        Update Profile Picture
                     </h3>
                     <button
                        onClick={() => {
                           setIsModalOpen(false);
                           setSelectedImage(null);
                        }}
                        className="text-gray-500 hover:text-red-500 transition-colors text-xl font-bold"
                     >
                        &times;
                     </button>
                  </div>

                  {/* Modal Body */}
                  <div className="p-5">
                     {/* Guidelines Section */}
                     <div className="mb-5 bg-blue-50/50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-800/30 rounded-md p-4">
                        <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2 flex items-center gap-2">
                           ℹ️ Image Guidelines
                        </h4>
                        <ul className="text-xs text-gray-700 dark:text-gray-300 space-y-1 list-disc pl-4">
                           <li>
                              <strong>Dimensions:</strong> Recommended 400x400
                              pixels (1:1 Ratio).
                           </li>
                           <li>
                              <strong>File Size:</strong> Maximum 2MB limit.
                           </li>
                           <li>
                              <strong>Formats:</strong> JPEG, PNG, or WebP.
                           </li>
                        </ul>
                     </div>

                     {/* Upload & Crop Area */}
                     {!selectedImage ? (
                        // State 1: Before Image Selection
                        <div
                           className="border-2 border-dashed border-gray-400/50 dark:border-gray-600/50 rounded-md p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/50 dark:hover:bg-black/30 transition-all bg-white/30 dark:bg-black/10"
                           onClick={() => fileInputRef.current.click()}
                        >
                           <span className="text-4xl mb-3">📁</span>
                           <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                              Click to upload image
                           </p>
                           <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              or drag and drop here
                           </p>
                           <input
                              type="file"
                              accept="image/png, image/jpeg, image/webp"
                              className="hidden"
                              ref={fileInputRef}
                              onChange={handleImageChange}
                           />
                        </div>
                     ) : (
                        // State 2: Crop Editor UI
                        <div className="flex flex-col items-center">
                           <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                              Drag to reposition, use slider to zoom.
                           </p>

                           {/* Fake Crop Container */}
                           <div className="relative w-64 h-64 bg-black/10 dark:bg-black/30 rounded-full border-4 border-white/80 dark:border-gray-700 shadow-inner overflow-hidden flex items-center justify-center group">
                              <img
                                 src={selectedImage}
                                 alt="Crop preview"
                                 className="w-full h-full object-cover opacity-80 cursor-move"
                              />
                              {/* Grid Lines for Crop guidance */}
                              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity">
                                 <div className="border-r border-b border-white"></div>
                                 <div className="border-r border-b border-white"></div>
                                 <div className="border-b border-white"></div>
                                 <div className="border-r border-b border-white"></div>
                                 <div className="border-r border-b border-white"></div>
                                 <div className="border-b border-white"></div>
                                 <div className="border-r border-white"></div>
                                 <div className="border-r border-white"></div>
                                 <div></div>
                              </div>
                           </div>

                           {/* Zoom Slider */}
                           <div className="w-full mt-6 flex items-center gap-3 px-4">
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                 ➖
                              </span>
                              <input
                                 type="range"
                                 min="1"
                                 max="3"
                                 step="0.1"
                                 defaultValue="1"
                                 className="w-full h-1.5 bg-gray-300 dark:bg-gray-600 rounded-md appearance-none cursor-pointer outline-none"
                              />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                 ➕
                              </span>
                           </div>

                           <button
                              onClick={() => setSelectedImage(null)}
                              className="mt-4 text-xs font-medium text-red-500 hover:text-red-600 hover:underline"
                           >
                              Remove and choose another
                           </button>
                        </div>
                     )}
                  </div>

                  {/* Modal Footer */}
                  <div className="p-4 border-t border-white/40 dark:border-gray-700/50 flex justify-end gap-3 bg-white/30 dark:bg-black/20">
                     <button
                        onClick={() => {
                           setIsModalOpen(false);
                           setSelectedImage(null);
                        }}
                        className="px-5 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-800/50 border border-white/50 dark:border-gray-600/50 rounded-md hover:bg-white/80 dark:hover:bg-gray-700 transition-all"
                     >
                        Cancel
                     </button>
                     <button
                        disabled={!selectedImage}
                        className={`px-5 py-2 text-sm font-medium text-white rounded-md shadow-lg transition-all border ${
                           selectedImage
                              ? "bg-blue-600/90 border-blue-500/50 hover:bg-blue-700 active:scale-95"
                              : "bg-blue-400/50 border-transparent cursor-not-allowed"
                        }`}
                     >
                        Save Avatar
                     </button>
                  </div>
               </div>
            </div>
         )}
      </div>
   );
}
