"use client";

import { useState } from "react";
import { FiDownload } from "react-icons/fi";

export default function ModernResumeComps({ fileUrl, fileName }) {
   const [downloading, setDownloading] = useState(false);
   const [progress, setProgress] = useState(0);
   const [isDone, setIsDone] = useState(false);

   const handleDownload = async () => {
      if (downloading || isDone) return; // Prevent multiple clicks

      setDownloading(true);
      setProgress(0);
      setIsDone(false);

      // Simulate progress
      const interval = setInterval(() => {
         setProgress((prevProgress) => {
            if (prevProgress >= 100) {
               clearInterval(interval);
               return 100;
            }
            // Increase progress slightly faster at the beginning
            const increment =
               prevProgress < 50 ? Math.random() * 5 : Math.random() * 2;
            return prevProgress + increment;
         });
      }, 100);

      try {
         const response = await fetch(fileUrl);
         if (!response.ok) {
            throw new Error("Network response was not ok");
         }
         const blob = await response.blob();

         // Stop the progress simulation and set to 100%
         clearInterval(interval);
         setProgress(100);

         // Create a link element to trigger the download
         const url = window.URL.createObjectURL(blob);
         const a = document.createElement("a");
         a.href = url;
         a.download = fileName;
         document.body.appendChild(a);
         a.click();
         a.remove();
         window.URL.revokeObjectURL(url);

         // Set the button to the 'done' state after a short delay
         setTimeout(() => {
            setIsDone(true);
            setDownloading(false);
         }, 500);
      } catch (error) {
         console.error("Download failed:", error);
         clearInterval(interval);
         setDownloading(false);
         setProgress(0);
         setIsDone(false);
         alert("Download failed. Please try again.");
      }
   };

   const buttonText = () => {
      if (isDone) {
         return "Ready to Use!";
      }
      if (downloading) {
         return `${Math.round(progress)}%`;
      }
      return "Discover Career Resume & Experience";
   };

   const getButtonStyle = () => {
      if (isDone) {
         return "bg-green-600 hover:bg-green-700";
      }
      if (downloading) {
         return "bg-blue-500 cursor-not-allowed";
      }
      return "bg-blue-600 hover:bg-blue-700";
   };

   const progressStyle = {
      width: `${progress}%`
   };

   return (
      // <button
      //    onClick={handleDownload}
      //    className={`relative inline-block text-white px-3 py-1.5 rounded-md shadow-md transition-colors duration-300 overflow-hidden cursor-pointer uppercase ${getButtonStyle()} `}
      //    disabled={downloading || isDone}
      // >
      //    <div
      //       className={`absolute inset-0 bg-blue-500 transition-all duration-300 ease-out`}
      //       style={progressStyle}
      //    ></div>
      //    <span className="relative z-10 font-medium">{buttonText()}</span>
      // </button>

      <div className="mt-12 text-center max-w-6xl mx-auto">
         <div className="px-0 md:px-8">
            <div className="w-full md:w-1/3 mx-auto">
               <button
                  onClick={handleDownload}
                  disabled={downloading || isDone}
                  className={`relative w-full flex items-center gap-2 py-1.5 px-3 rounded-md font-semibold text-white shadow-md overflow-hidden transition-colors duration-300 cursor-pointer tracking-widest ${getButtonStyle()} disabled:opacity-60 disabled:cursor-not-allowed`}
               >
                  {/* Progress overlay */}
                  <div
                     className="absolute inset-0 bg-blue-500 transition-all duration-300 ease-out"
                     style={progressStyle}
                  ></div>

                  {/* Button icon & text */}
                  <span className="relative z-10 flex items-center gap-2 tracking-tight">
                     <FiDownload className="w-5 h-5" />
                     {buttonText()}
                  </span>
               </button>
            </div>
         </div>
      </div>
   );
}

{
   /* <ModernResumeComps
               fileUrl="/Minhaz-E-Siraz-Resume.pdf"
               fileName="Minhaz-E-Siraz-Resume.pdf"
            /> */
}
