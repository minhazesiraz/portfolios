"use client";

import Image from "next/image";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
   {
      text: `Working with them was a breeze. They understood our vision perfectly and delivered beyond expectations. A truly professional team!.`,
      name: "Alice Johnson",
      role: "Junior Software Engineer at Stripe",
      image: "https://images.unsplash.com/photo-1499470932971-a90681ce8530?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80"
   },
   {
      text: `Working with them was seamless and enjoyable. Their expertise truly transformed our vision into reality with great quality and care.`,
      name: "Deborah Blevins",
      role: "Software Engineer at Microsoft",
      image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=880&q=80"
   },
   {
      text: `I'm thrilled with the results. The team's dedication and skill are evident in every detail of the project. Highly recommended!`,
      name: "Charles Smith",
      role: "Product Manager at Google",
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=870&q=80"
   }
];

export default function TwoTestimonialsComps() {
   const [currentIndex, setCurrentIndex] = useState(0);

   const prevTestimonial = () => {
      setCurrentIndex((prev) =>
         prev === 0 ? testimonials.length - 1 : prev - 1
      );
   };

   const nextTestimonial = () => {
      setCurrentIndex((prev) =>
         prev === testimonials.length - 1 ? 0 : prev + 1
      );
   };

   const { text, name, role, image } = testimonials[currentIndex];

   return (
      <section className="space-y-6 px-6">
         <div className="relative px-6 py-10 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm rounded-lg shadow-lg">
            <h1 className="text-2xl font-semibold text-center text-gray-800 capitalize lg:text-3xl dark:text-white">
               What clients are saying
            </h1>

            <div className="flex justify-center mx-auto mt-6">
               <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
               <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
               <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
            </div>

            {/* Testimonial Content - Added min-height for consistency */}
            <div className="max-w-4xl mx-auto mt-16 text-center min-h-[250px] sm:min-h-[200px] flex flex-col justify-center">
               <p className="text-lg text-gray-600 dark:text-gray-300 lg:mx-8">
                  {text}
               </p>

               <div className="flex flex-col items-center justify-center mt-8">
                  <Image
                     width={100}
                     height={100}
                     className="object-cover rounded-full w-14 h-14"
                     src={image}
                     alt={name}
                  />
                  <div className="mt-4 text-center">
                     <h1 className="font-semibold text-gray-800 dark:text-white">
                        {name}
                     </h1>
                     <span className="text-sm text-gray-500 dark:text-gray-400">
                        {role}
                     </span>
                  </div>
               </div>
            </div>

            {/* Left Arrow - Position updated */}
            <button
               onClick={prevTestimonial}
               title="left arrow"
               className="absolute bottom-24 right-20 lg:top-1/2 lg:left-4 lg:-translate-y-1/2 lg:bottom-auto lg:right-auto p-2 text-gray-800 transition-colors duration-300 border rounded-full rtl:-scale-x-100 dark:text-gray-200 dark:hover:bg-gray-800 hover:bg-gray-100 z-10 bg-blue-50/50 dark:bg-gray-800/50 cursor-pointer"
            >
               {/* <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="M15 19l-7-7 7-7"
                  />
               </svg> */}
               <FaArrowLeft />
            </button>

            {/* Right Arrow - Position updated */}
            <button
               onClick={nextTestimonial}
               title="right arrow"
               className="absolute bottom-24 right-8 lg:top-1/2 lg:right-4 lg:-translate-y-1/2 lg:bottom-auto p-2 text-gray-800 transition-colors duration-300 border rounded-full rtl:-scale-x-100 dark:text-gray-200 dark:hover:bg-gray-800 hover:bg-gray-100 z-10 bg-blue-50/50 dark:bg-gray-800/50 cursor-pointer"
            >
               {/* <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="M9 5l7 7-7 7"
                  />
               </svg> */}
               <FaArrowRight />
            </button>
         </div>
      </section>
   );
}
