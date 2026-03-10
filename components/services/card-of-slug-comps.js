import Image from "next/image";
import Link from "next/link";
import { IoMdHome } from "react-icons/io";
import * as IconLibrary from "react-icons/lu";
import { MdArrowForwardIos } from "react-icons/md";
import { SiTicktick } from "react-icons/si";

export default function CardOfSlugComps({ services, othersServices = [] }) {
   const { heading, longDesc, picture, features, subHeading } = services;

   return (
      <div className="container px-6 py-6 mx-auto">
         {/* Top Image Banner */}
         <div className="relative w-full h-72 md:h-96 overflow-hidden rounded-xl shadow-lg">
            <Image
               fill
               priority
               className="object-cover"
               src={picture}
               alt={heading}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-[#0B1120] via-[#0B1120]/60 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-8 left-8 text-white">
               <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                  {heading}
               </h1>

               <div className="mt-4 text-sm md:text-base text-gray-300 flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full w-fit">
                  <Link
                     href="/"
                     className="hover:text-white transition flex items-center gap-2"
                  >
                     <IoMdHome className="text-lg" /> Intro
                  </Link>
                  <span>
                     <MdArrowForwardIos className="text-xs" />
                  </span>
                  <Link
                     href="/services"
                     className="hover:text-white transition"
                  >
                     Services
                  </Link>
                  <span>
                     <MdArrowForwardIos className="text-xs" />
                  </span>
                  <span className="text-blue-400 font-medium">{heading}</span>
               </div>
            </div>
         </div>

         <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12 mt-8">
            {/* Main Content (Left Column) */}
            <div className="col-span-4 lg:col-span-9">
               <div className="py-2">
                  <div>
                     <span className="text-sm font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400">
                        Overview
                     </span>
                     <h2 className="block mt-2 text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                        {subHeading}
                     </h2>
                     <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                        {longDesc}
                     </p>
                  </div>

                  {/* Features */}
                  <div className="mt-10 p-6 bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-700 rounded-2xl">
                     <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                        What&apos;s Inside
                     </h2>
                     <div className="grid sm:grid-cols-2 gap-4">
                        {features?.map((jobs, i) => (
                           <div key={i} className="flex items-start gap-3">
                              <SiTicktick className="text-blue-600 dark:text-blue-400 mt-1 shrink-0 text-lg" />
                              <p className="text-gray-700 dark:text-gray-300 font-medium">
                                 {jobs}
                              </p>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-10">
                     <Link href="/hire-me">
                        <button className="px-8 py-3.5 text-white font-semibold bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95">
                           Let’s Work Together
                        </button>
                     </Link>
                  </div>

                  {/* 🔴 NEW SECTION: My Approach (লাল দাগ দেওয়া ফাঁকা জায়গার জন্য) */}
                  <div className="mt-16 pt-10 border-t border-gray-200 dark:border-gray-800">
                     <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                        My Approach
                     </h2>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Step 1 */}
                        <div className="p-6 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-slate-700/50 hover:border-blue-500/30 transition-colors">
                           <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl mb-4 font-bold text-xl">
                              01
                           </div>
                           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                              Discovery
                           </h3>
                           <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              Understanding your goals, target audience, and
                              project requirements to create a solid foundation.
                           </p>
                        </div>
                        {/* Step 2 */}
                        <div className="p-6 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-slate-700/50 hover:border-blue-500/30 transition-colors">
                           <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl mb-4 font-bold text-xl">
                              02
                           </div>
                           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                              Execution
                           </h3>
                           <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              Transforming ideas into reality using modern
                              technologies and industry best practices.
                           </p>
                        </div>
                        {/* Step 3 */}
                        <div className="p-6 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-slate-700/50 hover:border-blue-500/30 transition-colors">
                           <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl mb-4 font-bold text-xl">
                              03
                           </div>
                           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                              Delivery
                           </h3>
                           <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              Rigorous testing and seamless deployment, ensuring
                              a flawless final product for your users.
                           </p>
                        </div>
                     </div>
                  </div>
                  {/* --- END NEW SECTION --- */}
               </div>
            </div>

            {/* Sidebar (Right Column - Other Services) */}
            <div className="col-span-4 lg:col-span-3">
               {/* 🔴 FIX: Sidebar Header - rounded-tl-[50px] ব্যবহার করে টপ-লেফট কর্নার গোল করা হয়েছে */}
               <div className="bg-gray-100 dark:bg-gray-800 py-3 px-6 shadow-md mt-3 text-end rounded-tl-xl border-r-3 border-red-600">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                     Beyond the Basics
                  </h3>
               </div>

               <div className="flex flex-col gap-5 py-6">
                  {othersServices.map(
                     ({ _id, heading, slug, shortDesc, icons }) => {
                        const DynamicIcon = IconLibrary[icons];

                        return (
                           <div
                              key={_id}
                              className="group flex flex-col items-center p-6 space-y-4 text-center bg-white border border-gray-100 shadow-sm rounded-2xl dark:bg-slate-800/60 dark:border-slate-700 transition-all hover:-translate-y-1 hover:shadow-md"
                           >
                              <span className="inline-block p-4 text-blue-600 bg-blue-50 rounded-full dark:text-blue-400 dark:bg-blue-900/30 group-hover:scale-110 transition-transform">
                                 {DynamicIcon ? (
                                    <DynamicIcon className="w-7 h-7" />
                                 ) : (
                                    <div className="w-7 h-7" />
                                 )}
                              </span>

                              <div>
                                 <h1 className="text-xl font-bold text-gray-800 capitalize dark:text-white">
                                    {heading}
                                 </h1>
                                 <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-3">
                                    {shortDesc}
                                 </p>
                              </div>

                              <Link
                                 href={`/services/${slug}`}
                                 className="flex items-center text-sm font-bold text-blue-600 capitalize transition-colors duration-300 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300"
                              >
                                 <span className="mx-1">Explore Service</span>
                                 <svg
                                    className="w-4 h-4 mx-1 transition-transform group-hover:translate-x-1"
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
