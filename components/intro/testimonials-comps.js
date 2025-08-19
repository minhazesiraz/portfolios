"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import TestimonialsSkeleton from "./testimonials-skeleton";

export default function TestimonialsComps() {
   const [testimonials, setTestimonials] = useState([]);
   const [loading, setLoading] = useState(true);
   const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

   useEffect(() => {
      const testimonials = async () => {
         try {
            const response = await fetch("/api/testimonials");
            const data = await response.json();
            if (data.success) {
               setTestimonials(data.testimonials);
            } else {
               console.log("Failed to fetch testimonials");
            }
         } catch (error) {
            console.log("Error fetching testimonials:", error);
         } finally {
            setLoading(false);
         }
      };

      testimonials();
   }, []);

   // Function to go to the next testimonial
   const handleNextTestimonial = () => {
      setCurrentTestimonialIndex(
         (prevIndex) => (prevIndex + 1) % testimonials.length
      );
   };

   // Function to go to the previous testimonial
   const handlePrevTestimonial = () => {
      setCurrentTestimonialIndex(
         (prevIndex) =>
            (prevIndex - 1 + testimonials.length) % testimonials.length
      );
   };

   if (loading) return <TestimonialsSkeleton />;
   if (!testimonials.length) return <p>No testimonials found.</p>;

   // Get the current testimonial based on the index
   const currentTestimonial = testimonials[currentTestimonialIndex];

   const designate =
      currentTestimonial.designation + " at " + currentTestimonial.company;

   return (
      <>
         {/* Testimonials Section max-w-6xl */}
         <section>
            <div className="px-6 py-10 mx-auto">
               {/* <p className="text-xl font-medium text-blue-500">Testimonials</p> */}

               <h1 className="mt-2 text-2xl font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
                  What clients are saying
               </h1>

               <main className="relative z-20 w-full mt-8 md:flex md:items-center xl:mt-12">
                  <div className="absolute w-full bg-blue-600 -z-10 md:h-96 rounded-2xl"></div>

                  <div className="w-full p-6 bg-blue-600 md:flex md:items-center rounded-2xl md:bg-transparent md:p-0 lg:px-12 md:justify-evenly">
                     <Image
                        width={844}
                        height={844}
                        className="h-24 w-24 md:mx-6 rounded-full object-cover shadow-md md:h-[32rem] md:w-80 lg:h-[36rem] lg:w-[26rem] md:rounded-2xl"
                        src={currentTestimonial.avatar} // Dynamic image source
                        alt={`${currentTestimonial.name} photo`} // Dynamic alt text
                        // onError={(e) => {
                        //    e.target.onerror = null;
                        //    e.target.src =
                        //       "https://placehold.co/200x200/cccccc/333333?text=Client+Photo";
                        // }}
                     />

                     <div className="mt-2 md:mx-6">
                        <div>
                           <p className="text-xl font-medium tracking-tight text-white">
                              {currentTestimonial.name}
                           </p>
                           <p className="text-blue-200">
                              {/* {currentTestimonial.designation} */}
                              {designate}
                           </p>
                        </div>

                        <p className="mt-4 text-lg leading-relaxed text-white md:text-xl">
                           {`“${currentTestimonial.message}”`}
                        </p>

                        <div className="flex items-center justify-between mt-6 md:justify-start">
                           <button
                              title="left arrow"
                              onClick={handlePrevTestimonial} // Add onClick handler
                              className="p-2 text-white transition-colors duration-300 border rounded-full rtl:-scale-x-100 hover:bg-blue-400 cursor-pointer"
                           >
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 className="w-6 h-6"
                                 fill="none"
                                 viewBox="0 0 24 24"
                                 stroke="currentColor"
                                 strokeWidth="2"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19l-7-7 7-7"
                                 />
                              </svg>
                           </button>

                           <button
                              title="right arrow"
                              onClick={handleNextTestimonial} // Add onClick handler
                              className="p-2 text-white transition-colors duration-300 border rounded-full rtl:-scale-x-100 md:mx-6 hover:bg-blue-400 cursor-pointer"
                           >
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 className="w-6 h-6"
                                 fill="none"
                                 viewBox="0 0 24 24"
                                 stroke="currentColor"
                                 strokeWidth="2"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                 />
                              </svg>
                           </button>
                        </div>
                     </div>
                  </div>
               </main>
            </div>
         </section>
      </>
   );
}
