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

   return (
      <div className="flex gap-2 justify-center mt-4">
         {Array.from({ length: totalPages }, (_, i) => (
            <Link
               key={i}
               href={createLink(i + 1)}
               className={`px-3 py-1 rounded border ${
                  currentPage === i + 1
                     ? "bg-blue-600 text-white"
                     : "bg-white text-black"
               }`}
            >
               {i + 1}
            </Link>
         ))}
      </div>
   );
}
