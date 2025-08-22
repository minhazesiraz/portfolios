// components/editor/InlineImageUploader.jsx
"use client";

import { uploadInlineImage } from "@/app/actions/editor/upload-acts";
import { useState, useTransition } from "react";
// import { uploadInlineImage } from "@/app/actions/editor/upload-acts";

export default function InlineImageUploader({ textareaRef }) {
   const [isPending, startTransition] = useTransition();
   const [msg, setMsg] = useState("");
   const [error, setError] = useState("");

   const onPick = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const fd = new FormData();
      fd.append("file", file);

      startTransition(async () => {
         const res = await uploadInlineImage(fd);
         if (!res.ok) {
            setMsg(res.message || "Upload failed – please try again.");
            setError(res.message || "Upload failed – please try again.");
            return;
         }
         setMsg("Upload complete – embedded into posts.");
         setError("");

         // Insert Markdown at cursor
         const ta = textareaRef.current;
         const insert = `![alt text](${res.url})`;
         if (ta) {
            const start = ta.selectionStart ?? ta.value.length;
            const end = ta.selectionEnd ?? ta.value.length;
            const before = ta.value.slice(0, start);
            const after = ta.value.slice(end);
            ta.value = `${before}${insert}${after}`;
            // move caret after the inserted text
            const pos = start + insert.length;
            ta.setSelectionRange(pos, pos);
            ta.focus();
         }
         // reset input
         e.target.value = "";
      });
   };

   return (
      // <div className="flex items-center gap-3">
      //    <label className="px-3 py-1.5 text-sm rounded-xs bg-gray-100 hover:bg-gray-200 cursor-pointer">
      //       {isPending ? "Uploading..." : "Upload & Insert Image"}
      //       <input
      //          type="file"
      //          accept="image/*"
      //          className="hidden"
      //          onChange={onPick}
      //       />
      //    </label>
      //    {msg && <span className="text-xs text-gray-500">{msg}</span>}
      // </div>
      <div>
         <label
            htmlFor="image"
            className="block text-sm text-gray-500 dark:text-gray-300 mt-6"
         >
            {isPending
               ? "Processing..."
               : "Upload Illustrations (Non-mandatory)"}
         </label>

         <input
            type="file"
            // id="thumbnail"
            name="images"
            // required
            accept="image/*"
            onChange={onPick}
            className="block w-full px-2 py-2 mt-2 text-sm text-gray-600 border border-gray-200 rounded-xs file:bg-blue-500 file:text-gray-700 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-xs dark:file:bg-blue-400 dark:file:text-gray-200 dark:text-gray-300 placeholder-gray-400/70 dark:placeholder-gray-500 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40 dark:border-gray-600 dark:focus:border-blue-300"
         />
         {/* display server-side validation error for thumbnail */}
         {msg && (
            <p
               className={`mt-1 text-xs ${
                  error ? "text-red-500" : "text-blue-500"
               }`}
            >
               {msg}
            </p>
         )}
      </div>
   );
}
