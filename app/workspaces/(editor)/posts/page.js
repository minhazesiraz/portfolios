"use client";

import { createPosts } from "@/app/actions/editor/posts-acts";
import InlineImageUploader from "@/components/editor/InlineImageUploader";
import React, { useRef } from "react";
import { useFormStatus } from "react-dom";

/* define the initial state for the form, including success, message, and errors */
const initialState = {
   success: false,
   message: "",
   errors: {}
};

function SubmitFunc() {
   const { pending } = useFormStatus();

   return (
      <button
         type="submit"
         aria-disabled={pending}
         className="w-full px-6 py-3 mt-4 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-xs hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
         {pending ? "SAVING..." : "CREATE ARTICLE"}
      </button>
   );
}

export default function CreateArticleComps() {
   const [state, formAction] = React.useActionState(createPosts, initialState);
   const contentRef = useRef(null);

   return (
      <div className="min-h-screen flex items-center justify-center md:pt-3 md:pb-3 pt-10 font-inter">
         {" "}
         <div className="w-full max-w-2xl p-6 sm:p-8">
            <h2 className="text-xl md:text-3xl font-bold text-gray-800 dark:text-white text-center md:text-start mb-6">
               Create and Publish a Article to Showcase Your Expertise
            </h2>

            <form action={formAction} className="space-y-6">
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
                     placeholder="Enter your article's headline (5-120 characters)."
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  />
                  {/* display server-side validation error for title */}
                  {state?.errors?.titles && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.titles}
                     </p>
                  )}
               </div>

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
                     minLength={50}
                     rows={6}
                     placeholder="Begin drafting your article here — at least 50 characters required."
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  ></textarea>
                  {/* display server-side validation error for description */}
                  {state?.errors?.descriptions && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.descriptions}
                     </p>
                  )}
               </div>

               {/* Markdown/MDX Content will be added later */}
               {/* <div className="flex items-center justify-between">
                  <label
                     htmlFor="content"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                  >
                     Blog Content (Markdown/MDX){" "}
                     <span className="text-red-500">*</span>
                  </label> */}
               {/* Inline uploader */}
               <InlineImageUploader textareaRef={contentRef} />
               {/* </div> */}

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
               {/* Markdown/MDX Content will be added above */}

               <div>
                  <label
                     htmlFor="tags"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Separate Categories with Commas
                     <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     id="tags"
                     name="tags"
                     placeholder="e.g., technology, programming, webdev"
                     //  placeholder="Separate Categories with Commas"
                     className="block w-full px-4 py-2 text-gray-700 border border-gray-200 rounded-xs dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  />
               </div>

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
                     required
                     accept="image/*"
                     className="block w-full px-2 py-2 mt-2 text-sm text-gray-600 border border-gray-200 rounded-xs file:bg-blue-500 file:text-gray-700 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-xs dark:file:bg-blue-400 dark:file:text-gray-200 dark:text-gray-300 placeholder-gray-400/70 dark:placeholder-gray-500 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40 dark:border-gray-600 dark:focus:border-blue-300"
                  />
                  {/* display server-side validation error for thumbnail */}
                  {state?.errors?.thumbnail && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.thumbnail}
                     </p>
                  )}
               </div>

               <div className="flex items-center">
                  <input
                     type="checkbox"
                     id="published"
                     name="published"
                     //  className="h-4 w-4 text-blue-600 border-gray-300 rounded-xs focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                     className="h-4 w-4 text-blue-600 border-gray-300 rounded-xs focus:ring-blue-500"
                  />
                  <label
                     htmlFor="published"
                     //  className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                     className="ml-2 text-sm font-medium text-blue-500 dark:text-blue-400"
                  >
                     PUBLISH IMMEDIATELY
                  </label>
               </div>

               <SubmitFunc />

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
