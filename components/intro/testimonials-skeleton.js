// components/testimonials-skeleton.jsx

const TestimonialsSkeleton = () => {
   return (
      <section>
         <div className="px-6 py-10 mx-auto animate-pulse">
            {/* Section title placeholder */}
            <div className="h-8 w-64 mt-2 bg-gray-300 rounded-lg dark:bg-gray-600"></div>

            <main className="relative z-20 w-full mt-8 md:flex md:items-center xl:mt-12">
               {/* Main background placeholder */}
               <div className="absolute w-full bg-gray-200 -z-10 md:h-96 rounded-2xl dark:bg-gray-800"></div>

               <div className="w-full p-6 md:flex md:items-center rounded-2xl md:p-0 lg:px-12 md:justify-evenly">
                  {/* Image placeholder */}
                  <div className="h-24 w-24 md:mx-6 rounded-full bg-gray-300 shadow-md md:h-[32rem] md:w-80 lg:h-[36rem] lg:w-[26rem] md:rounded-2xl dark:bg-gray-600"></div>

                  <div className="mt-2 md:mx-6">
                     {/* Name placeholder */}
                     <div className="h-6 w-40 bg-gray-300 rounded-lg dark:bg-gray-600"></div>

                     {/* Designation placeholder */}
                     <div className="h-4 w-32 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></div>

                     {/* Message placeholder */}
                     <div className="mt-6 space-y-3">
                        <div className="h-4 w-full bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                        <div className="h-4 w-5/6 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                     </div>

                     <div className="flex items-center justify-between mt-6 md:justify-start">
                        {/* Previous button placeholder */}
                        <div className="p-2 w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600"></div>

                        {/* Next button placeholder */}
                        <div className="p-2 w-10 h-10 rounded-full bg-gray-300 md:mx-6 dark:bg-gray-600"></div>
                     </div>
                  </div>
               </div>
            </main>
         </div>
      </section>
   );
};

export default TestimonialsSkeleton;
