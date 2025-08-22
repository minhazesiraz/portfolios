// components/editor/InlineImageUploader.jsx
"use client";

import { uploadInlineImage } from "@/app/actions/editor/upload-acts";
import { useState, useTransition } from "react";
// import { uploadInlineImage } from "@/app/actions/editor/upload-acts";

export default function InlineImageUploader({ textareaRef }) {
   const [isPending, startTransition] = useTransition();
   const [msg, setMsg] = useState("");

   const onPick = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const fd = new FormData();
      fd.append("file", file);

      startTransition(async () => {
         const res = await uploadInlineImage(fd);
         if (!res.ok) {
            setMsg(res.message || "Upload failed");
            return;
         }
         setMsg("Uploaded");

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
      <div className="flex items-center gap-3">
         <label className="px-3 py-1.5 text-sm rounded-xs bg-gray-100 hover:bg-gray-200 cursor-pointer">
            {isPending ? "Uploading..." : "Upload & Insert Image"}
            <input
               type="file"
               accept="image/*"
               className="hidden"
               onChange={onPick}
            />
         </label>
         {msg && <span className="text-xs text-gray-500">{msg}</span>}
      </div>
   );
}
