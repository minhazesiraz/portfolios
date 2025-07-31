"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// ✅ Move portfolioItems outside the component to avoid redefinition on re-renders
const portfolioItems = [
   {
      id: 1,
      image: "https://images.unsplash.com/photo-1621111848501-8d3634f82336?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1565&q=80",
      title: "Best website collections",
      category: "Website",
      type: "web design"
   },
   {
      id: 2,
      image: "https://images.unsplash.com/photo-1621609764180-2ca554a9d6f2?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80",
      title: "Block of Ui kit collections",
      category: "Ui kit",
      type: "app design"
   },
   {
      id: 3,
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Ton’s of mobile mockup",
      category: "Mockups",
      type: "app design"
   },
   {
      id: 4,
      image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Creative Branding Solutions",
      category: "Branding",
      type: "branding"
   },
   {
      id: 5,
      image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Smooth Web Animations",
      category: "Animation",
      type: "animation"
   },
   {
      id: 6,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&ixid=MnwxMjA3fDBMHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      title: "Responsive E-commerce Site",
      category: "Website",
      type: "web design"
   }
];

const IntroSection = () => {
   const [activeFilter, setActiveFilter] = useState("all");
   const [filteredItems, setFilteredItems] = useState(portfolioItems);
   const [imgError, setImgError] = useState({});

   useEffect(() => {
      if (activeFilter === "all") {
         setFilteredItems(portfolioItems);
      } else {
         setFilteredItems(
            portfolioItems.filter((item) => item.type === activeFilter)
         );
      }
   }, [activeFilter]); // ✅ Removed portfolioItems from dependency list

   const handleFilterClick = (filterType) => {
      setActiveFilter(filterType);
   };

   return (
      <section className="py-16">
         <div className="container px-6 py-12 mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white">
               Portfolio
            </h1>

            <div className="mt-8 xl:mt-16 lg:flex lg:-mx-12">
               <div className="lg:mx-12">
                  <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
                     Table of Content
                  </h1>

                  <div className="mt-4 space-y-4 lg:mt-8">
                     {[
                        "all",
                        "web design",
                        "app design",
                        "branding",
                        "animation"
                     ].map((type) => (
                        <button
                           key={type}
                           onClick={() => handleFilterClick(type)}
                           className={`block text-left ${
                              activeFilter === type
                                 ? "text-blue-500 dark:text-blue-400"
                                 : "text-gray-500 dark:text-gray-300"
                           } hover:underline focus:outline-none`}
                        >
                           {type.charAt(0).toUpperCase() + type.slice(1)}
                        </button>
                     ))}
                  </div>
               </div>

               <div className="flex-1 mt-8 lg:mx-12 lg:mt-0">
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                     {filteredItems.map((item) => (
                        <div key={item.id}>
                           <Image
                              width={844}
                              height={844}
                              className="object-cover w-full rounded-lg h-96"
                              src={
                                 imgError[item.id]
                                    ? "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                                    : item.image
                              }
                              alt={item.title}
                              onError={() =>
                                 setImgError((prev) => ({
                                    ...prev,
                                    [item.id]: true
                                 }))
                              }
                           />
                           <h2 className="mt-4 text-xl font-semibold text-gray-800 capitalize dark:text-white">
                              {item.title}
                           </h2>
                           <p className="mt-2 text-lg tracking-wider text-blue-500 uppercase dark:text-blue-400">
                              {item.category}
                           </p>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default IntroSection;
