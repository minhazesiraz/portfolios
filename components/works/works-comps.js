"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiGithub } from "react-icons/fi";
import { LuLink } from "react-icons/lu";
// Portfolio items
const portfolioItems = [
   {
      id: 1,
      images:
         "https://images.unsplash.com/photo-1621111848501-8d3634f82336?ixlib=rb-1.2.1&auto=format&fit=crop&w=1565&q=80",
      heading: "Best website collections",
      categories: "Website",
      type: "web services",
      visit_site: "#",
      source_code: "#"
   },
   {
      id: 2,
      images:
         "https://images.unsplash.com/photo-1621609764180-2ca554a9d6f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=764&q=80",
      heading: "Block of Ui kit collections",
      categories: "Ui kit",
      type: "apps"
   },
   {
      id: 3,
      images:
         "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80",
      heading: "Ton’s of mobile mockup",
      categories: "Mockups",
      type: "apps"
   },
   {
      id: 4,
      images:
         "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80",
      heading: "Creative Branding Solutions",
      categories: "Branding",
      type: "data & insights"
   },
   {
      id: 5,
      images:
         "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80",
      heading: "Smooth Web Animations",
      categories: "Animation",
      type: "web services"
   },
   {
      id: 6,
      images:
         "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80",
      heading: "Responsive E-commerce Site",
      categories: "Website",
      type: "web services"
   },
   {
      id: 7,
      images:
         "https://images.unsplash.com/photo-1600132806608-231446b2e7af?ixlib=rb-1.2.1&auto=format&fit=crop&w=1374&q=80",
      heading: "Best free website layout",
      categories: "Wareframe",
      type: "creative works"
   }
];

const WorksComps = ({ works }) => {
   const [activeFilter, setActiveFilter] = useState("web services"); // ✅ show all by default
   const [filteredItems, setFilteredItems] = useState(works);
   const [imgError, setImgError] = useState({});

   useEffect(() => {
      if (activeFilter === "all of it") {
         setFilteredItems(works);
      } else {
         setFilteredItems(works.filter((item) => item.type === activeFilter));
      }
   }, [activeFilter, works]);

   return (
      <section className="py-6 lg:py-16">
         <div className="container px-6 py-10 mx-auto">
            {/* Section heading */}
            <h1 className="text-2xl font-semibold text-center text-gray-800 capitalize lg:text-3xl dark:text-white">
               Latest Works
            </h1>

            <p className="mt-4 text-center text-gray-500 dark:text-gray-300 max-w-4xl mx-auto">
               Browse latest showcases highlighting skills in{" "}
               <span className="text-blue-500 dark:text-blue-400">
                  UI/UX Design
               </span>
               ,{" "}
               <span className="text-blue-500 dark:text-blue-400">
                  Full-Stack Web Design
               </span>
               , and{" "}
               <span className="text-blue-500 dark:text-blue-400">
                  End-to-End Data Analytics
               </span>
               . Each showcase demonstrates creativity, professional expertise,
               and impactful results.
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center py-4 mt-4 overflow-x-auto overflow-y-hidden">
               {[
                  { label: "All of it", type: "all of it" },
                  { label: "Creative Works", type: "creative works" },
                  { label: "Web Services", type: "web services" },
                  { label: "Apps", type: "apps" },
                  { label: "Data & Insights", type: "data & insights" }
               ].map((filter) => (
                  <button
                     key={filter.type}
                     onClick={() => setActiveFilter(filter.type)}
                     className={`h-12 px-8 py-2 -mb-px text-sm text-center bg-transparent border-b-2 sm:text-base whitespace-nowrap focus:outline-none cursor-pointer ${
                        activeFilter === filter.type
                           ? "border-blue-500 dark:border-blue-400 text-blue-500 dark:text-blue-400"
                           : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-white dark:hover:border-gray-400 hover:border-gray-400"
                     }`}
                  >
                     {filter.label}
                  </button>
               ))}
            </div>

            {/* Portfolio Items Grid */}
            <section className="grid grid-cols-1 gap-8 mt-8 md:grid-cols-2 xl:grid-cols-3 lg:mt-12">
               {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                     <div
                        key={item._id}
                        className="relative overflow-hidden rounded-lg shadow-lg group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                     >
                        {/* Image with fallback */}
                        <Image
                           src={
                              imgError[item.id]
                                 ? `https://placehold.co/800x600/E0E7FF/3F51B5?text=${encodeURIComponent(
                                      item.heading
                                   )}`
                                 : item.images
                           }
                           alt={item.heading}
                           width={800}
                           height={600}
                           className="object-cover w-full h-64 sm:h-72 lg:h-80 xl:h-96 group-hover:scale-105 transition-transform duration-500 ease-in-out"
                           onError={() =>
                              setImgError((prev) => ({
                                 ...prev,
                                 [item.id]: true
                              }))
                           }
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                           <h2 className="text-xl font-bold text-white capitalize">
                              {item.heading}
                           </h2>
                           <p className="mt-1 text-base tracking-wider text-blue-300 uppercase">
                              {item.categories}
                           </p>

                           {/* Buttons */}
                           <div className="grid grid-cols-2 gap-3 text-center">
                              {item.visit_site && (
                                 <Link
                                    href={item.visit_site}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white font-semibold text-sm rounded hover:bg-blue-600 transition-colors col-span-1 uppercase"
                                 >
                                    <LuLink className="text-lg" />
                                    <span>Visit Site</span>
                                 </Link>
                              )}

                              {item.source_code && (
                                 <Link
                                    href={item.source_code}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white font-semibold text-sm rounded hover:bg-blue-600 transition-colors col-span-1 uppercase"
                                 >
                                    <FiGithub className="text-lg" />
                                    <span>Source Code</span>
                                 </Link>
                              )}
                           </div>
                        </div>
                     </div>
                  ))
               ) : (
                  <p className="col-span-full text-center text-gray-600 dark:text-gray-300 text-lg">
                     No items found for this category.
                  </p>
               )}
            </section>
         </div>
      </section>
   );
};

export default WorksComps;
