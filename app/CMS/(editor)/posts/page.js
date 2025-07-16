// app/components/PostBlogForm.jsx
"use client"; // This directive marks this as a Client Component

import { createPosts } from "@/app/actions/editor/posts-acts"; // Adjust this path to your server action .js file
import React from "react"; // Import React to access useActionState
import { useFormStatus } from "react-dom"; // useFormStatus remains the same

// Define the initial state for the form, including success, message, and errors
const initialState = {
   success: false,
   message: "",
   errors: {} // Object to hold validation errors for each field
};

/**
 * A client component for the submit button to show pending state.
 * Uses useFormStatus hook to access the pending status of the form.
 */
function SubmitButton() {
   const { pending } = useFormStatus(); // Hook to get the submission status

   return (
      <button
         type="submit"
         aria-disabled={pending} // Disable button while form is submitting
         className="w-full px-6 py-3 mt-4 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
         {pending ? "Posting..." : "Create Blog Post"}{" "}
         {/* Change text based on pending state */}
      </button>
   );
}

/**
 * Main component for the blog post creation form.
 * It's a client component that uses a server action for submission.
 */
export default function PostBlogForm() {
   // useActionState hook manages the state returned by the server action
   // `formAction` is the function to be passed to the form's `action` prop
   const [state, formAction] = React.useActionState(createPosts, initialState); // Changed from useFormState to React.useActionState

   return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-inter">
         {" "}
         {/* Added font-inter */}
         <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-8">
               Create New Blog Post
            </h2>

            {/* The form uses the `formAction` returned by useActionState */}
            <form action={formAction} className="space-y-6">
               {/* Title Input */}
               <div>
                  <label
                     htmlFor="titles"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Title <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="text"
                     id="titles"
                     name="titles" // `name` attribute is crucial for FormData
                     required // HTML5 client-side validation
                     minLength={5}
                     maxLength={120}
                     placeholder="Your blog post title (5-120 characters)"
                     className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  />
                  {/* Display server-side validation error for title */}
                  {state?.errors?.titles && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.titles}
                     </p>
                  )}
               </div>

               {/* Description Textarea */}
               <div>
                  <label
                     htmlFor="descriptions"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                     id="descriptions"
                     name="descriptions" // `name` attribute is crucial for FormData
                     required
                     minLength={100}
                     rows={8} // Number of visible text lines
                     placeholder="Write your blog post content here (at least 100 characters)"
                     className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  ></textarea>
                  {/* Display server-side validation error for description */}
                  {state?.errors?.descriptions && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.descriptions}
                     </p>
                  )}
               </div>

               {/* Tags Input */}
               <div>
                  <label
                     htmlFor="tags"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Tags (comma-separated)
                  </label>
                  <input
                     type="text"
                     id="tags"
                     name="tags" // `name` attribute is crucial for FormData
                     placeholder="e.g., technology, programming, webdev"
                     className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  />
               </div>

               {/* Thumbnail Input - Ensure this is type="file" and has name="thumbnail" */}
               <div>
                  <label
                     htmlFor="thumbnail"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
                  >
                     Thumbnail Image <span className="text-red-500">*</span>
                  </label>
                  <input
                     type="file" // <--- IMPORTANT: This MUST be type="file"
                     id="thumbnail"
                     name="thumbnail" // <--- IMPORTANT: This MUST be name="thumbnail"
                     required
                     accept="image/*" // Suggests image files to the user
                     className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring"
                  />
                  {/* Display server-side validation error for thumbnail */}
                  {state?.errors?.thumbnail && (
                     <p className="mt-1 text-sm text-red-500">
                        {state.errors.thumbnail}
                     </p>
                  )}
               </div>

               {/* Published Checkbox */}
               <div>
                  <input
                     type="checkbox"
                     id="published"
                     name="published" // `name` attribute is crucial for FormData
                     className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800"
                  />
                  <label
                     htmlFor="published"
                     className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-200"
                  >
                     Publish immediately
                  </label>
               </div>

               {/* Submit Button Component */}
               <SubmitButton />

               {/* Display general success/error messages from the server action */}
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
               {state?.errors?.slug && ( // Display specific slug error if it exists
                  <p className="mt-1 text-sm text-red-500 text-center">
                     {state.errors.slug}
                  </p>
               )}
            </form>
         </div>
      </div>
   );
}
