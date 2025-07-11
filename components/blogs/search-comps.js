// import { redirect } from "next/navigation";

export default function SearchComps({ search }) {
   return (
      <form className="mb-4 flex gap-2" action="/blogs" method="GET">
         <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Search blogs..."
            className="border px-4 py-2 rounded w-full"
         />
         <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
         >
            Search
         </button>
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
