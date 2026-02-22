import Image from "next/image";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import * as IconLibrary from "react-icons/lu"; // Changed name for clarity, adjust to /fa if using FontAwesome
import { MdArrowForwardIos } from "react-icons/md";
import { SiTicktick } from "react-icons/si";

export default function CardOfSlugComps({ services, othersServices = [] }) {
   const { heading, longDesc, picture, features, subHeading } = services;

   return (
      <div className="container px-6 py-6 mx-auto">
         {/* Top Image Banner */}
         <div className="relative w-full h-72 md:h-96 overflow-hidden rounded-xl">
            <Image
               fill
               priority
               className="object-cover"
               src={picture}
               alt={heading}
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-8 left-8 text-white">
               <h1 className="text-3xl md:text-4xl font-bold">{heading}</h1>

               <div className="mt-3 text-sm md:text-base text-gray-200 flex items-center gap-2 bg-black/50 px-3 py-1 rounded w-fit">
                  <Link
                     href="/"
                     className="hover:text-white transition flex items-center gap-2"
                  >
                     <IoMdHome /> Intro
                  </Link>
                  <span>
                     <MdArrowForwardIos />
                  </span>
                  <Link
                     href="/services"
                     className="hover:text-white transition"
                  >
                     Services
                  </Link>
                  <span>
                     <MdArrowForwardIos />
                  </span>
                  <span className="text-blue-600 dark:text-blue-400">
                     {heading}
                  </span>
               </div>
            </div>
         </div>

         <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12 mt-3">
            {/* Main Content (Left Column) */}
            <div className="col-span-4 lg:col-span-9">
               <div className="py-3">
                  <div>
                     <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {heading}
                     </span>
                     <Link
                        href="#"
                        className="block mt-2 text-xl font-semibold text-gray-800 transition-colors duration-300 transform dark:text-white"
                        tabIndex="0"
                        role="link"
                     >
                        {subHeading}
                     </Link>
                     <p className="mt-2 text-md text-gray-600 dark:text-gray-400">
                        {longDesc}
                     </p>
                  </div>

                  {/* Features */}
                  <div className="mt-6">
                     <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        What&apos;s Inside
                     </h2>

                     <div className="grid gap-2">
                        {features?.map((jobs, i) => (
                           <div key={i}>
                              <p className="text-gray-600 dark:text-gray-400 font-medium flex items-center gap-2">
                                 <SiTicktick className="text-blue-600 dark:text-blue-400" />{" "}
                                 {jobs}
                              </p>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-16 text-center lg:text-left">
                     <button className="px-8 py-3 text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition">
                        Let’s Work Together
                     </button>
                  </div>
               </div>
            </div>

            {/* Sidebar (Right Column - Other Services) */}
            <div className="col-span-4 lg:col-span-3">
               {/* Sidebar Header - how to set border top-left corner 50% */}
               <div className="bg-gray-100 dark:bg-gray-800 py-3 px-6 shadow-md mt-3 text-end rounded-tl-xl border-r-3 border-red-600">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                     Beyond the Basics
                  </h3>
               </div>
               <div className="flex flex-col gap-6 py-6">
                  {othersServices.map(
                     ({ _id, heading, slug, shortDesc, icons }) => {
                        // 1. Assign the icon dynamically to a Capitalized variable
                        const DynamicIcon = IconLibrary[icons];

                        return (
                           <div
                              key={_id}
                              className="flex flex-col items-center p-6 space-y-3 text-center bg-gray-100 rounded-xl dark:bg-gray-800"
                           >
                              <span className="inline-block p-3 text-blue-500 bg-blue-100 rounded-full dark:text-white dark:bg-blue-500">
                                 {/* 2. Safely render the icon, or fallback to an empty div if name is wrong */}
                                 {DynamicIcon ? (
                                    <DynamicIcon className="w-6 h-6" />
                                 ) : (
                                    <div className="w-6 h-6" />
                                 )}
                              </span>
                              <h1 className="text-xl font-semibold text-gray-700 capitalize dark:text-white">
                                 {heading}
                              </h1>
                              <p className="text-gray-500 dark:text-gray-300">
                                 {shortDesc}
                              </p>
                              <Link
                                 href={`/services/${slug}`}
                                 className="flex items-center -mx-1 text-sm text-blue-500 capitalize transition-colors duration-300 transform dark:text-blue-400 hover:underline hover:text-blue-600 dark:hover:text-blue-500"
                              >
                                 <span className="mx-1">read more</span>
                                 <svg
                                    className="w-4 h-4 mx-1 rtl:-scale-x-100"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                    xmlns="http://www.w3.org/2000/svg"
                                 >
                                    <path
                                       fillRule="evenodd"
                                       d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                                       clipRule="evenodd"
                                    ></path>
                                 </svg>
                              </Link>
                           </div>
                        );
                     }
                  )}
               </div>
            </div>
         </div>
      </div>
   );
}
