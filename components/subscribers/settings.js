// "use client";

// import {
//    requestAccountDeletion,
//    updateNotificationSettings
// } from "@/app/actions/subscribers/settings-acts";
// import ChangePasswordModal from "@/modals/ChangePassword";
// import { useEffect, useState, useTransition } from "react";

// export default function Settings({ user }) {
//    const [, startTransition] = useTransition(); // isPending সরিয়ে দেওয়া হয়েছে

//    // থিম এবং নোটিফিকেশনের স্টেট
//    const [isDarkMode, setIsDarkMode] = useState(false);
//    const [mounted, setMounted] = useState(false);
//    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

//    const [emailNotifs, setEmailNotifs] = useState(
//       user?.emailNotifications ?? true
//    );

//    //  please remove dark mode features from
//    //  global.CSS
//    //  route layout.js
//    //  and here

//    // 🔴 NEW: দুটি আলাদা লোডিং স্টেট (যাতে একটির সাথে অন্যটি ক্ল্যাশ না করে)
//    const [isEmailUpdating, setIsEmailUpdating] = useState(false);
//    const [isDeleting, setIsDeleting] = useState(false);

//    // ১. পেজ লোড হলে ব্রাউজার বা সিস্টেমের থিম চেক করা
//    useEffect(() => {
//       setMounted(true);
//       const savedTheme = localStorage.getItem("theme");
//       const systemPrefersDark = window.matchMedia(
//          "(prefers-color-scheme: dark)"
//       ).matches;

//       if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
//          setIsDarkMode(true);
//          document.documentElement.classList.add("dark");
//       } else {
//          setIsDarkMode(false);
//          document.documentElement.classList.remove("dark");
//       }
//    }, []);

//    // ২. ডার্ক মোড টগল হ্যান্ডলার
//    const toggleDarkMode = () => {
//       const newMode = !isDarkMode;
//       setIsDarkMode(newMode);

//       if (newMode) {
//          document.documentElement.classList.add("dark");
//          localStorage.setItem("theme", "dark");
//       } else {
//          document.documentElement.classList.remove("dark");
//          localStorage.setItem("theme", "light");
//       }
//    };

//    // ৩. ইমেইল নোটিফিকেশন হ্যান্ডলার (শুধুমাত্র isEmailUpdating ট্রু হবে)
//    const handleEmailToggle = () => {
//       const newValue = !emailNotifs;
//       setEmailNotifs(newValue);
//       setIsEmailUpdating(true); // 🔴 শুধু ইমেইলের লোডিং শুরু

//       startTransition(async () => {
//          const res = await updateNotificationSettings(user._id, newValue);
//          setIsEmailUpdating(false); // 🔴 ইমেইলের লোডিং শেষ

//          if (!res.success) {
//             setEmailNotifs(!newValue);
//             alert("❌ Failed to save preference. Please try again.");
//          }
//       });
//    };

//    // ৪. একাউন্ট ডিলিট রিকোয়েস্ট হ্যান্ডলার (শুধুমাত্র isDeleting ট্রু হবে)
//    const handleDeleteAccount = () => {
//       const isConfirmed = window.confirm(
//          "Are you absolutely sure you want to delete your account? This action cannot be undone and all your data will be lost."
//       );

//       if (isConfirmed) {
//          setIsDeleting(true); // 🔴 শুধু ডিলিট বাটনের লোডিং শুরু

//          startTransition(async () => {
//             const res = await requestAccountDeletion(user._id);
//             setIsDeleting(false); // 🔴 ডিলিট বাটনের লোডিং শেষ

//             if (res.success) {
//                alert("✅ " + res.message);
//             } else {
//                alert("❌ " + res.error);
//             }
//          });
//       }
//    };

//    // টগল সুইচের জন্য রিইউজেবল কম্পোনেন্ট
//    const ToggleSwitch = ({ enabled, onChange, isLoading }) => (
//       <button
//          type="button"
//          onClick={onChange}
//          disabled={isLoading}
//          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
//             enabled ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
//          } ${isLoading ? "opacity-70 cursor-wait" : ""}`}
//       >
//          <span
//             className={`pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out flex items-center justify-center ${
//                enabled ? "translate-x-5" : "translate-x-0"
//             }`}
//          >
//             {isLoading && (
//                <svg
//                   className={`animate-spin h-3 w-3 ${enabled ? "text-blue-600" : "text-gray-500"}`}
//                   viewBox="0 0 24 24"
//                >
//                   <circle
//                      className="opacity-25"
//                      cx="12"
//                      cy="12"
//                      r="10"
//                      stroke="currentColor"
//                      strokeWidth="4"
//                      fill="none"
//                   ></circle>
//                   <path
//                      className="opacity-75"
//                      fill="currentColor"
//                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                   ></path>
//                </svg>
//             )}
//          </span>
//       </button>
//    );

//    if (!mounted)
//       return (
//          <div className="animate-pulse w-full h-40 bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
//       );

//    return (
//       <div className="animate-in fade-in duration-300 max-w-3xl space-y-8">
//          <div>
//             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
//                Account Settings
//             </h3>
//             <p className="text-sm text-gray-600 dark:text-gray-400">
//                Manage your account preferences and security. Changes are saved
//                automatically.
//             </p>
//          </div>

//          <div className="space-y-8">
//             {/* --- Appearance Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
//                   Appearance
//                </h4>
//                <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//                         🌙 Dark Mode
//                      </h4>
//                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                         Toggle the visual appearance of the app to reduce eye
//                         strain.
//                      </p>
//                   </div>
//                   <ToggleSwitch
//                      enabled={isDarkMode}
//                      onChange={toggleDarkMode}
//                      isLoading={false}
//                   />
//                </div>
//             </div>

//             {/* --- Notifications Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
//                   Notifications
//                </h4>
//                <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//                         📧 Email Alerts
//                      </h4>
//                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                         Receive important updates regarding your project status
//                         and invoices.
//                      </p>
//                   </div>
//                   <ToggleSwitch
//                      enabled={emailNotifs}
//                      onChange={handleEmailToggle}
//                      isLoading={isEmailUpdating}
//                   />
//                </div>
//             </div>

//             {/* --- Security Section --- */}
//             {/* <div>
//                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
//                   Security
//                </h4>
//                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40 gap-4">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//                         🔑 Password
//                      </h4>
//                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                         Ensure your account is using a long, random password to
//                         stay secure.
//                      </p>
//                   </div>
//                   <button
//                      onClick={() => alert("Password change UI will open here!")}
//                      className="whitespace-nowrap bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-5 py-2.5 rounded-md font-semibold text-sm transition-colors border border-gray-200 dark:border-gray-700 shadow-sm"
//                   >
//                      Change Password
//                   </button>
//                </div>
//             </div> */}
//             {/* --- Security Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
//                   Security
//                </h4>
//                {/* 🔴 হোভার ইফেক্ট এবং ট্রানজিশন অ্যাড করা হয়েছে অন্যান্য সেকশনের মতো */}
//                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40 gap-4">
//                   {/* 🔴 টেক্সট কন্টেইনার (অন্য সেকশনগুলোর সাথে ম্যাচ করে) */}
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//                         🔑 Password
//                      </h4>
//                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                         Ensure your account is using a strong, random password
//                         to stay secure.
//                      </p>
//                   </div>

//                   {/* 🔴 প্রিমিয়াম বাটন ডিজাইন (অ্যাকটিভ স্কেল ইফেক্ট সহ) */}
//                   <button
//                      onClick={() => setIsPasswordModalOpen(true)}
//                      className="whitespace-nowrap bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-gray-900 px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
//                   >
//                      Change Password
//                      {/* ছোট্ট একটি সিকিউরিটি আইকন বাটনের ভেতরে */}
//                      <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         strokeWidth={2.5}
//                         stroke="currentColor"
//                         className="w-4 h-4"
//                      >
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
//                         />
//                      </svg>
//                   </button>
//                </div>
//             </div>

//             {/* --- Danger Zone Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-red-500/80 dark:text-red-400/80 uppercase tracking-wider mb-3 px-1">
//                   Danger Zone
//                </h4>
//                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-red-50/40 dark:bg-red-900/10 backdrop-blur-sm rounded-xl border border-red-200/50 dark:border-red-800/30 shadow-sm gap-4 transition-all">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-red-700 dark:text-red-400 flex items-center gap-2">
//                         ⚠️ Delete Account Request
//                      </h4>
//                      <p className="text-sm text-red-600/80 dark:text-red-300/80 mt-1">
//                         Permanently delete your account and all associated data.
//                         This action cannot be undone.
//                      </p>
//                   </div>
//                   <button
//                      onClick={handleDeleteAccount}
//                      // 🔴 FIX: এখানে এখন নির্দিষ্ট isDeleting স্টেট ব্যবহার করা হয়েছে
//                      disabled={isDeleting || user?.deletionRequested}
//                      className="whitespace-nowrap bg-red-600/90 hover:bg-red-700 text-white px-5 py-2.5 rounded-md font-medium shadow-md shadow-red-500/20 transition-all active:scale-95 border border-red-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                      {isDeleting
//                         ? "Processing..."
//                         : user?.deletionRequested
//                           ? "Request Pending"
//                           : "Request Deletion"}
//                   </button>
//                </div>
//             </div>
//          </div>
//          {/* 🔴 মোডাল রেন্ডার করা হচ্ছে */}
//          <ChangePasswordModal
//             isOpen={isPasswordModalOpen}
//             onClose={() => setIsPasswordModalOpen(false)}
//             userId={user._id}
//          />
//       </div>
//    );
// }

"use client";

import {
   requestAccountDeletion,
   updateNotificationSettings
} from "@/app/actions/subscribers/settings-acts";
import ChangePasswordModal from "@/modals/ChangePassword";
import { useEffect, useState, useTransition } from "react";

export default function Settings({ user }) {
   const [, startTransition] = useTransition();

   // 🔴 স্টেটসমূহ
   const [isDarkMode, setIsDarkMode] = useState(false);
   const [mounted, setMounted] = useState(false);
   const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

   const [emailNotifs, setEmailNotifs] = useState(
      user?.emailNotifications ?? true
   );
   const [isEmailUpdating, setIsEmailUpdating] = useState(false);
   const [isDeleting, setIsDeleting] = useState(false);

   // 🔴 ১. পেজ লোড হলে ব্রাউজার বা সিস্টেমের থিম চেক করা এবং লোডিং সরানো
   useEffect(() => {
      setMounted(true); // এর জন্যই আগে লোডিংয়ে আটকে ছিল

      // আপনার দেওয়া লজিক অনুযায়ী কারেন্ট থিম চেক করা
      const isDark =
         localStorage.theme === "dark" ||
         (!("theme" in localStorage) &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

      setIsDarkMode(isDark);
   }, []);

   // 🔴 ২. বাটনে ক্লিক করলে থিম পরিবর্তন করার ফাংশন (আপনার দেওয়া লজিক)
   const toggleTheme = () => {
      if (isDarkMode) {
         // লাইট মোডে যাচ্ছে
         document.documentElement.classList.remove("dark");
         localStorage.theme = "light";
         setIsDarkMode(false);
      } else {
         // ডার্ক মোডে যাচ্ছে
         document.documentElement.classList.add("dark");
         localStorage.theme = "dark";
         setIsDarkMode(true);
      }
   };

   // ৩. ইমেইল নোটিফিকেশন হ্যান্ডলার
   const handleEmailToggle = () => {
      const newValue = !emailNotifs;
      setEmailNotifs(newValue);
      setIsEmailUpdating(true);

      startTransition(async () => {
         const res = await updateNotificationSettings(user._id, newValue);
         setIsEmailUpdating(false);

         if (!res.success) {
            setEmailNotifs(!newValue);
            alert("❌ Failed to save preference. Please try again.");
         }
      });
   };

   // ৪. একাউন্ট ডিলিট রিকোয়েস্ট হ্যান্ডলার
   const handleDeleteAccount = () => {
      const isConfirmed = window.confirm(
         "Are you absolutely sure you want to delete your account? This action cannot be undone and all your data will be lost."
      );

      if (isConfirmed) {
         setIsDeleting(true);

         startTransition(async () => {
            const res = await requestAccountDeletion(user._id);
            setIsDeleting(false);

            if (res.success) {
               alert("✅ " + res.message);
            } else {
               alert("❌ " + res.error);
            }
         });
      }
   };

   // টগল সুইচের জন্য রিইউজেবল কম্পোনেন্ট
   const ToggleSwitch = ({ enabled, onChange, isLoading }) => (
      <button
         type="button"
         onClick={onChange}
         disabled={isLoading}
         className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            enabled ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
         } ${isLoading ? "opacity-70 cursor-wait" : ""}`}
      >
         <span
            className={`pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out flex items-center justify-center ${
               enabled ? "translate-x-5" : "translate-x-0"
            }`}
         >
            {isLoading && (
               <svg
                  className={`animate-spin h-3 w-3 ${enabled ? "text-blue-600" : "text-gray-500"}`}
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
                  />
                  <path
                     className="opacity-75"
                     fill="currentColor"
                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
               </svg>
            )}
         </span>
      </button>
   );

   if (!mounted)
      return (
         <div className="animate-pulse w-full h-40 bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
      );

   return (
      <div className="animate-in fade-in duration-300 max-w-3xl space-y-8">
         <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
               Account Settings
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
               Manage your account preferences and security. Changes are saved
               automatically.
            </p>
         </div>

         <div className="space-y-8">
            {/* --- Appearance Section --- */}
            <div>
               <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
                  Appearance
               </h4>
               <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40">
                  <div>
                     <h4 className="font-semibold text-gray-900 dark:text-white">
                        🌙 Dark Mode
                     </h4>
                     <p className="text-sm text-gray-600 dark:text-gray-400">
                        Toggle the visual appearance of the system.
                     </p>
                  </div>

                  {/* 🔴 ডার্ক মোড টগল বাটন */}
                  <button
                     onClick={toggleTheme}
                     className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${
                        isDarkMode
                           ? "bg-blue-600"
                           : "bg-gray-300 dark:bg-gray-600"
                     }`}
                  >
                     <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 mt-0.5 ${
                           isDarkMode ? "translate-x-5" : "translate-x-0.5"
                        }`}
                     />
                  </button>
               </div>
            </div>

            {/* --- Notifications Section --- */}
            <div>
               <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
                  Notifications
               </h4>
               <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40">
                  <div className="pr-4">
                     <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        📧 Email Alerts
                     </h4>
                     <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Receive important updates regarding your project status
                        and invoices.
                     </p>
                  </div>
                  <ToggleSwitch
                     enabled={emailNotifs}
                     onChange={handleEmailToggle}
                     isLoading={isEmailUpdating}
                  />
               </div>
            </div>

            {/* --- Security Section --- */}
            <div>
               <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
                  Security
               </h4>
               <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-black/40 gap-4">
                  <div className="pr-4">
                     <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        🔑 Password
                     </h4>
                     <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Ensure your account is using a strong, random password
                        to stay secure.
                     </p>
                  </div>
                  <button
                     onClick={() => setIsPasswordModalOpen(true)}
                     className="whitespace-nowrap bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-gray-900 px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                     Change Password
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
                           d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                        />
                     </svg>
                  </button>
               </div>
            </div>

            {/* --- Danger Zone Section --- */}
            <div>
               <h4 className="text-sm font-bold text-red-500/80 dark:text-red-400/80 uppercase tracking-wider mb-3 px-1">
                  Danger Zone
               </h4>
               <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-red-50/40 dark:bg-red-900/10 backdrop-blur-sm rounded-xl border border-red-200/50 dark:border-red-800/30 shadow-sm gap-4 transition-all">
                  <div className="pr-4">
                     <h4 className="font-semibold text-red-700 dark:text-red-400 flex items-center gap-2">
                        ⚠️ Delete Account Request
                     </h4>
                     <p className="text-sm text-red-600/80 dark:text-red-300/80 mt-1">
                        Permanently delete your account and all associated data.
                        This action cannot be undone.
                     </p>
                  </div>
                  <button
                     onClick={handleDeleteAccount}
                     disabled={isDeleting || user?.deletionRequested}
                     className="whitespace-nowrap bg-red-600/90 hover:bg-red-700 text-white px-5 py-2.5 rounded-md font-medium shadow-md shadow-red-500/20 transition-all active:scale-95 border border-red-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                     {isDeleting
                        ? "Processing..."
                        : user?.deletionRequested
                          ? "Request Pending"
                          : "Request Deletion"}
                  </button>
               </div>
            </div>
         </div>

         <ChangePasswordModal
            isOpen={isPasswordModalOpen}
            onClose={() => setIsPasswordModalOpen(false)}
            userId={user._id}
         />
      </div>
   );
}
