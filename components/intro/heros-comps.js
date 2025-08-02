import Link from "next/link";

export default function HerosComps() {
   return (
      <>
         <section>
            {/* <div className="container px-6 py-16 mx-auto">
               <div className="items-center lg:flex">
                  <div className="w-full lg:w-1/2">
                     <div className="lg:max-w-lg">
                        <h1 className="text-3xl font-semibold text-gray-800 dark:text-white lg:text-4xl">
                           Launch your vision.{" "}
                           <span className="text-blue-500">
                              Built to scale.
                           </span>
                        </h1>

                        <p className="mt-3 text-gray-600 dark:text-gray-400">
                           I build high-performance web applications that
                           don&apos;t just work—they grow with your business.
                           From seamless user experiences to rock-solid
                           codebases, I help startups and teams launch
                           applications ready for long-term success.
                        </p>

                        <div className="flex flex-col md:flex-row text-center">
                           <Link
                              href="/hire-me"
                              className="w-full px-5 py-2 mt-6 text-sm tracking-wider text-white uppercase transition-colors duration-300 transform border border-blue-600 rounded-md lg:w-auto hover:bg-blue-600 focus:outline-none focus:bg-blue-500 mr-5"
                           >
                              Schedule a Meeting
                           </Link>

                           <Link
                              href="/services"
                              className="w-full px-5 py-2 mt-6 text-sm tracking-wider text-white uppercase transition-colors duration-300 transform bg-blue-600 rounded-md lg:w-auto hover:bg-blue-500 focus:outline-none focus:bg-blue-500"
                           >
                              Learn More
                           </Link>
                        </div>
                     </div>
                  </div>

                  <div className="flex items-center justify-center w-full mt-6 lg:mt-0 lg:w-1/2">
                     <Image
                        width={390}
                        height={390}
                        className="w-full h-full lg:max-w-3xl object-cover rounded-2xl"
                        // src="https://merakiui.com/images/components/Catalogue-pana.svg"
                        src="/dark-project-app-screenshot.png"
                        alt="Catalogue-pana.svg"
                     />
                  </div>
               </div>
            </div> */}

            <div className="relative isolate px-6 pt-14 lg:px-8">
               <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                  <div className="hidden sm:mb-8 sm:flex sm:justify-center">
                     <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
                        Announcing our next round of funding.{" "}
                        <Link href="#" className="font-semibold text-blue-600">
                           <span
                              aria-hidden="true"
                              className="absolute inset-0"
                           ></span>
                           Read more <span aria-hidden="true">&rarr;</span>
                        </Link>
                     </div>
                  </div>
                  <div className="text-center">
                     {/* <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
                        Data to enrich your online business
                     </h1> */}

                     <h1
                        //  className="text-5xl font-semibold text-gray-800 dark:text-white lg:text-4xl"
                        className="text-5xl font-semibold tracking-tight text-balance text-gray-900 dark:text-gray-200 sm:text-7xl"
                     >
                        Launch your vision.{" "}
                        <span className="text-blue-500 dark:text-blue-400">
                           Built to scale.
                        </span>
                     </h1>
                     <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
                        Don&apos;t just dream it—build it. I specialize in
                        turning bold visions into high-performance web
                        applications that are both a pleasure to use and a
                        reliable asset for businesses.
                     </p>
                     <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link
                           href="#"
                           className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                           Schedule a Meeting
                        </Link>
                        <Link
                           href="#"
                           className="text-sm/6 font-semibold text-blue-500"
                        >
                           Learn more <span aria-hidden="true">→</span>
                        </Link>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </>
   );
}
