"use client";

import Image from "next/image";
import { useEffect, useState } from "react"; // Removed Image import from next/image, now using standard <img> tag

// Portfolio items are moved outside the component to avoid redefinition
const portfolioItems = [
   {
      id: 1,
      image: "https://images.unsplash.com/photo-1621111848501-8d3634f82336?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1565&q=80",
      title: "Best website collections",
      category: "Website",
      type: "web services",
      visit_site: "#",
      github_links: "#"
   },
   {
      id: 2,
      image: "https://images.unsplash.com/photo-1621609764180-2ca554a9d6f2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80",
      title: "Block of Ui kit collections",
      category: "Ui kit",
      type: "apps"
   },
   {
      id: 3,
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Ton’s of mobile mockup",
      category: "Mockups",
      type: "apps"
   },
   {
      id: 4,
      image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Creative Branding Solutions",
      category: "Branding",
      type: "data & insights"
   },
   {
      id: 5,
      image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Smooth Web Animations",
      category: "Animation",
      type: "web services"
   },
   {
      id: 6,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&ixid=MnwxMjA3fDBMHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Responsive E-commerce Site",
      category: "Website",
      type: "web services"
   },
   // Added an extra item to showcase a "Wareframe" category, adapting to the original HTML layout
   {
      id: 7,
      image: "https://images.unsplash.com/photo-1600132806608-231446b2e7af?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1374&q=80",
      title: "Best free website layout",
      category: "Wareframe",
      type: "creative works" // Assuming Wareframe falls under web design for filtering
   }
];

const WorksComps = () => {
   // Renamed component to WorksComps
   // State to manage the currently active filter type, initialized to "web services"
   const [activeFilter, setActiveFilter] = useState("web services");
   // State to hold the items that are currently displayed based on the filter
   const [filteredItems, setFilteredItems] = useState(portfolioItems);
   // State to track image loading errors, using item ID as key
   const [imgError, setImgError] = useState({});

   // Effect hook to re-filter items whenever the activeFilter changes
   useEffect(() => {
      if (activeFilter === "all of it") {
         setFilteredItems(portfolioItems);
      } else {
         setFilteredItems(
            portfolioItems.filter((item) => item.type === activeFilter)
         );
      }
   }, [activeFilter]); // Dependency array ensures this effect runs only when activeFilter changes

   // Handler for clicking filter buttons
   const handleFilterClick = (filterType) => {
      setActiveFilter(filterType);
   };

   return (
      <section className="py-6 lg:py-16">
         <div className="container px-6 py-10 mx-auto">
            {/* Section Title */}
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
            <div
               className="flex flex-wrap justify-center py-4 mt-4 overflow-x-auto overflow-y-hidden"
               //  className="flex py-4 mt-4 overflow-x-auto overflow-y-hidden md:justify-center dark:border-gray-700"
            >
               {[
                  { label: "All of it", type: "all of it" },
                  { label: "Creative Works", type: "creative works" },
                  { label: "Web Services", type: "web services" },
                  { label: "Apps", type: "apps" },
                  { label: "Data & Insights", type: "data & insights" }
               ].map((filter) => (
                  <button
                     key={filter.type}
                     onClick={() => handleFilterClick(filter.type)}
                     //  className={`h-12 px-6 py-2 text-sm font-medium rounded-full transition-all duration-300 ease-in-out cursor-pointer ${
                     //     activeFilter === filter.type
                     //        ? "bg-blue-600 text-white shadow-md transform scale-105"
                     //        : "bg-gray-100 text-gray-700 hover:bg-blue-100 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-blue-800"
                     //  } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50`}
                     //  className="h-12 px-8 py-2 -mb-px text-sm text-center text-blue-600 bg-transparent border-b-2 border-blue-500 sm:text-base dark:border-blue-400 dark:text-blue-300 whitespace-nowrap focus:outline-none"
                     className={`h-12 px-8 py-2 -mb-px text-sm text-center bg-transparent border-b-2 sm:text-base whitespace-nowrap cursor-base focus:outline-none cursor-pointer ${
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
                        key={item.id}
                        className="relative overflow-hidden rounded-lg shadow-lg group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                     >
                        {/* Using a standard <img> tag with error fallback */}
                        <Image
                           src={
                              imgError[item.id]
                                 ? `https://placehold.co/800x600/E0E7FF/3F51B5?text=${encodeURIComponent(
                                      item.title
                                   )}` // Placeholder for error
                                 : item.image
                           }
                           alt={item.title}
                           width={800} // Providing a width for the image
                           height={600} // Providing a height for the image
                           className="object-cover w-full h-64 sm:h-72 lg:h-80 xl:h-96 group-hover:scale-105 transition-transform duration-500 ease-in-out"
                           onError={() =>
                              setImgError((prev) => ({
                                 ...prev,
                                 [item.id]: true
                              }))
                           }
                        />
                        {/* Overlay for title and category */}
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                           <h2 className="text-xl font-bold text-white capitalize">
                              {item.title}
                           </h2>
                           <p className="mt-1 text-base tracking-wider text-blue-300 uppercase">
                              {item.category}
                           </p>
                           {/* Live Link Button */}
                           <div className="grid grid-cols-2 gap-3 text-center">
                              {item.visit_site && (
                                 <a
                                    href={item.visit_site}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-block px-4 py-2 bg-blue-500 text-white font-semibold text-sm rounded hover:bg-blue-600 transition-colors grid-span-1"
                                 >
                                    Go Live
                                 </a>
                              )}
                              {item.github_links && (
                                 <a
                                    href={item.github_links}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-block px-4 py-2 bg-blue-500 text-white font-semibold text-sm rounded hover:bg-blue-600 transition-colors"
                                 >
                                    GitHub
                                 </a>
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
