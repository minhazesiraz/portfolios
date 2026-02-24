"use client";

import { updateUserAvatar } from "@/app/actions/administrator/user-acts";
// import { updateUserAvatar } from "@/actions/userActions"; // Adjust import path
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ChangeAvatars({
   userId, // IMPORTANT: Pass the user._id from the parent component!
   isOpen,
   setIsOpen,
   selectedImage,
   setSelectedImage,
   fileInputRef
}) {
   const router = useRouter();
   // State to hold the actual file for ImgBB upload
   const [fileToUpload, setFileToUpload] = useState(null);
   // State for the loading button
   const [isUploading, setIsUploading] = useState(false);

   if (!isOpen) return null;

   const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
         setFileToUpload(file); // Save the raw file for ImgBB
         const imageUrl = URL.createObjectURL(file);
         setSelectedImage(imageUrl); // Save the local URL for preview
      }
   };

   const handleSaveAvatar = async () => {
      // 1. Check for missing data and alert the user
      if (!fileToUpload) {
         alert("Please select an image first.");
         return;
      }
      if (!userId) {
         alert(
            "User ID is missing! Make sure the parent component is passing userId={user._id}"
         );
         return;
      }

      setIsUploading(true);

      try {
         const formData = new FormData();
         formData.append("image", fileToUpload);

         const IMGBB_API_KEY = "b4be52e3484e4c7ce2d5b349647b4c69";

         // 2. FIXED: Removed the extra quotes around the API key
         const imgbbRes = await fetch(
            `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
            {
               method: "POST",
               body: formData
            }
         );

         const imgbbData = await imgbbRes.json();

         if (imgbbData.success) {
            const newAvatarUrl = imgbbData.data.url;
            // console.log("ImgBB upload successful! Image URL:", newAvatarUrl);

            // 3. Update MongoDB with the new avatar URL

            const dbUpdate = await updateUserAvatar(userId, newAvatarUrl);

            if (dbUpdate.success) {
               setSelectedImage(null);
               setFileToUpload(null);
               setIsOpen(false);
               router.refresh();
            } else {
               alert("Failed to update database.");
            }
         } else {
            console.error("ImgBB Error:", imgbbData);
            alert("Image upload to ImgBB failed. Check console for details.");
         }
      } catch (error) {
         console.error("Error saving avatar:", error);
         alert("Something went wrong during the upload process.");
      } finally {
         setIsUploading(false);
      }
   };

   //  const handleSaveAvatar = async () => {
   //     if (!fileToUpload || !userId) return;
   //     setIsUploading(true);

   //     try {
   //        // 1. Prepare file for ImgBB
   //        const formData = new FormData();
   //        formData.append("image", fileToUpload);

   //        // Replace with your actual ImgBB API Key
   //        const IMGBB_API_KEY = "b4be52e3484e4c7ce2d5b349647b4c69";

   //        // 2. Upload to ImgBB
   //        const imgbbRes = await fetch(
   //           // `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
   //           `https://api.imgbb.com/1/upload?key="b4be52e3484e4c7ce2d5b349647b4c69"`,
   //           {
   //              method: "POST",
   //              body: formData
   //           }
   //        );

   //        const imgbbData = await imgbbRes.json();

   //        if (imgbbData.success) {
   //           const newAvatarUrl = imgbbData.data.url;

   //           // 3. Update MongoDB
   //           const dbUpdate = await updateUserAvatar(userId, newAvatarUrl);

   //           if (dbUpdate.success) {
   //              // 4. Reset states and close modal
   //              setSelectedImage(null);
   //              setFileToUpload(null);
   //              setIsOpen(false);

   //              // 5. Refresh the page to show the new avatar
   //              router.refresh();
   //           } else {
   //              alert("Failed to update database.");
   //           }
   //        } else {
   //           alert("Image upload to ImgBB failed.");
   //        }
   //     } catch (error) {
   //        console.error("Error saving avatar:", error);
   //        alert("Something went wrong.");
   //     } finally {
   //        setIsUploading(false);
   //     }
   //  };

   // ... (Keep your existing Header, Body, and Guidelines JSX here) ...

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity">
         <div className="w-full max-w-md bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl border border-white/50 dark:border-gray-600/50 rounded-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-white/40 dark:border-gray-700/50">
               <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Update Profile Picture
               </h3>
               <button
                  onClick={() => {
                     setIsOpen(false);
                     setSelectedImage(null);
                     setFileToUpload(null);
                  }}
                  className="text-gray-500 hover:text-red-500 transition-colors text-xl font-bold"
               >
                  &times;
               </button>
            </div>

            {/* Body */}
            <div className="p-5">
               {/* ... (Keep Guidelines JSX) ... */}

               {/* Upload & Crop Area */}
               {!selectedImage ? (
                  <div
                     className="border-2 border-dashed border-gray-400/50 dark:border-gray-600/50 rounded-md p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/50 dark:hover:bg-black/30 transition-all bg-white/30 dark:bg-black/10"
                     onClick={() => fileInputRef.current.click()}
                  >
                     <span className="text-4xl mb-3">📁</span>
                     <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                        Click to upload image
                     </p>
                     <input
                        type="file"
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={handleImageChange} // Uses the updated function
                     />
                  </div>
               ) : (
                  <div className="flex flex-col items-center">
                     {/* ... (Keep your Fake Crop Container & Zoom slider JSX) ... */}

                     <div className="relative w-64 h-64 bg-black/10 dark:bg-black/30 rounded-full border-4 border-white/80 dark:border-gray-700 shadow-inner overflow-hidden flex items-center justify-center group">
                        <Image
                           width={400}
                           height={400}
                           src={selectedImage}
                           alt="Crop preview"
                           className="w-full h-full object-cover opacity-80 cursor-move"
                        />
                     </div>

                     <button
                        onClick={() => {
                           setSelectedImage(null);
                           setFileToUpload(null);
                        }}
                        className="mt-6 text-xs font-medium text-red-500 hover:text-red-600 hover:underline"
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
                     setIsOpen(false);
                     setSelectedImage(null);
                     setFileToUpload(null);
                  }}
                  disabled={isUploading}
                  className="px-5 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-800/50 border border-white/50 dark:border-gray-600/50 rounded-md hover:bg-white/80 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
               >
                  Cancel
               </button>
               <button
                  onClick={handleSaveAvatar}
                  disabled={!selectedImage || isUploading}
                  className={`px-5 py-2 text-sm font-medium text-white rounded-md shadow-lg transition-all border flex items-center gap-2 ${
                     selectedImage && !isUploading
                        ? "bg-blue-600/90 border-blue-500/50 hover:bg-blue-700 active:scale-95"
                        : "bg-blue-400/50 border-transparent cursor-not-allowed"
                  }`}
               >
                  {isUploading ? (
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
                        Uploading...
                     </>
                  ) : (
                     "Save Avatar"
                  )}
               </button>
            </div>
         </div>
      </div>
   );
}
