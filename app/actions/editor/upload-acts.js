// app/actions/editor/upload-acts.js
"use server";

export async function uploadInlineImage(formData) {
   const file = formData.get("file");
   if (!file || !file.name) {
      return { ok: false, message: "No file received" };
   }

   // Send to Cloudinary using unsigned preset
   const cloud = process.env.CLOUDINARY_CLOUD_NAME;
   const preset = process.env.CLOUDINARY_UPLOAD_PRESET;
   //  const cloud = process.env.CLOUDINARY_API_KEY;
   //  const preset = process.env.CLOUDINARY_API_SECRET;

   const body = new FormData();
   body.append("file", file);
   body.append("upload_preset", preset);

   const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
      {
         method: "POST",
         body
      }
   );

   const data = await res.json();
   if (!res.ok) {
      return { ok: false, message: data?.error?.message || "Upload failed" };
   }

   return { ok: true, url: data.secure_url, public_id: data.public_id };
}
