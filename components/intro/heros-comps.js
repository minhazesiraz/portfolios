import Link from "next/link";

export default function HerosComps() {
   return (
      <>
         <section>
            <div className="relative isolate px-6 pt-14 lg:px-8 h-screen">
               {/* py-32 sm:py-48 lg:py-56 */}
               <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                  <div className="hidden sm:mb-8 sm:flex sm:justify-center">
                     <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 dark:ring-gray-200/10 hover:ring-gray-900/20 dark:hover:ring-gray-200/20">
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
                  <div className="text-center">
                     <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 dark:text-gray-200 sm:text-7xl">
                        Launch your vision.{" "}
                        <span className="text-blue-500">Built to scale.</span>
                     </h1>
                     <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
                        Don&apos;t just dream it—build it. I specialize in
                        turning bold visions into high-performance web
                        applications that are both a pleasure to use and a
                        reliable asset for businesses.
                     </p>
                     <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link
                           href="/hire-me"
                           className="rounded-md border border-blue-500 hover:border-blue-400 dark:hover:border-blue-500 duration-300 px-3.5 py-2.5 text-sm font-semibold text-white bg-blue-500 dark:bg-transparent shadow-xs hover:bg-blue-400 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                           Schedule a Meeting
                        </Link>
                        <Link
                           href="/services"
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
