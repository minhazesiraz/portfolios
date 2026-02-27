"use client";

import ChangeAvatars from "@/modals/ChangeAvatars";
import Image from "next/image";
import { useRef, useState } from "react";
import { MdOutlineCloudUpload } from "react-icons/md";

export default function LeftCards({ user }) {
   // modals states
   const [isOpen, setIsOpen] = useState(false);
   const [selectedImage, setSelectedImage] = useState(null);
   const fileInputRef = useRef(null);

   return (
      <>
         <div className="md:col-span-4 lg:col-span-3">
            <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl p-6 text-center sticky">
               {/* AVATAR SECTION - Redesigned for maximum effectiveness */}
               <div className="relative inline-block group mb-2">
                  {/* Image Wrapper for Hover Effect */}
                  <div className="relative w-32 h-32 mx-auto rounded-full border-4 border-white/80 dark:border-gray-700/80 shadow-md overflow-hidden cursor-pointer">
                     <Image
                        width={128}
                        height={128}
                        src={
                           user.avatar || "https://i.ibb.co/4pDNDk1/avatar.png"
                        }
                        alt={user.name}
                        className="w-full h-full object-cover"
                     />
                     {/* Hover Overlay (Visible on Desktop) */}
                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                        <span className="text-white text-xs font-medium tracking-wide">
                           {/* Change Avatar */}
                           {/* Change Avatars */}
                           <MdOutlineCloudUpload className="text-3xl" />
                        </span>
                     </div>
                  </div>

                  {/* Online Indicator (Moved to Bottom Left) */}
                  <span className="absolute bottom-1 left-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full z-10"></span>

                  {/* Floating Edit Button (Persistent for Mobile, highly clickable) */}
                  <button
                     onClick={() => setIsOpen(true)}
                     suppressHydrationWarning // 🔴 FIX: এই লাইনটি যুক্ত করা হয়েছে
                     className="absolute bottom-0 right-0 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full border-4 border-white dark:border-gray-800 shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer z-10"
                     //  title="Change Avatars"
                  >
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                        />
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"
                        />
                     </svg>
                  </button>
               </div>

               <h2 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                  {user.name}
               </h2>
               <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
                  {user.email}
               </p>

               {/* Badges Container */}
               <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {/* Role Badge */}
                  <span className="px-4 py-1.5 text-xs font-semibold bg-white/60 dark:bg-black/40 text-blue-700 dark:text-blue-300 border border-white/40 dark:border-gray-600/50 rounded-md shadow-sm">
                     {user.role === "admin"
                        ? "Exec"
                        : user.role === "editor"
                          ? "Editor"
                          : "Subscriber"}
                  </span>

                  {/* Email Verification Status Badge */}
                  <span
                     className={`px-4 py-1.5 text-xs font-semibold border rounded-md shadow-sm ${
                        user.isVerified === true
                           ? "bg-white/60 dark:bg-black/40 text-blue-700 dark:text-blue-300 border-green-200/50 dark:border-green-800/50"
                           : "bg-white/60 dark:bg-black/40 text-blue-700 dark:text-blue-300 border-amber-200/50 dark:border-amber-800/50"
                     }`}
                  >
                     {user.role === "admin"
                        ? "Ultimate access"
                        : user.role === "editor"
                          ? "Limited access"
                          : "Limited access"}
                  </span>
               </div>

               {/* Joined Date (Cleaned up since button is moved) */}
               <div className="mt-6 pt-5 border-t border-white/40 dark:border-gray-700/50">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                     Joined on{" "}
                     <span className="font-semibold text-gray-900 dark:text-white">
                        {user.createdAt
                           ? new Date(user.createdAt).toLocaleDateString(
                                undefined,
                                {
                                   year: "numeric",
                                   month: "long",
                                   day: "numeric"
                                }
                             )
                           : "Unknown"}
                     </span>
                  </p>
               </div>
            </div>
         </div>
         <ChangeAvatars
            userId={user._id}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            fileInputRef={fileInputRef}
         />
      </>
   );
}
