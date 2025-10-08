"use client";

import { deletePostsBySlug } from "@/app/actions/blogs/blogs-acts";
import { useTransition } from "react";
// import { deleteBlogBySlug } from "@/app/actions/blogActions";

export default function DeletePostsComps({ slug }) {
   const [isPending, startTransition] = useTransition();

   const handleDelete = () => {
      if (!confirm("Are you sure you want to delete this blog?")) return;

      startTransition(async () => {
         const res = await deletePostsBySlug(slug);
         if (res.success) {
            alert("✅ Blog deleted");
         } else {
            alert("❌ " + res.message);
         }
      });
   };

   return (
      <button
         onClick={handleDelete}
         disabled={isPending}
         className="inline-flex h-8 items-center justify-center gap-2 whitespace-nowrap bg-red-500 px-4 text-xs font-medium tracking-wide text-white transition duration-300 hover:bg-red-600 focus:bg-red-700 disabled:opacity-50 rounded cursor-pointer"
      >
         {isPending ? "DELETING..." : "DELETE"}
      </button>
   );
}
