// app/components/BlogManagementTable.jsx
// This is a Server Component, as it does NOT have "use client"

import Link from "next/link"; // For navigation to edit page and pagination
// Assuming this path is correct and it exports `formattedDateWithRelativeTime`
import { getCMSBlogs } from "@/app/queries/blogs-qrs"; // Changed import to getCMSBlogs (assuming blogs-qrs is now blog-queries)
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
      <section className="container px-4 mx-auto py-4">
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

         {/* Blog Posts Table */}
         <table
            className="w-full text-left border border-separate rounded border-slate-200 mt-6"
            cellSpacing="0"
         >
            <tbody>
               <tr>
                  <th
                     scope="col"
                     className="hidden h-12 px-6 text-sm font-medium border-l sm:table-cell first:border-l-0 stroke-slate-700 text-slate-700 bg-slate-100"
                  >
                     Title&apos;s
                  </th>
                  <th
                     scope="col"
                     className="hidden h-12 px-6 text-sm font-medium border-l sm:table-cell first:border-l-0 stroke-slate-700 text-slate-700 bg-slate-100"
                  >
                     Status
                  </th>
                  <th
                     scope="col"
                     className="hidden h-12 px-6 text-sm font-medium border-l sm:table-cell first:border-l-0 stroke-slate-700 text-slate-700 bg-slate-100"
                  >
                     Author
                  </th>
                  <th
                     scope="col"
                     className="hidden h-12 px-6 text-sm font-medium border-l sm:table-cell first:border-l-0 stroke-slate-700 text-slate-700 bg-slate-100"
                  >
                     Thumbnail
                  </th>
                  <th
                     scope="col"
                     className="hidden h-12 px-6 text-sm font-medium border-l sm:table-cell first:border-l-0 stroke-slate-700 text-slate-700 bg-slate-100"
                  >
                     Created At
                  </th>
                  <th
                     scope="col"
                     className="hidden h-12 px-6 text-sm font-medium border-l sm:table-cell first:border-l-0 stroke-slate-700 text-slate-700 bg-slate-100"
                  ></th>
               </tr>
               {/* {blogs.map(({_id, titles, slug, author, thumbnail, published, createdAt}))} */}

               {blogs.length === 0 ? (
                  <tr>
                     <td
                        colSpan="6"
                        className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                     >
                        Oops! Looks like it’s empty.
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
                     }) => (
                        <tr
                           key={_id}
                           className="block border-b sm:table-row last:border-b-0 border-slate-200 sm:border-none"
                        >
                           <td
                              data-th="Title"
                              className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500"
                           >
                              <Link
                                 href={`/CMS/blogs/${slug}`}
                                 className="text-blue-600 hover:underline dark:text-blue-400"
                              >
                                 {titles}
                              </Link>
                           </td>
                           <td
                              data-th="Status"
                              className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500"
                           >
                              <span
                                 className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${
                                    published
                                       ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                       : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                                 }`}
                              >
                                 {published ? "Published" : "Draft"}
                              </span>
                           </td>
                           <td
                              data-th="Author"
                              className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500"
                           >
                              <Link
                                 href={`/CMS/authors/${author._id}`}
                                 className="text-blue-600 hover:underline dark:text-blue-400"
                              >
                                 {author.name}
                              </Link>
                           </td>
                           <td
                              data-th="Thumbnail"
                              className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500"
                           >
                              <Image
                                 width={48}
                                 height={48}
                                 src={thumbnail}
                                 alt={titles}
                                 className="w-12 h-12 object-cover rounded"
                              />
                           </td>
                           <td
                              data-th="Created At"
                              className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500"
                           >
                              <time
                                 dateTime={createdAt}
                                 className="text-gray-500 dark:text-gray-400"
                              >
                                 {new Date(createdAt).toLocaleDateString(
                                    "en-US",
                                    {
                                       year: "numeric",
                                       month: "short",
                                       day: "numeric"
                                    }
                                 )}
                              </time>
                           </td>
                           <td
                              data-th="Actions"
                              className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500"
                           >
                              <Link
                                 href={`/CMS/blogs/${slug}/edit`}
                                 className="text-blue-600 hover:underline dark:text-blue-400"
                              >
                                 Edit
                              </Link>
                           </td>
                        </tr>
                     )
                  )
               )}
               {/* <tr className="block border-b sm:table-row last:border-b-0 border-slate-200 sm:border-none">
                  <td
                     data-th="Name"
                     className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500 "
                  >
                     Ayub Salas
                  </td>
                  <td
                     data-th="Title"
                     className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500 "
                  >
                     Designer
                  </td>
                  <td
                     data-th="Company"
                     className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500 "
                  >
                     Carroll Group
                  </td>
                  <td
                     data-th="Role"
                     className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500 "
                  >
                     Member
                  </td>
                  <td
                     data-th="Username"
                     className="before:w-24 before:inline-block before:font-medium before:text-slate-700 before:content-[attr(data-th)':'] sm:before:content-none flex items-center sm:table-cell h-12 px-6 text-sm transition duration-300 sm:border-t sm:border-l first:border-l-0 border-slate-200 stroke-slate-500 text-slate-500 "
                  >
                     salas_a
                  </td>
               </tr> */}
            </tbody>
         </table>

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
