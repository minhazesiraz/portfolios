import Image from "next/image";
import Link from "next/link";

export default function BGComps() {
   return (
      <div
         // className="relative bg-cover bg-center bg-fixed bg-no-repeat min-h-[24rem] dark:min-h-[24rem] flex items-center justify-center dark:mt-1.5 dark:lg:mt-24 mt-4 lg:mt-6"
         className="relative bg-cover bg-center bg-fixed bg-no-repeat min-h-[24rem] flex items-center justify-center mt-2 dark:lg:mt-20"
      >
         {/* Background Image with Opacity (DARK MODE ONLY) */}
         <div className="absolute inset-0 bg-cover bg-center bg-fixed bg-no-repeat dark:bg-none dark:lg:bg-[url('/heros.jpg')] dark:opacity-0 dark:lg:opacity-25"></div>

         {/* Dark Overlay (DARK MODE ONLY) */}
         <div className="absolute inset-0 dark:bg-none dark:lg:bg-black/50"></div>

         {/* Content */}
         <div className="relative lg:flex z-10 container mx-auto">
            <div className="flex items-center justify-between w-full px-6 pt-0 pb-0 lg:pt-8 lg:pb-4 lg:py-8 lg:h-[32rem] lg:w-1/2">
               <div className="max-w-xl">
                  <div className="hidden sm:mb-8 sm:flex sm:items-start sm:justify-start">
                     <div className="relative rounded-full px-3 py-1 text-xs leading-6 text-gray-600 ring-1 ring-gray-900/10 dark:ring-gray-200/10 hover:ring-gray-900/20 dark:hover:ring-gray-200/20">
                        We&apos;re excited to announce our team&apos;s upcoming
                        inventory system initiative.{" "}
                        <Link href="#" className="font-semibold text-blue-600">
                           <span
                              aria-hidden="true"
                              className="absolute inset-0"
                           ></span>
                           Read more <span aria-hidden="true">&rarr;</span>
                        </Link>
                     </div>
                  </div>

                  <h2 className="text-sm font-semibold tracking-wide text-indigo-600 lg:text-base text-center block lg:hidden">
                     Introducing
                  </h2>

                  <h2 className="text-3xl font-semibold text-gray-800 dark:text-white lg:text-4xl text-center lg:text-left">
                     From idea to scale —{" "}
                     <span className="text-blue-600 dark:text-blue-400">
                        effortlessly
                     </span>
                     .
                  </h2>

                  <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 lg:text-base text-center lg:text-left">
                     Don&apos;t just dream it — build it. I concentrate on
                     turning bold visions into high-performance web applications
                     that are both a pleasure to use and a reliable asset for
                     businesses.
                  </p>

                  <div className="flex flex-col mt-6 space-y-3 lg:space-y-0 lg:flex-row">
                     <Link
                        href="/hire-me"
                        className="block px-5 py-2 text-sm font-medium tracking-wider text-center text-slate-900 dark:text-white transition-colors duration-300 transform rounded-xs ring ring-blue-500 ring-offset-0 hover:ring-offset-2 hover:ring-offset-white dark:hover:ring-offset-gray-950 hover:bg-gradient-to-br from-blue-600 to-blue-400 hover:shadow-lg"
                     >
                        Schedule a Meeting
                     </Link>
                     <Link
                        href="/services"
                        className="block px-5 py-2 text-sm font-medium tracking-wider text-center text-gray-700 transition-colors duration-300 transform bg-gray-200 rounded-xs lg:mx-4 hover:bg-gray-300"
                     >
                        Learn More
                     </Link>
                  </div>
               </div>
            </div>

            <div className="w-full h-64 lg:w-1/2 lg:h-auto hidden lg:block">
               <div
                  // className="bg-[url('/concepts.png')] h-full w-full bg-cover bg-center bg-no-repeat relative"
                  className="flex items-center justify-center h-full w-full bg-cover bg-center bg-no-repeat relative"
                  // style={{
                  //    backgroundImage:
                  //       "url('https://images.unsplash.com/photo-1508394522741-82ac9c15ba69?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=748&q=80')"
                  // }}
               >
                  <Image
                     src="/concepts.png"
                     width={500}
                     height={500}
                     alt="Picture of the author"
                     className="h-64 w-64 lg:h-96 lg:w-96 object-cover object-center overflow-hidden"
                  />
                  {/* <div className="absolute inset-0 bg-black opacity-25"></div> */}
               </div>
            </div>
         </div>
      </div>
   );
}
