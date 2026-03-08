// "use client";

// import { updatePassword } from "@/app/actions/subscribers/settings-acts"; // 🔴 সঠিক পাথ দিন
// import { useState, useTransition } from "react";

// export default function ChangePasswordModal({ isOpen, onClose, userId }) {
//    const [password, setPassword] = useState("");
//    const [showPassword, setShowPassword] = useState(false);
//    const [isPending, startTransition] = useTransition();

//    if (!isOpen) return null;

//    // 🔴 Validation Logic
//    const isLength = password.length >= 8;
//    const lowerCase = /[a-z]/.test(password);
//    const upperCase = /[A-Z]/.test(password);
//    const number = /[0-9]/.test(password);

//    // সবগুলো শর্ত পূরণ হলে তবেই বাটন এনাবল হবে
//    const isFormValid = isLength && lowerCase && upperCase && number;

//    const handleSubmit = (e) => {
//       e.preventDefault();
//       if (!isFormValid) return;

//       startTransition(async () => {
//          const res = await updatePassword(userId, password);
//          if (res.success) {
//             alert("✅ " + res.message);
//             setPassword(""); // ফর্ম রিসেট
//             onClose(); // মোডাল বন্ধ করা
//          } else {
//             alert("❌ " + res.error);
//          }
//       });
//    };

//    return (
//       // 🔴 Glassmorphism Background Effect
//       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 transition-all duration-300">
//          {/* 🔴 Glass Effect Modal Container */}
//          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/50 dark:border-gray-700 shadow-2xl w-full max-w-md rounded-2xl p-6 relative animate-in zoom-in-95">
//             {/* Close Button */}
//             <button
//                onClick={onClose}
//                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
//             >
//                <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth={2}
//                   stroke="currentColor"
//                   className="w-6 h-6"
//                >
//                   <path
//                      strokeLinecap="round"
//                      strokeLinejoin="round"
//                      d="M6 18L18 6M6 6l12 12"
//                   />
//                </svg>
//             </button>

//             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
//                Change Password
//             </h3>
//             <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
//                Create a strong, unique password to secure your account.
//             </p>

//             <form onSubmit={handleSubmit} className="space-y-6">
//                <div className="relative">
//                   {/* 🔴 Your Provided Input Code (with Dark Mode tweaks) */}
//                   <input
//                      id="password-desktop"
//                      type={showPassword ? "text" : "password"}
//                      name="password"
//                      value={password}
//                      placeholder="your password"
//                      className="peer relative h-12 w-full rounded border border-gray-300 dark:border-gray-600 bg-transparent px-4 pr-12 text-gray-700 dark:text-gray-200 placeholder-transparent outline-none transition-all autofill:bg-transparent invalid:border-pink-500 invalid:text-pink-500 focus:border-blue-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed"
//                      onChange={(e) => setPassword(e.target.value)}
//                   />
//                   <label
//                      htmlFor="password-desktop"
//                      className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-900 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-blue-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-gray-400 peer-disabled:before:bg-transparent"
//                   >
//                      Create a password
//                   </label>

//                   {/* Toggle Show/Hide Icon */}
//                   {showPassword ? (
//                      <svg
//                         onClick={() => setShowPassword(!showPassword)}
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-gray-400"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                      >
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                         />
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                         />
//                      </svg>
//                   ) : (
//                      <svg
//                         onClick={() => setShowPassword(!showPassword)}
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-gray-400"
//                         fill="none"
//                         viewBox="0 0 24 24"
//                         stroke="currentColor"
//                         strokeWidth="1.5"
//                      >
//                         <path
//                            strokeLinecap="round"
//                            strokeLinejoin="round"
//                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
//                         />
//                      </svg>
//                   )}

//                   {/* 🔴 Validation Requirements Text */}
//                   <div className="mt-3 text-sm space-y-1.5 p-3 bg-gray-50/50 dark:bg-black/20 rounded-md border border-gray-100 dark:border-gray-800">
//                      <small
//                         className={`flex items-center space-x-2 ${isLength ? "text-green-600 dark:text-green-400 font-medium" : "text-gray-500 dark:text-gray-400"}`}
//                      >
//                         <span>{isLength ? "✓" : "○"}</span>
//                         <span>At least 8 characters long</span>
//                      </small>
//                      <small
//                         className={`flex items-center space-x-2 ${lowerCase && upperCase && number ? "text-green-600 dark:text-green-400 font-medium" : "text-gray-500 dark:text-gray-400"}`}
//                      >
//                         <span>
//                            {lowerCase && upperCase && number ? "✓" : "○"}
//                         </span>
//                         <span>Use lowercase, uppercase, and numbers</span>
//                      </small>
//                   </div>
//                </div>

//                <button
//                   type="submit"
//                   disabled={!isFormValid || isPending}
//                   className="w-full bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-gray-900 px-6 py-3 rounded-lg font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                >
//                   {isPending ? "Updating..." : "Update Password"}
//                </button>
//             </form>
//          </div>
//       </div>
//    );
// }

"use client";

import { updatePassword } from "@/app/actions/subscribers/settings-acts";
import { useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";

// 🔴 NEW: NextAuth থেকে signOut ইমপোর্ট করা হলো
import { signOut } from "next-auth/react";

export default function ChangePasswordModal({ isOpen, onClose, userId }) {
   const [password, setPassword] = useState("");
   const [showPassword, setShowPassword] = useState(false);
   const [isPending, startTransition] = useTransition();
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
      setMounted(true);
   }, []);

   if (!isOpen || !mounted) return null;

   // Validation Logic
   const isLength = password.length >= 8;
   const lowerCase = /[a-z]/.test(password);
   const upperCase = /[A-Z]/.test(password);
   const number = /[0-9]/.test(password);

   const isFormValid = isLength && lowerCase && upperCase && number;

   const handleSubmit = (e) => {
      e.preventDefault();
      if (!isFormValid) return;

      startTransition(async () => {
         const res = await updatePassword(userId, password);
         if (res.success) {
            alert(
               "✅ " +
                  res.message +
                  " Please login again with your new password."
            );
            setPassword("");
            onClose();

            // 🔴 NEW: পাসওয়ার্ড সফলভাবে পরিবর্তন হওয়ার পর লগআউট করে দেওয়া
            // callbackUrl এ আপনার লগিন পেজের রাউট দিয়ে দিন (যেমন: '/login' বা '/signin')
            await signOut({ callbackUrl: "/login" });
         } else {
            alert("❌ " + res.error);
         }
      });
   };

   return createPortal(
      <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-all duration-300">
         <div className="bg-white/80 dark:bg-[#0f172a]/90 backdrop-blur-xl border border-white/50 dark:border-slate-700 shadow-2xl w-full max-w-md rounded-2xl p-6 relative animate-in zoom-in-95">
            {/* Close Button */}
            <button
               onClick={onClose}
               disabled={isPending} // আপডেট চলাকালীন ক্লোজ বাটন ডিজেবল থাকবে
               className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors disabled:opacity-50"
            >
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
                     d="M6 18L18 6M6 6l12 12"
                  />
               </svg>
            </button>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
               Change Password
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
               Create a strong, unique password to secure your account. You will
               be logged out after updating.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="relative">
                  <input
                     id="password-desktop"
                     type={showPassword ? "text" : "password"}
                     name="password"
                     value={password}
                     placeholder="your password"
                     className="peer relative h-12 w-full rounded border border-slate-300 dark:border-slate-600 bg-transparent px-4 pr-12 text-slate-700 dark:text-slate-200 placeholder-transparent outline-none transition-all autofill:bg-transparent invalid:border-pink-500 invalid:text-pink-500 focus:border-blue-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed"
                     onChange={(e) => setPassword(e.target.value)}
                  />
                  <label
                     htmlFor="password-desktop"
                     className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-[#0f172a] before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-blue-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                  >
                     Create a password
                  </label>

                  {showPassword ? (
                     <svg
                        onClick={() => setShowPassword(!showPassword)}
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-slate-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                     </svg>
                  ) : (
                     <svg
                        onClick={() => setShowPassword(!showPassword)}
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-slate-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                     </svg>
                  )}

                  <div className="mt-3 text-sm space-y-1.5 p-3 bg-slate-50/50 dark:bg-black/20 rounded-md border border-slate-100 dark:border-slate-800">
                     <small
                        className={`flex items-center space-x-2 ${isLength ? "text-emerald-600 dark:text-emerald-400 font-medium" : "text-slate-500 dark:text-slate-400"}`}
                     >
                        <span>{isLength ? "✓" : "○"}</span>
                        <span>At least 8 characters long</span>
                     </small>
                     <small
                        className={`flex items-center space-x-2 ${lowerCase && upperCase && number ? "text-emerald-600 dark:text-emerald-400 font-medium" : "text-slate-500 dark:text-slate-400"}`}
                     >
                        <span>
                           {lowerCase && upperCase && number ? "✓" : "○"}
                        </span>
                        <span>Use lowercase, uppercase, and numbers</span>
                     </small>
                  </div>
               </div>

               <button
                  type="submit"
                  disabled={!isFormValid || isPending}
                  className="w-full bg-slate-900 hover:bg-black dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 px-6 py-3 rounded-lg font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
               >
                  {isPending ? "Updating & Logging out..." : "Update Password"}
               </button>
            </form>
         </div>
      </div>,
      document.body
   );
}
