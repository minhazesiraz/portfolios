"use client";

import Image from "next/image";
import { useState } from "react";

export default function Intro() {
   // Define testimonial data
   const testimonials = [
      {
         name: "Ema Watson",
         title: "Marketing Manager at Stech",
         quote: "“Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore quibusdam ducimus libero ad tempora doloribus expedita laborum saepe voluptas perferendis delectus assumenda”.",
         image: "https://images.unsplash.com/photo-1488508872907-592763824245?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
      },
      {
         name: "John Doe",
         title: "CEO at Tech Solutions",
         quote: "“This company transformed our online presence. Their dedication and creativity are unmatched. Highly recommend their services!”",
         image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
      },
      {
         name: "Jane Smith",
         title: "Product Designer at Innovate Co.",
         quote: "“Working with them was a breeze. They understood our vision perfectly and delivered beyond expectations. A truly professional team!”",
         image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
      }
   ];

   // State to manage the current testimonial index
   const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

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

   // Get the current testimonial based on the index
   const currentTestimonial = testimonials[currentTestimonialIndex];

   return (
      <>
         {" "}
         {/* Using a React Fragment to return multiple top-level elements */}
         {/* Existing Intro Content Section */}
         <section>
            <div className="container px-6 py-16 mx-auto">
               <div className="items-center lg:flex">
                  <div className="w-full lg:w-1/2">
                     <div className="lg:max-w-lg">
                        <h1 className="text-3xl font-semibold text-gray-800 dark:text-white lg:text-4xl">
                           Best place to choose <br /> your{" "}
                           <span className="text-blue-500">clothes</span>
                        </h1>

                        <p className="mt-3 text-gray-600 dark:text-gray-400">
                           Lorem ipsum dolor sit amet, consectetur adipisicing
                           elit. Porro beatae error laborum ab amet sunt
                           recusandae? Reiciendis natus perspiciatis optio.
                        </p>

                        <button className="w-full px-5 py-2 mt-6 text-sm tracking-wider text-white uppercase transition-colors duration-300 transform bg-blue-600 rounded-lg lg:w-auto hover:bg-blue-500 focus:outline-none focus:bg-blue-500">
                           Shop Now
                        </button>
                     </div>
                  </div>

                  <div className="flex items-center justify-center w-full mt-6 lg:mt-0 lg:w-1/2">
                     <Image
                        width={390}
                        height={390}
                        className="w-full h-full lg:max-w-3xl object-cover"
                        src="https://merakiui.com/images/components/Catalogue-pana.svg"
                        alt="Catalogue-pana.svg"
                        onError={(e) => {
                           e.target.onerror = null;
                           e.target.src =
                              "https://placehold.co/600x400/cccccc/333333?text=Image+Not+Found";
                        }}
                     />
                  </div>
               </div>
            </div>
         </section>
         {/* Testimonials Section max-w-6xl */}
         <section>
            <div className="px-6 py-10 mx-auto">
               <p className="text-xl font-medium text-blue-500">Testimonials</p>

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
                        src={currentTestimonial.image} // Dynamic image source
                        alt={`${currentTestimonial.name} photo`} // Dynamic alt text
                        onError={(e) => {
                           e.target.onerror = null;
                           e.target.src =
                              "https://placehold.co/200x200/cccccc/333333?text=Client+Photo";
                        }}
                     />

                     <div className="mt-2 md:mx-6">
                        <div>
                           <p className="text-xl font-medium tracking-tight text-white">
                              {currentTestimonial.name}
                           </p>
                           <p className="text-blue-200">
                              {currentTestimonial.title}
                           </p>
                        </div>

                        <p className="mt-4 text-lg leading-relaxed text-white md:text-xl">
                           {currentTestimonial.quote}
                        </p>

                        <div className="flex items-center justify-between mt-6 md:justify-start">
                           <button
                              title="left arrow"
                              onClick={handlePrevTestimonial} // Add onClick handler
                              className="p-2 text-white transition-colors duration-300 border rounded-full rtl:-scale-x-100 hover:bg-blue-400"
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
                              className="p-2 text-white transition-colors duration-300 border rounded-full rtl:-scale-x-100 md:mx-6 hover:bg-blue-400"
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
