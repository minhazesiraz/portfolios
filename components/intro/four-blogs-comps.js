import Image from "next/image";
import Link from "next/link";

export default function FourBlogsComps({ blogs }) {
   console.log(blogs);
   return (
      <section>
         <div className="container px-6 m-auto">
            <div className="text-center">
               <h2 className="text-2xl font-semibold text-gray-800 dark:text-white lg:text-3xl">
                  Latest Blogs
               </h2>
               <p className="my-4 text-gray-600 dark:text-gray-400 text-md lg:text-lg">
                  {/* A few fresh thoughts and stories I’ve shared recently */}
                  A handful of recent reflections and stories
                  <br /> — each written with passion and purpose.
               </p>
            </div>
            <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-8">
               {blogs.map((jobs) => (
                  <div key={jobs._id} className="lg:flex col-span-4">
                     <Image
                        width={334}
                        height={334}
                        className="object-cover w-full h-56 rounded-lg lg:w-64"
                        // src="https://images.unsplash.com/photo-1544654803-b69140b285a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1470&q=80"
                        src={jobs.thumbnail}
                        alt=""
                     />

                     <div className="flex flex-col justify-between py-6 lg:mx-6">
                        <Link
                           href={`/blogs/${jobs.slug}`}
                           className="text-xl font-semibold text-gray-800 hover:underline dark:text-white"
                        >
                           {/* Morning routine to boost your mood */}
                           {jobs.titles}
                        </Link>
                        <span className="text-sm text-gray-500 dark:text-gray-300">
                           {/* On: 25 November 2020 */}
                           Created on{" "}
                           {new Date(jobs.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                 year: "numeric",
                                 month: "long",
                                 day: "numeric",
                                 hour: "numeric",
                                 minute: "numeric",
                                 //  second: "numeric",
                                 hour12: true
                              }
                           )}
                        </span>
                     </div>
                  </div>
               ))}
            </div>
            <div className="text-center mt-6 flex gap-6 justify-center">
               <Link
                  href="/blogs"
                  className="px-6 py-2 text-sm font-medium rounded-md border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white focus:outline-none focus:ring focus:ring-blue-300 dark:border-blue-500 dark:text-blue-500 dark:hover:bg-blue-500 dark:hover:text-white dark:focus:ring-blue-300 hidden lg:inline-block"
               >
                  Schedule a Meeting
               </Link>
               <Link
                  href="/blogs"
                  className="px-6 py-2 text-sm font-medium text-blue-500 hover:text-blue-600"
               >
                  Explore more →
               </Link>
            </div>
         </div>
      </section>
   );
}
