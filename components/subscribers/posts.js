"use client";

import Link from "next/link";

function timesAgo(dateString) {
   if (!dateString) return "Unknown date";

   const date = new Date(dateString);
   const now = new Date();
   const diffInSeconds = Math.floor((now - date) / 1000);

   if (diffInSeconds < 60) return "just now";

   const diffInMinutes = Math.floor(diffInSeconds / 60);
   if (diffInMinutes < 60)
      return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""} ago`;

   const diffInHours = Math.floor(diffInMinutes / 60);
   if (diffInHours < 24)
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;

   const diffInDays = Math.floor(diffInHours / 24);
   if (diffInDays === 1) return "yesterday";
   if (diffInDays > 1 && diffInDays <= 3) return "a few days ago";
   if (diffInDays < 30) return `${diffInDays} days ago`;

   // মাসের হিসাব (৩০ দিনে ১ মাস ধরে)
   const diffInMonths = Math.floor(diffInDays / 30);
   if (diffInMonths < 12)
      return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`;

   // বছরের হিসাব (৩৬৫ দিনে ১ বছর ধরে)
   const diffInYears = Math.floor(diffInDays / 365);
   return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`;
}

export default function Posts({ posts }) {
   // ফিল্টার সরিয়ে ফেলা হয়েছে, এখন সব পোস্ট দেখাবে
   const allPosts = posts || [];

   if (allPosts.length > 0) {
      return (
         <div className="animate-in fade-in duration-300 h-full flex flex-col">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
               Your Articles
            </h3>
            <div className="space-y-4">
               {allPosts.map((post) => (
                  <div
                     key={post._id}
                     className="bg-white/30 dark:bg-black/20 backdrop-blur-sm rounded-md border border-gray-400/50 dark:border-gray-600/50 p-4"
                  >
                     <Link
                        // কন্ডিশনাল রাউটিং: Published হলে ব্লগে যাবে, না হলে CMS এডিটরে যাবে
                        href={
                           post.published
                              ? `/blogs/${post.slug}`
                              : `/workspaces/posts/${post.slug}`
                        }
                        // কন্ডিশনাল কালার: Published হলে নীল, না হলে লাল
                        className={`text-lg font-semibold hover:underline transition-colors ${
                           post.published
                              ? "text-blue-600 dark:text-blue-400"
                              : "text-red-600 dark:text-red-400"
                        }`}
                     >
                        {post.titles}
                     </Link>

                     {/* Status Badge & Date (আমি আনকমেন্ট করে ব্যাজ যোগ করে দিয়েছি সুন্দর দেখানোর জন্য) */}
                     {/* <div className="flex items-center gap-3 mt-2">
                        <span
                           className={`text-xs px-2.5 py-0.5 rounded-md border font-medium uppercase tracking-wide${
                              post.published
                                 ? "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800/50"
                                 : "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50"
                           }`}
                        >
                           {post.published ? "Public" : "Unpublished"}
                        </span>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                           {post.createdAt
                              ? new Date(post.createdAt).toLocaleDateString(
                                   undefined,
                                   {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric"
                                   }
                                )
                              : "Unknown date"}
                        </p>
                     </div> */}
                     {/* Status Badge & Date */}
                     <div className="flex items-center gap-3 mt-2">
                        <span
                           className={`text-xs px-2.5 py-0.5 rounded-md border font-medium uppercase tracking-wide${
                              post.published
                                 ? "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800/50"
                                 : "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50"
                           }`}
                        >
                           {post.published ? "Live" : "In Editing"}
                        </span>

                        {/* আপডেট করা Relative Time */}
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                           {timesAgo(post.createdAt)}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      );
   }

   return (
      <div className="animate-in fade-in duration-300 h-full flex flex-col justify-center">
         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Your Articles
         </h3>
         <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-white/30 dark:bg-black/20 backdrop-blur-sm rounded-md border border-dashed border-gray-400/50 dark:border-gray-600/50">
            <span className="text-4xl mb-3">📝</span>
            <p className="text-gray-700 dark:text-gray-300 font-medium">
               {/* টেক্সট একটু পরিবর্তন করেছি কারণ এখন ড্রাফট থাকলেও এখানে দেখাবে */}
               You haven&apos;t created any posts yet.
            </p>
         </div>
      </div>
   );
}
