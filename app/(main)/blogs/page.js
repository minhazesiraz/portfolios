import { getBlogs } from "@/app/queries/blogs-qrs";
import CardOfBlogs from "@/components/blogs/card-of-blogs-comps";
import PagingComps from "@/components/blogs/paging-comps";
import SearchComps from "@/components/blogs/search-comps";

export default async function BlogsPage({ searchParams }) {
   const { page = "1", limit = "6", search = "" } = await searchParams; // searchParams is already an object, no need for await

   const parsedPage = parseInt(page);
   const parsedLimit = parseInt(limit);

   const { blogs, total } = await getBlogs({
      page: parsedPage,
      limit: parsedLimit,
      search
   });

   //  console.log("BlogsPage: total from getBlogs =", total);
   //  console.log("BlogsPage: limit =", parsedLimit);
   const calculatedTotalPages = Math.ceil(total / parsedLimit);
   //  console.log("BlogsPage: calculatedTotalPages =", calculatedTotalPages);

   return (
      <div className="space-y-6 py-16 lg:py-20 px-6">
         <span className="md:hidden">
            <SearchComps search={search} />
         </span>
         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
               <CardOfBlogs key={blog._id} blog={blog} />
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

// export default async function BlogsPage({ searchParams }) {
//    const { page = "1", limit = "1", search = "" } = await searchParams;

//    const parsedPage = parseInt(page);
//    const parsedLimit = parseInt(limit);

//    const { blogs, total } = await getBlogs({
//       page: parsedPage,
//       limit: parsedLimit,
//       search
//    });

//    //  const page = parseInt(searchParams?.page || "1");
//    //  const limit = parseInt(searchParams?.limit || "5");
//    //  const search = searchParams?.search || "";

//    //  const { blogs, total } = await getBlogs({ page, limit, search });

//    return (
//       <div className="space-y-6 py-12 px-6">
//          <SearchComps search={search} />
//          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
//             {blogs.map((blog) => (
//                <CardOfBlogs key={blog._id} blog={blog} />
//             ))}
//          </div>
//          <PagingComps
//             currentPage={page}
//             totalPages={Math.ceil(total / parsedLimit)}
//             limit={parsedLimit}
//             search={search}
//          />
//       </div>
//    );
// }

// import { getBlogs } from "@/queries/blogs-qrs";
// import CardOfBlogs from "@/components/card-of-blogs";
// import PagingComps from "@/components/paging-comps";
// import SearchComps from "@/components/search-comps";

// import { getBlogs } from "@/app/queries/blog-qrs";
// import CardOfBlogs from "@/components/blogs/card-of-blogs-comps";
// import PagingComps from "@/components/blogs/paging-comps";
// import SearchComps from "@/components/blogs/search-comps";

// export default async function BlogsPage({ searchParams }) {
//    const page = parseInt(searchParams?.page || 1);
//    const limit = parseInt(searchParams?.limit || 5);
//    const search = searchParams?.search || "";

//    const { blogs, total } = await getBlogs({ page, limit, search });
//    console.log(blogs);

//    return (
//       <div className="space-y-6 py-12 lg:py-20 px-6">
//          <SearchComps search={search} />
//          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
//             {blogs.map((blog) => (
//                <CardOfBlogs key={blog._id} blog={blog} />
//             ))}
//          </div>
//          <PagingComps
//             currentPage={page}
//             totalPages={Math.ceil(total / limit)}
//             limit={limit}
//             search={search}
//          />
//       </div>
//    );
// }

// app/blog/page.js
// import { getBlogs } from "@/queries/blogs-qrs";
// import CardOfBlogs from "@/components/card-of-blogs";
// import PagingComps from "@/components/paging-comps";
// import SearchComps from "@/components/search-comps";

// export default async function BlogPage({ searchParams }) {
//    const page = parseInt(searchParams?.page || 1);
//    const limit = parseInt(searchParams?.limit || 5);
//    const search = searchParams?.search || "";

//    const { blogs, total } = await getBlogs({ page, limit, search });

//    return (
//       <div className="space-y-6">
//          <SearchComps search={search} />

//          {blogs.length > 0 ? (
//             <>
//                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
//                   {blogs.map((blog) => (
//                      <CardOfBlogs key={blog._id} blog={blog} />
//                   ))}
//                </div>

//                <PagingComps
//                   currentPage={page}
//                   totalPages={Math.ceil(total / limit)}
//                   limit={limit}
//                   search={search}
//                />
//             </>
//          ) : (
//             <div className="text-center text-gray-600 text-lg py-10">
//                {search
//                   ? `“${search}” নামে কোনো ব্লগ পাওয়া যায়নি।`
//                   : "কোনো ব্লগ পাওয়া যায়নি।"}
//             </div>
//          )}
//       </div>
//    );
// }
