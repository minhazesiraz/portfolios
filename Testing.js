// app/components/BlogManagementTable.jsx
// This is a Server Component, as it does NOT have "use client"

import Link from "next/link"; // For navigation to edit page and pagination
// Assuming this path is correct and it exports `formattedDateWithRelativeTime`
import { getCMSBlogs } from "@/app/queries/blogs-qrs"; // Changed import to getCMSBlogs (assuming blogs-qrs is now blog-queries)
import { formattedDateWithRelativeTime } from "@/utils/formatted-date-with-relative-time";
import Image from "next/image";
// Removed: import Image from "next/image"; // Replaced with standard <img> tag

/**
 * BlogManagementTable component displays a table of blog posts with search and pagination.
 * This is a Server Component, meaning data fetching and initial rendering happen on the server.
 * Client-side interactions like search and pagination trigger full page reloads with new URL search params.
 * @param {object} props.searchParams The URL search parameters (e.g., { page: '2', search: 'keyword', status: 'published' })
 */
const BlogManagementTable = async ({ searchParams }) => {
   // Await searchParams before accessing its properties
   const params = await searchParams;

   // Correctly extract and parse parameters from params
   const currentPage = parseInt(params.page || "1", 10);
   const searchQuery = params.search || "";
   const statusFilter = params.status || "all"; // Default status to 'all' if not provided
   const limit = parseInt(params.limit || "6", 10); // Use the limit from params or default to 6

   let blogs = [];
   let total = 0;
   let pages = 0; // Initialize pages

   try {
      // Fetch blogs based on current page, limit, search query, and published status
      const result = await getCMSBlogs({
         page: currentPage,
         limit: limit,
         search: searchQuery,
         status: statusFilter // Pass the determined status
      });
      blogs = result.blogs;
      total = result.total;
      pages = result.pages; // Get total pages from the query result
   } catch (err) {
      console.error("Failed to fetch blogs in server component:", err);
      // You might want to display a more user-friendly error page or message here
      return (
         <section className="container px-4 mx-auto py-10 text-center text-red-500 dark:text-red-400">
            Failed to load blog posts. Please try again.
         </section>
      );
   }

   return (
      <section className="container px-4 mx-auto">
         <div className="sm:flex sm:items-center sm:justify-between">
            <div>
               <div className="flex items-center gap-x-3">
                  <h2 className="text-lg font-medium text-gray-800 dark:text-white">
                     Blog Posts
                  </h2>
                  <span className="px-3 py-1 text-xs text-blue-600 bg-blue-100 rounded-full dark:bg-gray-800 dark:text-blue-400">
                     {total} posts
                  </span>
               </div>
               <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                  Manage your blog posts.
               </p>
            </div>

            <div className="flex items-center mt-4 gap-x-3">
               {/* Import Button - Placeholder (no functionality) */}
               <button className="flex items-center justify-center w-1/2 px-5 py-2 text-sm text-gray-700 transition-colors duration-200 bg-white border rounded-lg gap-x-2 sm:w-auto dark:hover:bg-gray-800 dark:bg-gray-900 hover:bg-gray-100 dark:text-gray-200 dark:border-gray-700">
                  <svg
                     width="20"
                     height="20"
                     viewBox="0 0 20 20"
                     fill="none"
                     xmlns="http://www.w3.org/2000/svg"
                  >
                     <g clipPath="url(#clip0_3098_154395)">
                        <path
                           d="M13.3333 13.3332L9.99997 9.9999M9.99997 9.9999L6.66663 13.3332M9.99997 9.9999V17.4999M16.9916 15.3249C17.8044 14.8818 18.4465 14.1806 18.8165 13.3321C19.1866 12.4835 19.2635 11.5359 19.0351 10.6388C18.8068 9.7417 18.2862 8.94616 17.5555 8.37778C16.8248 7.80939 15.9257 7.50052 15 7.4999H13.95C13.6977 6.52427 13.2276 5.61852 12.5749 4.85073C11.9222 4.08295 11.104 3.47311 10.1817 3.06708C9.25943 2.66104 8.25709 2.46937 7.25006 2.50647C6.24304 2.54358 5.25752 2.80849 4.36761 3.28129C3.47771 3.7541 2.70656 4.42249 2.11215 5.23622C1.51774 6.04996 1.11554 6.98785 0.935783 7.9794C0.756025 8.97095 0.803388 9.99035 1.07431 10.961C1.34523 11.9316 1.83267 12.8281 2.49997 13.5832"
                           stroke="currentColor"
                           strokeWidth="1.67"
                           strokeLinecap="round"
                           strokeLinejoin="round"
                        />
                     </g>
                     <defs>
                        <clipPath id="clip0_3098_154395">
                           <rect width="20" height="20" fill="white" />
                        </clipPath>
                     </defs>
                  </svg>
                  <span>Import</span>
               </button>

               {/* New Post Button */}
               <Link
                  href="/dashboard/posts/new" // Link to your new blog post creation page
                  className="flex items-center justify-center w-1/2 px-5 py-2 text-sm tracking-wide text-white transition-colors duration-200 bg-blue-500 rounded-lg shrink-0 sm:w-auto gap-x-2 hover:bg-blue-600 dark:hover:bg-blue-500 dark:bg-blue-600"
               >
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth="1.5"
                     stroke="currentColor"
                     className="w-5 h-5"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                     />
                  </svg>
                  <span>New Post</span>
               </Link>
            </div>
         </div>

         <div className="mt-6 md:flex md:items-center md:justify-between">
            <div className="inline-flex overflow-hidden bg-white border divide-x rounded-lg dark:bg-gray-900 rtl:flex-row-reverse dark:border-gray-700 dark:divide-gray-700">
               {/* All Posts Filter Button */}
               <Link
                  href={{
                     pathname: "/CMS/blogs",
                     query: { page: 1, search: searchQuery, status: "all" }
                  }}
                  className={`px-5 py-2 text-xs font-medium text-gray-600 transition-colors duration-200 sm:text-sm dark:text-gray-300 cursor-pointer ${
                     statusFilter === "all"
                        ? "bg-gray-100 dark:bg-gray-800"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
               >
                  All Posts
               </Link>
               {/* Published Filter Button */}
               <Link
                  href={{
                     pathname: "/CMS/blogs",
                     query: {
                        page: 1,
                        search: searchQuery,
                        status: "published"
                     }
                  }}
                  className={`px-5 py-2 text-xs font-medium text-gray-600 transition-colors duration-200 sm:text-sm dark:text-gray-300 cursor-pointer ${
                     statusFilter === "published"
                        ? "bg-gray-100 dark:bg-gray-800"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
               >
                  Published
               </Link>
               {/* Drafts Filter Button */}
               <Link
                  href={{
                     pathname: "/CMS/blogs",
                     query: { page: 1, search: searchQuery, status: "draft" } // Changed 'drafts' to 'draft' to match query function
                  }}
                  className={`px-5 py-2 text-xs font-medium text-gray-600 transition-colors duration-200 sm:text-sm dark:text-gray-300 cursor-pointer ${
                     statusFilter === "draft"
                        ? "bg-gray-100 dark:bg-gray-800"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
               >
                  Drafts
               </Link>
            </div>

            {/* Search Input (Server-side) */}
            <div className="relative flex items-center mt-4 md:mt-0">
               <span className="absolute">
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth="1.5"
                     stroke="currentColor"
                     className="w-5 h-5 mx-3 text-gray-400 dark:text-gray-600"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                     />
                  </svg>
               </span>
               {/* Form for server-side search. Submitting this form will reload the page with new searchParams. */}
               <form action="/CMS/blogs" method="GET" className="w-full">
                  <input
                     type="text"
                     name="search" // Important: name attribute for searchParams
                     defaultValue={searchQuery} // Pre-fill with current search query
                     placeholder="Search by title or description"
                     className="block w-full py-1.5 pr-5 text-gray-700 bg-white border border-gray-200 rounded-lg md:w-80 placeholder-gray-400/70 pl-11 rtl:pr-11 rtl:pl-5 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
                  />
                  {/* Hidden inputs to preserve current page and status filter on search */}
                  <input type="hidden" name="page" value={currentPage} />
                  <input type="hidden" name="status" value={statusFilter} />
                  {/* A hidden submit button can be added if you want to trigger search on Enter key */}
                  <button type="submit" className="sr-only">
                     Search
                  </button>
               </form>
            </div>
         </div>

         <div className="flex flex-col mt-6">
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
               <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                  <div className="overflow-hidden border border-gray-200 dark:border-gray-700 md:rounded-lg">
                     <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                           <tr>
                              <th
                                 scope="col"
                                 className="py-3.5 px-4 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-gray-400"
                              >
                                 <button className="flex items-center gap-x-3 focus:outline-none">
                                    <span>Title</span>{" "}
                                    <svg
                                       className="h-3"
                                       viewBox="0 0 10 11"
                                       fill="none"
                                       xmlns="http://www.w3.org/2000/svg"
                                    >
                                       <path
                                          d="M2.13347 0.0999756H2.98516L5.01902 4.79058H3.86226L3.45549 3.79907H1.63772L1.24366 4.79058H0.0996094L2.13347 0.0999756ZM2.54025 1.46012L1.96822 2.92196H3.11227L2.54025 1.46012Z"
                                          fill="currentColor"
                                          stroke="currentColor"
                                          strokeWidth="0.1"
                                       />
                                       <path
                                          d="M0.722656 9.60832L3.09974 6.78633H0.811638V5.87109H4.35819V6.78633L2.01925 9.60832H4.43446V10.5617H0.722656V9.60832Z"
                                          fill="currentColor"
                                          stroke="currentColor"
                                          strokeWidth="0.1"
                                       />
                                       <path
                                          d="M8.45558 7.25664V7.40664H8.60558H9.66065C9.72481 7.40664 9.74667 7.42274 9.75141 7.42691C9.75148 7.42808 9.75146 7.42993 9.75116 7.43262C9.75001 7.44265 9.74458 7.46304 9.72525 7.49314C9.72522 7.4932 9.72518 7.49326 9.72514 7.49332L7.86959 10.3529L7.86924 10.3534C7.83227 10.4109 7.79863 10.418 7.78568 10.418C7.77272 10.418 7.73908 10.4109 7.70211 10.3534L7.70177 10.3529L5.84621 7.49332C5.84617 7.49325 5.84612 7.49318 5.84608 7.49311C5.82677 7.46302 5.82135 7.44264 5.8202 7.43262C5.81989 7.42993 5.81987 7.42808 5.81994 7.42691C5.82469 7.42274 5.84655 7.40664 5.91071 7.40664H6.96578H7.11578V7.25664V0.633865C7.11578 0.42434 7.29014 0.249976 7.49967 0.249976H8.07169C8.28121 0.249976 8.45558 0.42434 8.45558 0.633865V7.25664Z"
                                          fill="currentColor"
                                          stroke="currentColor"
                                          strokeWidth="0.3"
                                       />
                                    </svg>
                                 </button>
                              </th>

                              <th
                                 scope="col"
                                 className="px-12 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-gray-400"
                              >
                                 Status
                              </th>

                              <th
                                 scope="col"
                                 className="px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-gray-400"
                              >
                                 Author
                              </th>

                              <th
                                 scope="col"
                                 className="px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-gray-400"
                              >
                                 Thumbnail
                              </th>

                              <th
                                 scope="col"
                                 className="px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-gray-400"
                              >
                                 Created On
                              </th>

                              <th scope="col" className="relative py-3.5 px-4">
                                 <span className="sr-only">Actions</span>
                              </th>
                           </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:divide-gray-700 dark:bg-gray-900">
                           {blogs.length === 0 ? (
                              <tr>
                                 <td
                                    colSpan="6"
                                    className="px-4 py-4 text-center text-sm text-gray-500 dark:text-gray-400"
                                 >
                                    No blog posts found.
                                 </td>
                              </tr>
                           ) : (
                              blogs.map(
                                 ({
                                    _id,
                                    titles,
                                    slug,
                                    author,
                                    thumbnail,
                                    published,
                                    createdAt
                                 }) => {
                                    const { formattedDate, relativeTime } =
                                       formattedDateWithRelativeTime(createdAt);

                                    return (
                                       <tr key={_id}>
                                          <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                             <div>
                                                <h2 className="font-medium text-gray-800 dark:text-white ">
                                                   {titles}
                                                </h2>
                                                <Link
                                                   href={`/blogs/${slug}`} // Link to view the actual blog post
                                                   target="_blank"
                                                   rel="noopener noreferrer"
                                                   className="text-sm font-normal text-blue-600 dark:text-blue-400 hover:underline"
                                                >
                                                   View Post
                                                </Link>
                                             </div>
                                          </td>
                                          <td className="px-12 py-4 text-sm font-medium whitespace-nowrap">
                                             <div
                                                className={`inline px-1.5 py-1 text-sm font-normal gap-x-2 ${
                                                   published
                                                      ? "text-emerald-500 bg-emerald-100/60"
                                                      : "text-orange-500 bg-orange-100/60"
                                                } dark:bg-gray-800 outline-2 outline-offset-2 outline-solid`}
                                                style={{
                                                   borderRadius:
                                                      "25px 8px 8px 8px"
                                                }}
                                             >
                                                {published
                                                   ? "PUBLISHED"
                                                   : "DRAFT"}
                                             </div>
                                          </td>
                                          <td className="px-4 py-4 text-sm whitespace-nowrap">
                                             <div>
                                                <h4 className="text-gray-700 dark:text-gray-200">
                                                   {author?.name ||
                                                      "Unknown Author"}
                                                </h4>
                                                <p className="text-gray-500 dark:text-gray-400">
                                                   {author?.email || "N/A"}
                                                </p>
                                             </div>
                                          </td>
                                          <td className="px-4 py-4 text-sm whitespace-nowrap">
                                             <div className="flex items-center">
                                                <a
                                                   href={thumbnail || "#"}
                                                   target="_blank"
                                                   rel="noopener noreferrer"
                                                >
                                                   <Image
                                                      className="object-cover w-10 h-10 rounded-full shrink-0"
                                                      src={
                                                         thumbnail ||
                                                         "https://placehold.co/40x40/cccccc/ffffff?text=NoImg"
                                                      }
                                                      alt={`${titles} thumbnail`}
                                                      width={40}
                                                      height={40}
                                                   />
                                                </a>
                                             </div>
                                          </td>
                                          <td className="px-4 py-4 text-sm whitespace-nowrap">
                                             {formattedDate}
                                             <br />
                                             <span className="text-xs text-gray-500 dark:text-gray-400">
                                                {relativeTime}
                                             </span>
                                          </td>
                                          <td className="px-4 py-4 text-sm whitespace-nowrap">
                                             <div className="flex items-center gap-x-2">
                                                {/* Edit Button */}
                                                <Link
                                                   href={`/CMS/posts/${slug}`}
                                                >
                                                   <button className="px-1 py-1 text-gray-500 transition-colors duration-200 rounded-lg dark:text-gray-300 hover:text-blue-500 text-2xl cursor-pointer">
                                                      {/* FiEdit icon as inline SVG */}
                                                      <svg
                                                         xmlns="http://www.w3.org/2000/svg"
                                                         width="24"
                                                         height="24"
                                                         viewBox="0 0 24 24"
                                                         fill="none"
                                                         stroke="currentColor"
                                                         strokeWidth="2"
                                                         strokeLinecap="round"
                                                         strokeLinejoin="round"
                                                         className="feather feather-edit"
                                                      >
                                                         <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                         <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                                      </svg>
                                                   </button>
                                                </Link>
                                                {/* Delete Button - No onClick functionality */}
                                                <button className="px-1 py-1 text-gray-500 transition-colors duration-200 rounded-lg dark:text-gray-300 hover:text-red-500 text-2xl cursor-pointer">
                                                   {/* MdDeleteOutline icon as inline SVG */}
                                                   <svg
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="feather feather-trash-2"
                                                   >
                                                      <polyline points="3 6 5 6 21 6"></polyline>
                                                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                      <line
                                                         x1="10"
                                                         y1="11"
                                                         x2="10"
                                                         y2="17"
                                                      ></line>
                                                      <line
                                                         x1="14"
                                                         y1="11"
                                                         x2="14"
                                                         y2="17"
                                                      ></line>
                                                   </svg>
                                                </button>
                                             </div>
                                          </td>
                                       </tr>
                                    );
                                 }
                              )
                           )}
                        </tbody>
                     </table>
                  </div>
               </div>
            </div>
         </div>

         {/* Pagination Controls (Server-side) */}
         <div className="mt-6 sm:flex sm:items-center sm:justify-between ">
            <div className="text-sm text-gray-500 dark:text-gray-400">
               Page{" "}
               <span className="font-medium text-gray-700 dark:text-gray-100">
                  {currentPage} of {pages}
               </span>
            </div>

            <div className="flex items-center mt-4 gap-x-4 sm:mt-0">
               {/* Previous Page Button */}
               <Link
                  href={{
                     pathname: "/CMS/blogs",
                     query: {
                        page: Math.max(1, currentPage - 1),
                        search: searchQuery,
                        status: statusFilter // Preserve status filter
                     }
                  }}
                  className={`flex items-center justify-center w-1/2 px-5 py-2 text-sm text-gray-700 capitalize transition-colors duration-200 bg-white border rounded-md sm:w-auto gap-x-2 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800 ${
                     currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  aria-disabled={currentPage === 1}
                  tabIndex={currentPage === 1 ? -1 : undefined}
               >
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth="1.5"
                     stroke="currentColor"
                     className="w-5 h-5 rtl:-scale-x-100"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
                     />
                  </svg>
                  <span>previous</span>
               </Link>

               {/* Next Page Button */}
               <Link
                  href={{
                     pathname: "/CMS/blogs",
                     query: {
                        page: Math.min(pages, currentPage + 1), // Use 'pages' for total pages
                        search: searchQuery,
                        status: statusFilter // Preserve status filter
                     }
                  }}
                  className={`flex items-center justify-center w-1/2 px-5 py-2 text-sm text-gray-700 capitalize transition-colors duration-200 bg-white border rounded-md sm:w-auto gap-x-2 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800 ${
                     currentPage === pages
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                  }`}
                  aria-disabled={currentPage === pages}
                  tabIndex={currentPage === pages ? -1 : undefined}
               >
                  <span>Next</span>
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth="1.5"
                     stroke="currentColor"
                     className="w-5 h-5 rtl:-scale-x-100"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                     />
                  </svg>
               </Link>
            </div>
         </div>
      </section>
   );
};

export default BlogManagementTable;
// http://localhost:3000/CMS/blogs
