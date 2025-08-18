export default function Loading() {
   // Or a custom loading skeleton component
   return (
      <section>
         <div className="container px-6 py-12 lg:py-20 mx-auto animate-pulse">
            <div className="lg:flex lg:-mx-6">
               <div className="lg:w-3/4 lg:px-6">
                  <div className="relative">
                     <div className="w-full h-80 xl:h-[28rem] rounded-xl bg-gray-300 dark:bg-gray-700"></div>
                     <div className="absolute bottom-4 left-4 z-10">
                        <div className="flex space-x-2">
                           <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                           <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                           <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                           <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                        </div>
                     </div>
                  </div>

                  <div className="mt-6">
                     <h1 className="w-3/4 h-8 bg-gray-200 rounded-lg dark:bg-gray-700"></h1>
                     <p className="w-full h-4 mt-4 bg-gray-200 rounded-lg dark:bg-gray-700"></p>
                     <p className="w-5/6 h-4 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></p>
                     <p className="w-full h-4 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></p>
                     <p className="w-1/2 h-4 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></p>

                     <div className="flex items-center mt-6">
                        <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                        <div className="mx-4">
                           <div className="w-32 h-4 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                           <div className="w-24 h-3 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="mt-8 lg:w-1/4 lg:mt-0 lg:px-6">
                  {[...Array(4)].map((_, i) => (
                     <div key={i} className="mb-6">
                        <div className="w-48 h-4 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                        <div className="w-full h-3 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                        <div className="w-5/6 h-3 mt-2 bg-gray-200 rounded-lg dark:bg-gray-700"></div>
                        {i !== 3 && (
                           <div className="my-6 border-t border-gray-200 dark:border-gray-700"></div>
                        )}
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
}
