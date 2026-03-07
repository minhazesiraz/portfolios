"use client";

import { saveUploadedFile } from "@/app/actions/administrator/allocate-orders-acts"; // 🔴 সঠিক পাথ দিন
import { deleteFileFromDatabase } from "@/app/actions/subscribers/files&assets-tabs-acts";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function FilesTabs({ order }) {
   const router = useRouter();
   const [isUploading, setIsUploading] = useState(false);
   const [uploadProgress, setUploadProgress] = useState(0);
   const [isPending, startTransition] = useTransition();
   const [deletingFileId, setDeletingFileId] = useState(null); // লোডিং স্পিনারের জন্য

   // 🔴 ফাইলগুলোকে দুই ভাগে ভাগ করা (Admin এবং Client)
   const adminFiles =
      order.files?.filter((f) => f.uploadedBy === "Developer") || [];
   const clientFiles =
      order.files?.filter((f) => f.uploadedBy === "Client") || [];

   // ফাইলের আইকন
   const getFileIcon = (type) => {
      const t = type?.toLowerCase();
      if (t?.includes("zip") || t?.includes("rar")) return "📦";
      if (t?.includes("pdf")) return "📄";
      if (t?.includes("image") || t?.includes("png") || t?.includes("jpg"))
         return "🖼️";
      if (t?.includes("doc") || t?.includes("txt")) return "📝";
      return "📁";
   };

   // 🔴 Direct Google Drive Upload Handler
   const handleFileUpload = async (e) => {
      const selectedFile = e.target.files[0];
      if (!selectedFile) return;

      setIsUploading(true);
      setUploadProgress(0);

      // ডামি প্রগ্রেস বার অ্যানিমেশন
      const interval = setInterval(() => {
         setUploadProgress((prev) => (prev >= 90 ? 90 : prev + 10));
      }, 500);

      try {
         const formData = new FormData();
         formData.append("file", selectedFile);
         formData.append("orderId", order._id);

         // 🔴 ১. Google Drive API তে পাঠানো
         const response = await fetch("/api/upload", {
            method: "POST",
            body: formData
         });

         const data = await response.json();

         if (data.success) {
            clearInterval(interval);
            setUploadProgress(100);

            // ২. ডাটাবেসের জন্য অবজেক্ট তৈরি করা
            const newFileDoc = {
               driveId: data.fileData.id,
               name: selectedFile.name,
               type: selectedFile.type.includes("image")
                  ? "image"
                  : selectedFile.name.split(".").pop(),
               size: (selectedFile.size / (1024 * 1024)).toFixed(2) + " MB",
               uploadedBy: "Developer", // অ্যাডমিন আপলোড করছে
               url: data.fileData.webViewLink,
               downloadUrl: data.fileData.webContentLink
            };

            // ৩. Server Action কল করে DB তে সেভ করা
            startTransition(async () => {
               const dbRes = await saveUploadedFile(order._id, newFileDoc);
               if (dbRes.success) {
                  router.refresh(); // UI আপডেট
               } else {
                  alert("❌ " + dbRes.error);
               }

               // রিসেট স্টেট
               setTimeout(() => {
                  setIsUploading(false);
                  setUploadProgress(0);
               }, 1000);
            });
         } else {
            throw new Error(data.error);
         }
      } catch (error) {
         clearInterval(interval);
         setIsUploading(false);
         setUploadProgress(0);
         alert("Upload failed. Check console.");
         console.error("Upload Error:", error);
      }
   };

   // 🔴 ডিলিট হ্যান্ডলার
   //  const handleDelete = (fileId) => {
   //     if (!confirm("Are you sure you want to remove this file?")) return;
   //     startTransition(async () => {
   //        const res = await deleteFileRecord(order._id, fileId);
   //        if (res.success) router.refresh();
   //     });
   //  };

   // ফাইল ডিলিট হ্যান্ডলার
   // ফাইল ডিলিট হ্যান্ডলার
   const handleDeleteFile = async (driveId) => {
      if (
         !confirm(
            "Are you sure you want to delete this file? This action cannot be undone."
         )
      )
         return;

      setDeletingFileId(driveId); // নির্দিষ্ট ফাইলের বাটনে লোডিং শুরু

      try {
         // ১. Google Drive থেকে ডিলিট
         const driveRes = await fetch("/api/delete-file", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ driveId })
         });
         const driveData = await driveRes.json();

         if (!driveRes.ok || !driveData.success) {
            throw new Error(
               driveData.error || "Failed to delete from Google Drive"
            );
         }

         // ২. Database থেকে ডিলিট
         // 🔴 FIX: selectedOrderId এর বদলে order._id ব্যবহার করা হয়েছে
         const dbRes = await deleteFileFromDatabase(order._id, driveId);

         if (dbRes.success) {
            // ৩. UI রিফ্রেশ করে লেটেস্ট ডাটা দেখানো
            router.refresh();
         } else {
            throw new Error(dbRes.error);
         }
      } catch (error) {
         console.error("Delete Error:", error);
         alert("❌ " + error.message);
      } finally {
         setDeletingFileId(null); // লোডিং বন্ধ
      }
   };

   // 🔴 File Card Component (কোড রিপিট এড়ানোর জন্য)
   const FileCard = ({ file }) => {
      const fileId = file._id?.toString() || file.id;
      return (
         <div className="p-4 bg-white/60 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow h-full flex flex-col">
            <div className="flex justify-between items-start mb-3">
               <div className="flex items-start gap-3">
                  <span className="text-3xl bg-white dark:bg-black/40 p-2 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm shrink-0">
                     {getFileIcon(file.type)}
                  </span>
                  <div>
                     <h4
                        className="font-bold text-gray-900 dark:text-white line-clamp-1 break-all"
                        title={file.name}
                     >
                        {file.name}
                     </h4>
                     <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold text-gray-500 uppercase bg-gray-100 dark:bg-gray-700/50 px-1.5 py-0.5 rounded">
                           {file.type}
                        </span>
                        <span className="text-xs text-gray-400 font-medium">
                           {file.size}
                        </span>
                     </div>
                  </div>
               </div>

               {/* Delete Button (Only Admin can delete) */}
               {/* <button
                  onClick={() => handleDelete(fileId)}
                  disabled={isPending}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                  title="Delete File"
               >
                  🗑️
               </button> */}
               <button
                  onClick={() => handleDeleteFile(file.driveId)}
                  disabled={deletingFileId === file.driveId}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors disabled:opacity-50"
                  title="Delete"
               >
                  {deletingFileId === file.driveId ? (
                     // ডিলিট হওয়ার সময় এই লোডিং স্পিনারটি ঘুরবে
                     <svg
                        className="animate-spin w-4 h-4 text-red-500"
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
                  ) : (
                     // সাধারণ অবস্থায় আপনার ট্র্যাশ আইকনটি দেখাবে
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
                           d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                        />
                     </svg>
                  )}
               </button>
            </div>

            <div className="flex gap-2 mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
               <Link
                  href={file.url}
                  target="_blank"
                  className="flex-1 text-center text-xs font-bold bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 py-2 rounded-md transition-colors"
               >
                  👁️ View
               </Link>
               {file.downloadUrl && (
                  <Link
                     href={file.downloadUrl}
                     target="_blank"
                     className="flex-1 text-center text-xs font-bold bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-800/50 text-blue-700 dark:text-blue-400 py-2 rounded-md transition-colors"
                  >
                     ⬇️ Download
                  </Link>
               )}
            </div>
         </div>
      );
   };

   return (
      <div className="space-y-6">
         {/* --- 1. Upload Dropzone Area --- */}
         <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-blue-200 dark:border-blue-900/30 rounded-xl p-5 sm:p-6 shadow-sm">
            <h3 className="text-sm font-bold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2">
               <span>☁️</span> Upload Deliverables (Direct to Drive)
            </h3>

            <label
               className={`relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl transition-all cursor-pointer group overflow-hidden ${
                  isUploading
                     ? "border-blue-400 bg-blue-50 dark:bg-blue-900/20"
                     : "border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/30 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-400"
               }`}
            >
               {isUploading ? (
                  <div className="flex flex-col items-center z-10 w-full px-6 sm:px-12">
                     <span className="text-3xl mb-2 animate-bounce">🚀</span>
                     <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">
                        Uploading securely...
                     </p>
                     <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div
                           className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                           style={{ width: `${uploadProgress}%` }}
                        ></div>
                     </div>
                     <p className="text-xs text-gray-500 mt-2 font-mono">
                        {uploadProgress}%
                     </p>
                  </div>
               ) : (
                  <div className="flex flex-col items-center z-10 px-4 text-center">
                     <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-600 dark:text-blue-400 mb-3 group-hover:-translate-y-1 transition-transform">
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
                              d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
                           />
                        </svg>
                     </div>
                     <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                        Click or drag file to upload
                     </p>
                     <p className="text-[11px] text-gray-500 mt-1">
                        Supports ZIP, PDF, Images & Source Files
                     </p>
                  </div>
               )}
               <input
                  type="file"
                  className="hidden"
                  onChange={handleFileUpload}
                  disabled={isUploading || isPending}
               />
            </label>
         </div>

         {/* --- 2. Admin / Developer Files Section --- */}
         <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 sm:p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3 mb-4 flex items-center gap-2">
               Agency Deliverables
               <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-0.5 rounded-full">
                  {adminFiles.length}
               </span>
            </h3>

            {adminFiles.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {adminFiles.map((file, i) => (
                     <FileCard key={i} file={file} />
                  ))}
               </div>
            ) : (
               <p className="text-sm text-gray-500 text-center py-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                  No deliverables uploaded yet.
               </p>
            )}
         </div>

         {/* --- 3. Client Uploaded Files Section --- */}
         <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-5 sm:p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3 mb-4 flex items-center gap-2">
               Client Materials & Resources
               <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-0.5 rounded-full">
                  {clientFiles.length}
               </span>
            </h3>

            {clientFiles.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {clientFiles.map((file, i) => (
                     <FileCard key={i} file={file} />
                  ))}
               </div>
            ) : (
               <p className="text-sm text-gray-500 text-center py-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                  Client hasn&apos;t uploaded any resources yet.
               </p>
            )}
         </div>
      </div>
   );
}
