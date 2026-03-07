"use client";

import {
   deleteFileFromDatabase,
   saveFileToDatabase
} from "@/app/actions/subscribers/files&assets-tabs-acts"; // 🔴 FIX: getOrderFiles import করা হয়েছে
import { getOrderFiles } from "@/app/queries/orders-qrs";
import { useEffect, useMemo, useState } from "react";

export default function FilesHub({ user, orders }) {
   // --- রিয়েল/ডামি অর্ডার ডেটা ---
   //  const activeOrders = orders?.filter((o) => o.status !== "Pending") || [
   //     { _id: "ORD-798234", service: { heading: "Full-Stack Web Development" } },
   //     { _id: "ORD-349857", service: { heading: "UI/UX Design for E-commerce" } }
   //  ];

   // --- রিয়েল/ডামি অর্ডার ডেটা ---
   const activeOrders = useMemo(() => {
      return (
         orders?.filter(
            (o) => o.status === "Pending" || o.status === "Completed"
         ) || [
            {
               _id: "PO-798234",
               service: { heading: "Full-Stack Web Development" }
            },
            {
               _id: "PO-349857",
               service: { heading: "UI/UX Design for E-commerce" }
            }
         ]
      );
   }, [orders]); // 🔴 Only recalculate when 'orders' prop changes

   const [selectedOrderId, setSelectedOrderId] = useState("");
   const [isUploading, setIsUploading] = useState(false); // 🔴 FIX: এটি আনকমেন্ট করা হয়েছে
   const [uploadProgress, setUploadProgress] = useState(0);
   const [uploadedFiles, setUploadedFiles] = useState([]); // ডাটাবেস থেকে আসা আসল ফাইলগুলো এখানে থাকবে
   const [isLoadingFiles, setIsLoadingFiles] = useState(false);

   const [deletingFileId, setDeletingFileId] = useState(null); // লোডিং স্পিনারের জন্য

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
         const dbRes = await deleteFileFromDatabase(selectedOrderId, driveId);

         if (dbRes.success) {
            // ৩. UI থেকে সাথে সাথে রিমুভ করে দেওয়া (যাতে পেজ রিলোড না লাগে)
            setUploadedFiles((prevFiles) =>
               prevFiles.filter((f) => f.driveId !== driveId)
            );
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

   // পেজ লোড হলে বা প্রথম অর্ডার সিলেক্ট করা
   useEffect(() => {
      if (activeOrders.length > 0 && !selectedOrderId) {
         setSelectedOrderId(activeOrders[0]._id);
      }
   }, [activeOrders, selectedOrderId]);

   // 🔴 ডাটাবেস থেকে ফাইল ফেচ করা
   useEffect(() => {
      const fetchFiles = async () => {
         if (!selectedOrderId) return;

         setIsLoadingFiles(true);
         try {
            const response = await getOrderFiles(selectedOrderId);
            if (response.success) {
               setUploadedFiles(response.files.reverse());
            } else {
               console.error("Failed to fetch files:", response.error);
               setUploadedFiles([]);
            }
         } catch (error) {
            console.error("Error calling getOrderFiles:", error);
         } finally {
            setIsLoadingFiles(false);
         }
      };

      fetchFiles();
   }, [selectedOrderId]);

   // 🔴 FIX: ডামি ফাইলের বদলে ডাটাবেস থেকে আসা 'uploadedFiles' কে ফিল্টার করা হচ্ছে
   const developerFiles = uploadedFiles.filter(
      (f) => f.uploadedBy === "Developer"
   );
   const clientFiles = uploadedFiles.filter((f) => f.uploadedBy === "Client");

   // রিয়েল ফাইল আপলোড হ্যান্ডলার
   const handleFileUpload = async (e) => {
      const selectedFile = e.target.files[0];
      if (!selectedFile) return;

      setIsUploading(true);
      setUploadProgress(0);

      const interval = setInterval(() => {
         setUploadProgress((prev) => (prev >= 90 ? 90 : prev + 15));
      }, 500);

      try {
         const formData = new FormData();
         formData.append("file", selectedFile);
         formData.append("orderId", selectedOrderId);

         const response = await fetch("/api/upload", {
            method: "POST",
            body: formData
         });

         const data = await response.json();

         if (data.success) {
            clearInterval(interval);
            setUploadProgress(100);

            const newFileDoc = {
               driveId: data.fileData.id,
               name: selectedFile.name,
               type: selectedFile.type.includes("image")
                  ? "image"
                  : selectedFile.name.split(".").pop(),
               size: (selectedFile.size / (1024 * 1024)).toFixed(2) + " MB",
               uploadedBy: "Client",
               url: data.fileData.webViewLink,
               downloadUrl: data.fileData.webContentLink
            };

            const dbResponse = await saveFileToDatabase(
               selectedOrderId,
               newFileDoc
            );

            if (dbResponse.success) {
               // 🔴 FIX: 'files' এর বদলে 'uploadedFiles' আপডেট করা হয়েছে
               setUploadedFiles([newFileDoc, ...uploadedFiles]);
               setIsUploading(false);
               setUploadProgress(0);
            }
         } else {
            throw new Error(data.error);
         }
      } catch (error) {
         clearInterval(interval);
         setIsUploading(false);
         setUploadProgress(0);
         alert("Upload failed. Please check console for details.");
         console.error("Upload Error:", error);
      }
   };

   // ফাইলের টাইপ অনুযায়ী আইকন
   const getFileIcon = (type) => {
      if (type === "zip" || type === "rar") return "📦";
      if (type === "pdf") return "📄";
      if (type === "image" || type === "png" || type === "jpg") return "🖼️";
      if (type === "doc" || type === "docx") return "📝";
      return "📁";
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-5xl space-y-8">
         {/* --- Header & Project Selector --- */}
         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200/50 dark:border-gray-700/50 pb-5">
            <div>
               <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  Files & Assets Hub
               </h3>
               <p className="text-sm text-gray-600 dark:text-gray-400">
                  Securely share project assets, logos, and download your final
                  deliverables.
               </p>
            </div>

            {/* {activeOrders.length > 0 && (
               <div className="w-full sm:w-64">
                  <label className="sr-only">Select Project</label>
                  <select
                     value={selectedOrderId}
                     onChange={(e) => setSelectedOrderId(e.target.value)}
                     className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 font-medium cursor-pointer shadow-sm text-sm"
                  >
                     {activeOrders.map((order) => (
                        <option key={order._id} value={order._id}>
                           {order.service.heading}
                        </option>
                     ))}
                  </select>
               </div>
            )} */}
            {activeOrders.length > 0 && (
               <div className="w-full sm:w-80">
                  {" "}
                  {/* 🔴 width একটু বাড়ানো হয়েছে */}
                  <label className="sr-only">Select Project</label>
                  <select
                     value={selectedOrderId}
                     onChange={(e) => setSelectedOrderId(e.target.value)}
                     className="w-full px-4 py-2 bg-white/50 dark:bg-black/40 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 dark:text-gray-100 font-medium cursor-pointer shadow-sm text-sm"
                  >
                     {activeOrders.map((order) => (
                        <option key={order._id} value={order._id}>
                           {/* 🔴 FIX: এখানে অর্ডারের আইডি এবং নাম একসাথে দেখানো হচ্ছে */}
                           [{order._id}] - {order.service.heading}
                        </option>
                     ))}
                  </select>
               </div>
            )}
         </div>

         <div className="grid lg:grid-cols-12 gap-8">
            {/* --- Left Column: Upload Zone --- */}
            <div className="lg:col-span-5 space-y-6">
               <div className="bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md p-6 shadow-sm">
                  <h4 className="text-base font-bold text-gray-900 dark:text-white mb-4">
                     Upload Project Assets
                  </h4>

                  <label className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-blue-300 dark:border-blue-700/50 rounded-xl bg-blue-50/30 dark:bg-blue-900/10 hover:bg-blue-50/60 dark:hover:bg-blue-900/20 transition-all cursor-pointer group overflow-hidden">
                     {isUploading ? (
                        <div className="flex flex-col items-center z-10 w-full px-8">
                           <span className="text-3xl mb-3 animate-bounce">
                              🚀
                           </span>
                           <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">
                              Uploading to Google Drive...
                           </p>
                           <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                              <div
                                 className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                 style={{ width: `${uploadProgress}%` }}
                              ></div>
                           </div>
                           <p className="text-xs text-gray-500 mt-2">
                              {uploadProgress}% Complete
                           </p>
                        </div>
                     ) : (
                        <div className="flex flex-col items-center z-10 px-4 text-center">
                           <div className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm text-blue-500 mb-3 group-hover:scale-110 transition-transform">
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 fill="none"
                                 viewBox="0 0 24 24"
                                 strokeWidth={2}
                                 stroke="currentColor"
                                 className="w-8 h-8"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
                                 />
                              </svg>
                           </div>
                           <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                              Click to upload or drag & drop
                           </p>
                           <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              SVG, PNG, JPG, PDF, ZIP (Max. 50MB)
                           </p>
                        </div>
                     )}

                     <input
                        type="file"
                        className="hidden"
                        onChange={handleFileUpload}
                        disabled={isUploading || isLoadingFiles}
                     />
                  </label>
               </div>

               <div className="p-4 bg-amber-50/80 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-md">
                  <h5 className="text-sm font-bold text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-1.5">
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
                           d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                        />
                     </svg>
                     Important Note
                  </h5>
                  <p className="text-xs text-amber-700 dark:text-amber-500/80">
                     Files uploaded here are securely synced with our private
                     Google Drive. Please ensure your files are virus-free
                     before uploading.
                  </p>
               </div>
            </div>

            {/* --- Right Column: File Library --- */}
            <div className="lg:col-span-7 space-y-8">
               {/* 🔴 FIX: Loading State Management */}
               {isLoadingFiles ? (
                  <div className="flex flex-col items-center justify-center py-20 h-full">
                     <svg
                        className="animate-spin h-8 w-8 text-blue-600 mb-4"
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
                     <p className="text-gray-500 font-medium animate-pulse">
                        Fetching files...
                     </p>
                  </div>
               ) : (
                  <>
                     {/* Section 1: Project Deliverables (From Developer) */}
                     <div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                           <span className="text-green-500">💎</span> Final
                           Deliverables
                        </h4>
                        <div className="space-y-3">
                           {developerFiles.length > 0 ? (
                              developerFiles.map((file) => (
                                 <div
                                    key={file._id || file.id}
                                    className="flex items-center justify-between p-3.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-lg shadow-sm hover:shadow-md hover:bg-white/80 dark:hover:bg-black/60 transition-all"
                                 >
                                    <div className="flex items-center gap-3">
                                       <span className="text-2xl">
                                          {getFileIcon(file.type)}
                                       </span>
                                       <div>
                                          <h5 className="text-sm font-bold text-gray-800 dark:text-gray-200 line-clamp-1">
                                             {file.name}
                                          </h5>
                                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                             {file.size} • Uploaded:{" "}
                                             {new Date(
                                                file.uploadDate ||
                                                   file.date ||
                                                   Date.now()
                                             ).toLocaleDateString()}
                                          </p>
                                       </div>
                                    </div>
                                    <a
                                       href={file.downloadUrl}
                                       download={file.name}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md transition-colors inline-block"
                                       title="Download File"
                                    >
                                       <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          strokeWidth={2.5}
                                          stroke="currentColor"
                                          className="w-5 h-5"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                                          />
                                       </svg>
                                    </a>
                                 </div>
                              ))
                           ) : (
                              <p className="text-sm text-gray-500 italic p-4 bg-white/30 dark:bg-black/20 rounded-md border border-dashed border-gray-300 dark:border-gray-700">
                                 No deliverables uploaded yet.
                              </p>
                           )}
                        </div>
                     </div>

                     {/* Section 2: Uploaded Assets (From Client) */}
                     <div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                           <span className="text-blue-500">📁</span> Your
                           Uploaded Assets
                        </h4>
                        <div className="space-y-3">
                           {clientFiles.length > 0 ? (
                              clientFiles.map((file) => (
                                 <div
                                    key={file._id || file.id}
                                    className="flex items-center justify-between p-3.5 bg-white/40 dark:bg-black/20 backdrop-blur-sm border border-white/30 dark:border-gray-700/50 rounded-lg transition-all hover:bg-white/60 dark:hover:bg-black/40"
                                 >
                                    <div className="flex items-center gap-3">
                                       <span className="text-2xl">
                                          {getFileIcon(file.type)}
                                       </span>
                                       <div>
                                          <h5 className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-1">
                                             {file.name}
                                          </h5>
                                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                             {file.size} • Uploaded:{" "}
                                             {new Date(
                                                file.uploadDate ||
                                                   file.date ||
                                                   Date.now()
                                             ).toLocaleDateString()}
                                          </p>
                                       </div>
                                    </div>
                                    {/* <div className="flex gap-1">
                                       <button
                                          className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                                          title="Delete"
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
                                                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                             />
                                          </svg>
                                       </button>
                                    </div> */}
                                    <button
                                       onClick={() =>
                                          handleDeleteFile(file.driveId)
                                       }
                                       disabled={
                                          deletingFileId === file.driveId
                                       }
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
                              ))
                           ) : (
                              <p className="text-sm text-gray-500 italic p-4 bg-white/30 dark:bg-black/20 rounded-md border border-dashed border-gray-300 dark:border-gray-700">
                                 You haven&apos;t uploaded any assets yet.
                              </p>
                           )}
                        </div>
                     </div>
                  </>
               )}
            </div>
         </div>
      </div>
   );
}
