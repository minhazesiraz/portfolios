import { getBlogs } from "@/app/queries/blogs-qrs";
import CardOfBlogs from "@/components/blogs/card-of-blogs-comps";
import PagingComps from "@/components/blogs/paging-comps";
// import SearchComps from "@/components/blogs/search-comps";

export const metadata = {
   title: "Blogs | Minhaz E Siraz",
   description:
      "Explore my blogs on data analytics, Power BI, Python, and more. Dive into insights and tutorials that transform data into actionable knowledge."
};

export default async function Blogs({ searchParams }) {
   const { page = "1", limit = "6", search = "" } = await searchParams; // searchParams is already an object, no need for await

   const parsedPage = parseInt(page);
   const parsedLimit = parseInt(limit);

   const { blogs, total } = await getBlogs({
      page: parsedPage,
      limit: parsedLimit,
      search
   });

   //  const res = await fetch(
   //     `${process.env.NEXT_PUBLIC_URL}/api/blogs?page=${page}&limit=${limit}&search=${search}`,
   //     {
   //        cache: "no-store",
   //        credentials: "include" // ensures cookie flows to browser
   //     }
   //  );

   //  const { blogs, total } = await res.json();
   // const totalPages = Math.ceil(total / limit);

   //  console.log("BlogsPage: total from getBlogs =", total);
   //  console.log("BlogsPage: limit =", parsedLimit);
   const calculatedTotalPages = Math.ceil(total / parsedLimit);
   //  console.log("BlogsPage: calculatedTotalPages =", calculatedTotalPages);

   return (
      <div className="space-y-6 py-16 lg:py-20 px-6">
         {/* <SearchComps search={search} /> */}
         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blogs) => (
               <CardOfBlogs key={blogs._id} blogs={blogs} />
            ))}
         </div>
         <PagingComps
            currentPage={parsedPage} // Make sure to use parsedPage here
            totalPages={calculatedTotalPages}
            limit={parsedLimit} // Make sure to use parsedLimit here
            search={search}
         />
      </div>
   );
}
