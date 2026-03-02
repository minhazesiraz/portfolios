"use client";

import { saveFileToDatabase } from "@/app/actions/subscribers/files&assets-tabs-acts";
import { useEffect, useMemo, useState } from "react";

export default function AdminFileManager({ orders }) {
   // --- ডামি ডেটা (প্রপস থেকে রিয়েল ডেটা আসবে) ---
   //  const activeOrders = orders || [
   //     {
   //        _id: "ORD-798234",
   //        clientName: "John Doe",
   //        service: { heading: "Full-Stack Web Development" }
   //     },
   //     {
   //        _id: "ORD-349857",
   //        clientName: "Sarah Smith",
   //        service: { heading: "UI/UX Design for E-commerce" }
   //     },
   //     {
   //        _id: "ORD-112233",
   //        clientName: "Michael Johnson",
   //        service: { heading: "Brand Identity Design" }
   //     }
   //  ];

   const activeOrders = useMemo(() => {
      return (
         orders || [
            {
               _id: "ORD-798234",
               clientName: "John Doe",
               service: { heading: "Full-Stack Web Development" }
            },
            {
               _id: "ORD-349857",
               clientName: "Sarah Smith",
               service: { heading: "UI/UX Design for E-commerce" }
            },
            {
               _id: "ORD-112233",
               clientName: "Michael Johnson",
               service: { heading: "Brand Identity Design" }
            }
         ]
      );
   }, [orders]); // 🔴 React will only recalculate this if 'orders' changes

   const [selectedOrderId, setSelectedOrderId] = useState("");
   const [isUploading, setIsUploading] = useState(false);
   const [uploadProgress, setUploadProgress] = useState(0);

   // অ্যাডমিন হিসেবে আপলোড করা ফাইলের স্টেট
   const [uploadedFiles, setUploadedFiles] = useState([]);

   useEffect(() => {
      if (activeOrders.length > 0 && !selectedOrderId) {
         setSelectedOrderId(activeOrders[0]._id);
      }
   }, [activeOrders, selectedOrderId]);

   // নির্বাচিত অর্ডারের তথ্য
   const currentOrder = activeOrders.find((o) => o._id === selectedOrderId);

   // 🔴 অ্যাডমিন আপলোড হ্যান্ডলার (একই API ব্যবহার করে)
   const handleAdminUpload = async (e) => {
      const selectedFile = e.target.files[0];
      if (!selectedFile) return;

      if (!selectedOrderId) {
         alert("Please select an order first!");
         return;
      }

      setIsUploading(true);
      setUploadProgress(0);

      const interval = setInterval(() => {
         setUploadProgress((prev) => (prev >= 90 ? 90 : prev + 15));
      }, 500);

      try {
         const formData = new FormData();
         formData.append("file", selectedFile);
         formData.append("orderId", selectedOrderId);

         // আমাদের তৈরি করা একই API তে রিকোয়েস্ট
         const response = await fetch("/api/upload", {
            method: "POST",
            body: formData
         });

         const data = await response.json();

         // ... (api/upload ফেচ করার পর) ...
         if (data.success) {
            clearInterval(interval);
            setUploadProgress(100);

            // ১. ডাটাবেসের জন্য ফাইল অবজেক্ট তৈরি করা
            const newFileDoc = {
               driveId: data.fileData.id,
               name: selectedFile.name,
               type: selectedFile.type.includes("image")
                  ? "image"
                  : selectedFile.name.split(".").pop(),
               size: (selectedFile.size / (1024 * 1024)).toFixed(2) + " MB",
               uploadedBy: "Developer", // অ্যাডমিন প্যানেলে এটি "Developer" হবে
               url: data.fileData.webViewLink,
               downloadUrl: data.fileData.webContentLink // 🔴 সরাসরি ডাউনলোড লিংক
            };

            // ২. Server Action কল করে MongoDB তে সেভ করা
            const dbResponse = await saveFileToDatabase(
               selectedOrderId,
               newFileDoc
            );

            if (dbResponse.success) {
               // ৩. সফল হলে UI তে স্টেট আপডেট করা
               //  setUploadedFiles([newFileDoc, ...files]);
               setUploadedFiles([newFileDoc, ...uploadedFiles]);
               setIsUploading(false);
               setUploadProgress(0);
            }

            // setTimeout(() => {
            //    const newFile = {
            //       id: data.fileData.id,
            //       name: selectedFile.name,
            //       type: selectedFile.type.includes("image")
            //          ? "image"
            //          : selectedFile.name.split(".").pop(),
            //       size: (selectedFile.size / (1024 * 1024)).toFixed(2) + " MB",
            //       uploadedBy: "Developer", // অ্যাডমিন আপলোড করছে
            //       date: new Date().toISOString().split("T")[0],
            //       orderRef: selectedOrderId,
            //       url: data.fileData.webViewLink
            //    };

            //    setUploadedFiles([newFile, ...uploadedFiles]);
            //    setIsUploading(false);
            //    setUploadProgress(0);

            //    // 💡 PRO TIP: রিয়েল প্রজেক্টে এখানে MongoDB তে API কল করে ফাইলের ডেটা সেভ করতে হবে।
            //    // fetch('/api/save-file-metadata', { method: 'POST', body: JSON.stringify(newFile) });
            // }, 500);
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

   // ফাইলের আইকন
   const getFileIcon = (type) => {
      if (type === "zip" || type === "rar") return "📦";
      if (type === "pdf") return "📄";
      if (type === "image" || type === "png" || type === "jpg") return "🖼️";
      if (type === "sql" || type === "json") return "⚙️";
      return "📁";
   };

   return (
      <div className="animate-in fade-in duration-300 max-w-6xl space-y-8 p-6 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-xl shadow-xl">
         {/* --- Header --- */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200/50 dark:border-gray-700/50 pb-5">
            <div>
               <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="text-purple-600 dark:text-purple-400">
                     ⚡
                  </span>{" "}
                  Admin File Manager
               </h2>
               <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Upload source codes, deliverables, and assets directly to
                  client workspaces.
               </p>
            </div>
         </div>

         <div className="grid lg:grid-cols-12 gap-8">
            {/* --- Left Column: Select Order & Upload --- */}
            <div className="lg:col-span-5 space-y-6">
               {/* 1. Order Selector */}
               <div className="bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-purple-200 dark:border-purple-900/50 rounded-lg p-5 shadow-sm">
                  <label className="block text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">
                     Target Order / Client{" "}
                     <span className="text-red-500">*</span>
                  </label>
                  <select
                     value={selectedOrderId}
                     onChange={(e) => setSelectedOrderId(e.target.value)}
                     className="w-full px-4 py-2.5 bg-white/80 dark:bg-gray-800/80 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-purple-500 outline-none text-gray-900 dark:text-white font-medium shadow-inner"
                  >
                     <option value="" disabled>
                        Select an active order...
                     </option>
                     {activeOrders.map((order) => (
                        <option key={order._id} value={order._id}>
                           {order._id} - {order.clientName} (
                           {order.service.heading})
                        </option>
                     ))}
                  </select>

                  {currentOrder && (
                     <div className="mt-4 p-3 bg-purple-50/50 dark:bg-purple-900/20 rounded-md border border-purple-100 dark:border-purple-800/30 text-sm">
                        <span className="text-purple-700 dark:text-purple-300 font-semibold">
                           Ready to upload for:
                        </span>{" "}
                        <br />
                        <span className="text-gray-700 dark:text-gray-300">
                           {currentOrder.clientName}
                        </span>
                     </div>
                  )}
               </div>

               {/* 2. Upload Dropzone */}
               <div className="bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-gray-200 dark:border-gray-700/50 rounded-lg p-5 shadow-sm">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
                     Upload Deliverable
                  </h4>

                  <label
                     className={`relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl transition-all cursor-pointer group overflow-hidden
                     ${isUploading ? "border-purple-400 bg-purple-50 dark:bg-purple-900/20" : "border-gray-300 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-800/30 hover:bg-purple-50/50 dark:hover:bg-purple-900/10 hover:border-purple-400"}`}
                  >
                     {isUploading ? (
                        <div className="flex flex-col items-center z-10 w-full px-6">
                           <span className="text-3xl mb-2 animate-pulse">
                              ☁️
                           </span>
                           <p className="text-sm font-semibold text-purple-700 dark:text-purple-400 mb-2">
                              Pushing to Google Drive...
                           </p>
                           <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                              <div
                                 className="bg-purple-600 h-1.5 rounded-full transition-all duration-300"
                                 style={{ width: `${uploadProgress}%` }}
                              ></div>
                           </div>
                           <p className="text-[10px] text-gray-500 mt-1.5">
                              {uploadProgress}%
                           </p>
                        </div>
                     ) : (
                        <div className="flex flex-col items-center z-10 px-4 text-center">
                           <div className="p-2.5 bg-white dark:bg-gray-700 rounded-full shadow-sm text-purple-600 dark:text-purple-400 mb-2 group-hover:-translate-y-1 transition-transform">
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
                           <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                              Admin Upload Zone
                           </p>
                           <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                              Select ZIP, PDF, or Source Files
                           </p>
                        </div>
                     )}

                     <input
                        type="file"
                        className="hidden"
                        onChange={handleAdminUpload}
                        disabled={isUploading || !selectedOrderId}
                     />
                  </label>
               </div>
            </div>

            {/* --- Right Column: Uploaded Files Log --- */}
            <div className="lg:col-span-7">
               <div className="bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-gray-200 dark:border-gray-700/50 rounded-lg shadow-sm h-full flex flex-col">
                  <div className="p-5 border-b border-gray-200 dark:border-gray-700/50 flex justify-between items-center">
                     <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <span className="text-blue-500">📋</span> Recent Uploads
                     </h3>
                     <span className="text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 px-2 py-1 rounded">
                        {uploadedFiles.length} files this session
                     </span>
                  </div>

                  <div className="p-5 grow">
                     {uploadedFiles.length > 0 ? (
                        <div className="space-y-3">
                           {uploadedFiles.map((file) => (
                              <div
                                 key={file.id}
                                 className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700/50 rounded-lg hover:bg-white/80 dark:hover:bg-gray-800/50 transition-colors"
                              >
                                 <div className="flex items-center gap-3">
                                    <span className="text-2xl">
                                       {getFileIcon(file.type)}
                                    </span>
                                    <div>
                                       <h5 className="text-sm font-bold text-gray-800 dark:text-gray-200">
                                          {file.name}
                                       </h5>
                                       <div className="flex gap-2 text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                          <span>{file.size}</span>
                                          <span>•</span>
                                          <span className="font-mono text-purple-600 dark:text-purple-400">
                                             {file.orderRef}
                                          </span>
                                       </div>
                                    </div>
                                 </div>
                                 <a
                                    href={file.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-md transition-colors"
                                    title="View in Drive"
                                 >
                                    <svg
                                       xmlns="http://www.w3.org/2000/svg"
                                       fill="none"
                                       viewBox="0 0 24 24"
                                       strokeWidth={2}
                                       stroke="currentColor"
                                       className="w-5 h-5"
                                    >
                                       <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                                       />
                                    </svg>
                                 </a>
                              </div>
                           ))}
                        </div>
                     ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center py-10 opacity-70">
                           <span className="text-4xl mb-3">📭</span>
                           <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                              No files uploaded in this session.
                           </p>
                           <p className="text-xs text-gray-500 mt-1">
                              Select an order from the left and upload a file.
                           </p>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}
