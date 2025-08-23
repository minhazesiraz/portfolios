"use client";

import { updatePosts } from "@/app/actions/editor/posts-acts";
import InlineImageUploader from "@/components/editor/InlineImageUploader";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

const initialState = {
   success: false,
   message: "",
   errors: {},
   slug: ""
};

export default function ReviseArticleComps({ article }) {
   const router = useRouter();
   const [state, setState] = useState(initialState);
   const [isPending, startTransition] = useTransition();
   const contentRef = useRef(null);

   if (!article || !article._id) {
      return (
         <div className="min-h-screen flex items-center justify-center">
            <p className="text-red-500">
               Error: Article data is missing or invalid.
            </p>
         </div>
      );
   }

   async function handleSubmit(formData) {
      const res = await updatePosts(article._id, initialState, formData);
      console.log("Redirecting to slug:", res.slug);

      startTransition(() => {
         setState(res);

         // Redirect if successful
         if (res.success && res.slug) {
            router.push(`/blogs/${res.slug}`);
         }
      });
   }

   return (
      <div className="min-h-screen flex items-center justify-center font-inter md:pt-3 md:pb-3 pt-10">
         <div className="w-full max-w-2xl rounded-xs p-6 sm:p-6">
            <h2 className="text-xl md:text-3xl font-bold text-gray-800 dark:text-white mb-8">
               Revise the Article to Ensure Accuracy and Readability
            </h2>

            <form action={handleSubmit} className="space-y-6">
               <input
                  type="hidden"
                  name="currentThumbnailUrl"
                  value={article.thumbnail || ""}
               />

               {/* Title Input */}
               <div>
                  <label
                     htmlFor="titles"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Headings <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     id="titles"
                     name="titles"
                     required
                     minLength={5}
                     maxLength={120}
                     defaultValue={article.titles}
                     placeholder="Your blog post title (5-120 characters)"
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:outline-none"
                  />
                  {state?.errors?.titles && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.titles}
                     </p>
                  )}
               </div>

               {/* Description */}
               <div>
                  <label
                     htmlFor="descriptions"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Desc <span className="text-red-500">*</span>
                  </label>
                  <textarea
                     id="descriptions"
                     name="descriptions"
                     required
                     minLength={100}
                     rows={8}
                     defaultValue={article.descriptions}
                     placeholder="Write your blog post content here (at least 100 characters)"
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:outline-none"
                  ></textarea>
                  {state?.errors?.descriptions && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.descriptions}
                     </p>
                  )}
               </div>

               <InlineImageUploader textareaRef={contentRef} />

               <div>
                  <label
                     htmlFor="content"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Contents <span className="text-red-500">*</span>
                  </label>
                  <textarea
                     id="content"
                     name="content"
                     required
                     rows={18}
                     defaultValue={article.content}
                     ref={contentRef}
                     placeholder={`Start writing your posts. For example:

# Heading

Insert your starting paragraph here, with **bold** or *italic* for emphasis.

## Subheading

Elaborate on your points here. Use bullets for clarity:
- Point one
- Point two
- Point three

![alt text](https://images.minhazesiraz.com)`}
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:outline-none"
                  ></textarea>
                  {state?.errors?.content && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.content}
                     </p>
                  )}
               </div>

               {/* Tags */}
               <div>
                  <label
                     htmlFor="tags"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Separate Categories with Commas{" "}
                     <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     id="tags"
                     name="tags"
                     defaultValue={article.tags?.join(", ") || ""}
                     placeholder="e.g., technology, programming"
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:outline-none"
                  />
               </div>

               {/* Thumbnail */}
               <div>
                  <label
                     htmlFor="thumbnail"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Thumbnail Preview
                  </label>
                  {article.thumbnail && (
                     <div className="mb-2">
                        {/* <p className="text-sm text-gray-500 dark:text-gray-400">
                           Active Thumbnail:
                        </p> */}
                        <Image
                           src={article.thumbnail}
                           width={128}
                           height={128}
                           alt="Thumbnail Preview"
                           className="w-full h-24 rounded-xs object-cover"
                        />
                     </div>
                  )}
                  {/* <input
                     type="file"
                     id="thumbnail"
                     name="thumbnail"
                     accept="image/*"
                     className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:outline-none"
                  /> */}
                  <div>
                     <label
                        htmlFor="image"
                        className="block text-sm text-gray-500 dark:text-gray-300 mt-6"
                     >
                        Upload Thumbnail <span className="text-red-500">*</span>
                     </label>

                     <input
                        type="file"
                        id="thumbnail"
                        name="thumbnail"
                        accept="image/*"
                        className="block w-full px-2 py-2 mt-2 text-sm text-gray-600 border border-gray-200 rounded-xs file:bg-blue-500 file:text-gray-700 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-xs dark:file:bg-blue-400 dark:file:text-gray-200 dark:text-gray-300 placeholder-gray-400/70 dark:placeholder-gray-500 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40 dark:border-gray-600 dark:focus:border-blue-300"
                     />
                  </div>
                  {state?.errors?.thumbnail && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.thumbnail}
                     </p>
                  )}
               </div>

               {/* Published */}
               <div className="flex items-center">
                  <input
                     type="checkbox"
                     id="published"
                     name="published"
                     defaultChecked={article.published}
                     //  defaultChecked={Boolean(article.published)}
                     className="h-4 w-4 text-blue-600 border-gray-300 rounded-xs focus:ring-blue-500"
                  />
                  <label
                     htmlFor="published"
                     className="ml-2 text-sm font-medium text-blue-500 dark:text-blue-400"
                  >
                     PUBLISH IMMEDIATELY
                  </label>
               </div>

               {/* Submit Button */}
               <button
                  type="submit"
                  disabled={isPending}
                  className="w-full px-6 py-3 mt-4 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-xs hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
               >
                  {isPending ? "UPDATING..." : "UPDATE ARTICLE"}
               </button>

               {/* Server Messages */}
               {state?.message && (
                  <p
                     className={`mt-4 text-center text-sm font-medium ${
                        state.success
                           ? "text-green-600 dark:text-green-400"
                           : "text-red-600 dark:text-red-400"
                     }`}
                  >
                     {state.message}
                  </p>
               )}
               {state?.errors?.slug && (
                  <p className="mt-1 text-sm text-red-500 text-center">
                     {state.errors.slug}
                  </p>
               )}
            </form>
         </div>
      </div>
   );
}
