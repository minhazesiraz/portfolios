// import Link from "next/link";

// export default function PagingComps({
//    currentPage,
//    totalPages,
//    limit,
//    search
// }) {
//    const createLink = (page) => {
//       const params = new URLSearchParams({
//          page: String(page),
//          limit: String(limit),
//          search: search || ""
//       });
//       return `/blogs?${params.toString()}`;
//    };

//    return (
//       <div className="flex gap-2 justify-center mt-4">
//          {Array.from({ length: totalPages }, (_, i) => (
//             <Link
//                key={i}
//                href={createLink(i + 1)}
//                className={`px-3 py-1 rounded border ${
//                   currentPage === i + 1
//                      ? "bg-blue-600 text-white"
//                      : "bg-white text-black"
//                }`}
//             >
//                {i + 1}
//             </Link>
//          ))}
//       </div>
//    );
// }

import Link from "next/link";

export default function PagingComps({
   currentPage,
   totalPages,
   limit,
   search
}) {
   const createLink = (page) => {
      const params = new URLSearchParams({
         page: String(page),
         limit: String(limit),
         search: search || ""
      });
      return `/blogs?${params.toString()}`;
   };

   const getPages = (currentPage, totalPages) => {
      const pages = [];

      if (totalPages <= 7) {
         for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
         if (currentPage <= 4) {
            pages.push(1, 2, 3, 4, 5, "...", totalPages);
         } else if (currentPage >= totalPages - 3) {
            pages.push(
               1,
               "...",
               totalPages - 4,
               totalPages - 3,
               totalPages - 2,
               totalPages - 1,
               totalPages
            );
         } else {
            pages.push(
               1,
               "...",
               currentPage - 1,
               currentPage,
               currentPage + 1,
               "...",
               totalPages
            );
         }
      }
      return pages;
   };

   const pages = getPages(currentPage, totalPages);

   return (
      <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
         {/* Prev Button */}
         <Link
            href={createLink(Math.max(currentPage - 1, 1))}
            className={`px-4 py-2 border rounded transition ease-in-out duration-300
          ${
             currentPage === 1
                ? "text-gray-400 bg-gray-100 cursor-not-allowed border-gray-300 dark:bg-gray-700 dark:text-gray-500 dark:border-gray-600"
                : "text-gray-700 bg-white hover:bg-blue-500 hover:text-white border-gray-300 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-blue-600"
          }
        `}
            aria-disabled={currentPage === 1}
         >
            Prev
         </Link>

         {/* Page Buttons */}
         {pages.map((page, idx) => {
            if (page === "...") {
               return (
                  <span
                     key={idx}
                     className="px-4 py-2 text-gray-400 dark:text-gray-500"
                  >
                     ...
                  </span>
               );
            }

            const isActive = currentPage === page;

            return (
               <Link
                  key={idx}
                  href={createLink(page)}
                  className={`px-4 py-2 border rounded transition ease-in-out duration-300
              ${
                 isActive
                    ? "bg-blue-600 text-white border-blue-600 dark:bg-blue-700 dark:border-blue-700" // Active page styling
                    : "bg-white text-gray-700 hover:bg-blue-500 hover:text-white border-gray-300 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-blue-600" // Inactive page styling
              }
            `}
               >
                  {page}
               </Link>
            );
         })}

         {/* Next Button */}
         <Link
            href={createLink(Math.min(currentPage + 1, totalPages))}
            className={`px-4 py-2 border rounded transition ease-in-out duration-300
          ${
             currentPage === totalPages
                ? "text-gray-400 bg-gray-100 cursor-not-allowed border-gray-300 dark:bg-gray-700 dark:text-gray-500 dark:border-gray-600"
                : "text-gray-700 bg-white hover:bg-blue-500 hover:text-white border-gray-300 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-blue-600"
          }
        `}
            aria-disabled={currentPage === totalPages}
         >
            Next
         </Link>
      </div>
   );
}
