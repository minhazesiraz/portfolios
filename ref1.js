import Image from "next/image";

export default function ChangeAvatars({
   isOpen,
   setIsOpen,
   selectedImage,
   setSelectedImage,
   fileInputRef
}) {
   // selectedImage, setSelectedImage, fileInputRef
   if (!isOpen) return null;

   const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
         const imageUrl = URL.createObjectURL(file);
         setSelectedImage(imageUrl);
      }
   };

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity">
         <div className="w-full max-w-md bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl border border-white/50 dark:border-gray-600/50 rounded-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b border-white/40 dark:border-gray-700/50">
               <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Update Profile Picture
               </h3>
               <button
                  onClick={() => {
                     setIsOpen(false);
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
                        <strong>Dimensions:</strong> Recommended 400x400 pixels
                        (1:1 Ratio).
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
                        <Image
                           width={400}
                           height={400}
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
                     setIsOpen(false);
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
   );
}
