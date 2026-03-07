// export default function Settings() {
//    return (
//       <div className="animate-in fade-in duration-300">
//          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
//             Preferences
//          </h3>
//          <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm">
//             <div>
//                <h4 className="font-semibold text-gray-900 dark:text-white">
//                   Dark Mode
//                </h4>
//                <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
//                   Toggle the visual appearance of the app.
//                </p>
//             </div>
//             <button className="bg-white/60 dark:bg-gray-800/80 backdrop-blur-md border border-white/80 dark:border-gray-600 text-gray-900 dark:text-white px-5 py-2.5 rounded-md font-medium hover:bg-white/80 dark:hover:bg-gray-700 transition-all shadow-sm">
//                Toggle Theme
//             </button>
//          </div>
//       </div>
//    );
// }

// "use client";

// import { useState } from "react";

// export default function Settings() {
//    // UI-এর টগল ইফেক্ট দেখানোর জন্য স্টেট
//    const [isDarkMode, setIsDarkMode] = useState(true);
//    const [emailNotifs, setEmailNotifs] = useState(true);

//    // টগল সুইচের জন্য রিইউজেবল কম্পোনেন্ট
//    const ToggleSwitch = ({ enabled, onChange }) => (
//       <button
//          type="button"
//          onClick={onChange}
//          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
//             enabled ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
//          }`}
//       >
//          <span
//             className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
//                enabled ? "translate-x-5" : "translate-x-0"
//             }`}
//          />
//       </button>
//    );

//    return (
//       <div className="animate-in fade-in duration-300 max-w-3xl">
//          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
//             Account Settings
//          </h3>

//          <div className="space-y-6">
//             {/* --- Appearance Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
//                   Appearance
//                </h4>
//                <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/50 dark:hover:bg-black/40">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//                         🌙 Dark Mode
//                      </h4>
//                      <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
//                         Toggle the visual appearance of the app to reduce eye
//                         strain.
//                      </p>
//                   </div>
//                   <ToggleSwitch
//                      enabled={isDarkMode}
//                      onChange={() => setIsDarkMode(!isDarkMode)}
//                   />
//                </div>
//             </div>

//             {/* --- Notifications Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
//                   Notifications
//                </h4>
//                <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/50 dark:hover:bg-black/40">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//                         📧 Email Alerts
//                      </h4>
//                      <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
//                         Receive email updates about your account activity and
//                         new articles.
//                      </p>
//                   </div>
//                   <ToggleSwitch
//                      enabled={emailNotifs}
//                      onChange={() => setEmailNotifs(!emailNotifs)}
//                   />
//                </div>
//             </div>

//             {/* --- Danger Zone Section --- */}
//             <div>
//                <h4 className="text-sm font-bold text-red-500/80 dark:text-red-400/80 uppercase tracking-wider mb-3 px-1">
//                   Danger Zone
//                </h4>
//                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-red-50/40 dark:bg-red-900/10 backdrop-blur-sm rounded-md border border-red-200/50 dark:border-red-800/30 shadow-sm gap-4 transition-all">
//                   <div className="pr-4">
//                      <h4 className="font-semibold text-red-700 dark:text-red-400 flex items-center gap-2">
//                         ⚠️ Delete Account Request
//                      </h4>
//                      <p className="text-sm text-red-600/80 dark:text-red-300/80 mt-1">
//                         Permanently delete your account and all associated data.
//                         This action cannot be undone.
//                      </p>
//                   </div>
//                   <button className="whitespace-nowrap bg-red-600/90 hover:bg-red-700 text-white px-5 py-2.5 rounded-md font-medium shadow-md shadow-red-500/20 transition-all active:scale-95 border border-red-500/50">
//                      Request Deletion
//                   </button>
//                </div>
//             </div>

//             {/* Save Preferences Button */}
//             <div className="pt-4 flex justify-end">
//                <button className="bg-blue-600/90 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-medium shadow-lg shadow-blue-500/30 transition-all active:scale-95 border border-blue-500/50">
//                   Save Preferences
//                </button>
//             </div>
//          </div>
//       </div>
//    );
// }

"use client";

import { useEffect, useState } from "react";

export default function Settings() {
   const [isDarkMode, setIsDarkMode] = useState(false);
   const [emailNotifs, setEmailNotifs] = useState(true);
   const [isSaving, setIsSaving] = useState(false);

   // ১. পেজ লোড হলে Local Storage থেকে থিম চেক করা
   useEffect(() => {
      // লোকাল স্টোরেজ থেকে থিমের বর্তমান ভ্যালু নেওয়া (dark, light, বা system)
      const savedTheme = localStorage.getItem("theme");

      if (savedTheme === "dark") {
         setIsDarkMode(true);
      } else if (savedTheme === "light") {
         setIsDarkMode(false);
      } else {
         // যদি "system" থাকে বা কোনো কিছু সেট করা না থাকে, তাহলে ডিভাইসের থিম চেক করবে
         const systemPrefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
         ).matches;
         setIsDarkMode(systemPrefersDark);
      }

      // ইমেইল নোটিফিকেশন প্রেফারেন্স (ঐচ্ছিক)
      const savedNotifs = localStorage.getItem("emailNotifs");
      if (savedNotifs !== null) {
         setEmailNotifs(JSON.parse(savedNotifs));
      }
   }, []);

   // ২. ডার্ক মোড টগল হ্যান্ডলার
   const toggleDarkMode = () => {
      const newMode = !isDarkMode;
      setIsDarkMode(newMode);

      if (newMode) {
         document.documentElement.classList.add("dark");
         localStorage.setItem("theme", "dark"); // স্টোরেজে 'dark' সেভ হবে
      } else {
         document.documentElement.classList.remove("dark");
         localStorage.setItem("theme", "light"); // স্টোরেজে 'light' সেভ হবে
      }

      // অন্য কোনো কম্পোনেন্ট যদি থিম চেঞ্জের উপর ডিপেন্ড করে, তাকে জানানোর জন্য ইভেন্ট ফায়ার করা
      window.dispatchEvent(new Event("storage"));
   };

   // ৩. সেটিংস সেভ হ্যান্ডলার
   const handleSavePreferences = () => {
      setIsSaving(true);

      // ডাটাবেস বা লোকাল স্টোরেজে সেভ করার লজিক
      localStorage.setItem("emailNotifs", JSON.stringify(emailNotifs));

      setTimeout(() => {
         setIsSaving(false);
         alert("✅ Your preferences have been saved successfully!");
      }, 1000);
   };

   // ৪. একাউন্ট ডিলিট হ্যান্ডলার
   const handleDeleteAccount = () => {
      const isConfirmed = window.confirm(
         "Are you absolutely sure you want to delete your account? This action cannot be undone and all your data will be lost."
      );

      if (isConfirmed) {
         alert(
            "Account deletion request submitted. Support will contact you shortly."
         );
      }
   };

   // টগল সুইচের জন্য রিইউজেবল কম্পোনেন্ট
   const ToggleSwitch = ({ enabled, onChange }) => (
      <button
         type="button"
         onClick={onChange}
         className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            enabled ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
         }`}
      >
         <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
               enabled ? "translate-x-5" : "translate-x-0"
            }`}
         />
      </button>
   );

   return (
      <div className="animate-in fade-in duration-300 max-w-3xl">
         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Account Settings
         </h3>

         <div className="space-y-6">
            {/* --- Appearance Section --- */}
            <div>
               <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
                  Appearance
               </h4>
               <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/50 dark:hover:bg-black/40">
                  <div className="pr-4">
                     <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        🌙 Dark Mode
                     </h4>
                     <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                        Toggle the visual appearance of the app to reduce eye
                        strain.
                     </p>
                  </div>
                  <ToggleSwitch
                     enabled={isDarkMode}
                     onChange={toggleDarkMode} // 🔴 লজিক কানেক্ট করা হলো
                  />
               </div>
            </div>

            {/* --- Notifications Section --- */}
            <div>
               <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">
                  Notifications
               </h4>
               <div className="flex items-center justify-between p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-md border border-white/50 dark:border-gray-600/50 shadow-sm transition-all hover:bg-white/50 dark:hover:bg-black/40">
                  <div className="pr-4">
                     <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        📧 Email Alerts
                     </h4>
                     <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                        Receive email updates about your account activity and
                        new articles.
                     </p>
                  </div>
                  <ToggleSwitch
                     enabled={emailNotifs}
                     onChange={() => setEmailNotifs(!emailNotifs)}
                  />
               </div>
            </div>

            {/* --- Danger Zone Section --- */}
            <div>
               <h4 className="text-sm font-bold text-red-500/80 dark:text-red-400/80 uppercase tracking-wider mb-3 px-1">
                  Danger Zone
               </h4>
               <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-red-50/40 dark:bg-red-900/10 backdrop-blur-sm rounded-md border border-red-200/50 dark:border-red-800/30 shadow-sm gap-4 transition-all">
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
                     className="whitespace-nowrap bg-red-600/90 hover:bg-red-700 text-white px-5 py-2.5 rounded-md font-medium shadow-md shadow-red-500/20 transition-all active:scale-95 border border-red-500/50"
                  >
                     Request Deletion
                  </button>
               </div>
            </div>

            {/* Save Preferences Button */}
            <div className="pt-4 flex justify-end">
               <button
                  onClick={handleSavePreferences}
                  disabled={isSaving}
                  className="bg-blue-600/90 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-medium shadow-lg shadow-blue-500/30 transition-all active:scale-95 border border-blue-500/50 disabled:opacity-70 flex items-center gap-2"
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
                     "Save Preferences"
                  )}
               </button>
            </div>
         </div>
      </div>
   );
}
