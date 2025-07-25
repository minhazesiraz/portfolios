// import { redirect } from "next/navigation";

export default function SearchComps({ search }) {
   return (
      // <form className="mb-4 flex gap-2" action="/blogs" method="GET">
      //    <input
      //       type="text"
      //       name="search"
      //       defaultValue={search}
      //       placeholder="Search blogs..."
      //       className="border px-4 py-2 rounded w-full"
      //    />
      //    <button
      //       type="submit"
      //       className="px-4 py-2 bg-blue-600 text-white rounded"
      //    >
      //       Search
      //    </button>
      // </form>

      // <form className="flex gap-2" action="/blogs" method="GET">
      //    <div className="relative flex-grow">
      //       {" "}
      //       <input
      //          id="search-blogs"
      //          type="search"
      //          name="search"
      //          defaultValue={search}
      //          placeholder="Search here..."
      //          aria-label="Search here..."
      //          className="peer relative h-[1.75rem] w-full rounded border border-slate-200 px-4 pr-12 text-sm text-slate-500 outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:autofill:bg-gray-900 dark:invalid:border-pink-500 dark:invalid:text-pink-500 dark:focus:border-blue-400 dark:focus-visible:outline-none dark:disabled:bg-gray-800 dark:disabled:text-gray-500"
      //       />
      //       <button type="submit">
      //          <svg
      //             xmlns="http://www.w3.org/2000/svg"
      //             className="absolute right-4 top-2.5 h-5 w-5 cursor-pointer stroke-slate-400 peer-disabled:cursor-not-allowed dark:stroke-gray-500"
      //             fill="none"
      //             viewBox="0 0 24 24"
      //             stroke="currentColor"
      //             strokeWidth="1.5"
      //             aria-hidden="true"
      //             aria-label="Search icon"
      //             role="graphics-symbol"
      //          >
      //             <path
      //                strokeLinecap="round"
      //                strokeLinejoin="round"
      //                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      //             />
      //          </svg>
      //       </button>
      //    </div>
      // </form>

      <form className="flex gap-2" action="/blogs" method="GET">
         <div className="relative flex-grow">
            <input
               id="search-blogs"
               type="search"
               name="search"
               defaultValue={search}
               placeholder="Search articles..."
               aria-label="Search articles..."
               //  className="peer relative h-[1.75rem] w-full rounded border border-slate-200 px-4 pr-12 text-sm text-slate-500 outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:autofill:bg-gray-900 dark:invalid:border-pink-500 dark:invalid:text-pink-500 dark:focus:border-blue-400 dark:focus-visible:outline-none dark:disabled:bg-gray-800 dark:disabled:text-gray-500"
               className="peer relative h-[1.75rem] w-full rounded-xs border border-gray-400 bg-white px-1.5 pr-12 text-sm text-gray-200 placeholder-gray-500 outline-none transition-all focus:border-gray-400 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:placeholder-gray-500 dark:focus:border-gray-700"
            />
            <button
               type="submit"
               //  className="absolute items-center justify-center right-0 h-full w-[1.75rem] rounded-r-xs cursor-pointer bg-blue-500 dark:bg-blue-400"
               className="absolute right-0 top-0 h-full w-[1.75rem] flex items-center justify-center rounded-r-xs cursor-pointer bg-gray-400 dark:bg-gray-700 hover:bg-gray-500 dark:hover:bg-gray-700 transition-colors duration-300"
               aria-label="Search"
            >
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  // className="h-4 w-4 stroke-slate-400 peer-disabled:cursor-not-allowed dark:stroke-gray-500"
                  className="h-4 w-4 stroke-white peer-disabled:cursor-not-allowed dark:stroke-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  role="graphics-symbol"
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
               </svg>
               {/* <span className="px-1.5 m-0.5 bg-red-400 rounded-xs">
                  SEARCH
               </span> */}
            </button>
         </div>
      </form>
   );
}

// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { useEffect, useState } from "react";

// export default function SearchComps({ search }) {
//    const router = useRouter();
//    const searchParams = useSearchParams();

//    const [searchText, setSearchText] = useState(search || "");

//    const lastPage = searchParams.get("page") || "1";
//    const limit = searchParams.get("limit") || "5";

//    // 👉 যখন ইনপুট ফাঁকা হয় তখন সাথে সাথেই redirect করো
//    useEffect(() => {
//       if (searchText === "") {
//          const params = new URLSearchParams();
//          params.set("page", lastPage);
//          params.set("limit", limit);
//          router.push(`/blog?${params.toString()}`);
//       }
//    }, [searchText]);

//    const handleSubmit = (e) => {
//       e.preventDefault();

//       const params = new URLSearchParams();

//       if (searchText.trim()) {
//          params.set("search", searchText.trim());
//          params.set("page", "1"); // নতুন সার্চ হলে প্রথম পেজ
//       } else {
//          params.set("page", lastPage); // ইনপুট ফাঁকা হলে শেষ পেজে ফেরত
//       }

//       params.set("limit", limit);

//       router.push(`/blog?${params.toString()}`);
//    };

//    return (
//       <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
//          <input
//             type="text"
//             name="search"
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//             placeholder="Search blogs..."
//             className="border px-4 py-2 rounded w-full"
//          />
//          <button
//             type="submit"
//             className="px-4 py-2 bg-blue-600 text-white rounded"
//          >
//             Search
//          </button>
//       </form>
//    );
// }
