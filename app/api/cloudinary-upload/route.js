// app/api/upload/route.js
// import cloudinary from "@/lib/cloudinary";

import cloudinary from "@/utils/cloudinary";

export async function POST(request) {
   try {
      const formData = await request.formData();
      const file = formData.get("file"); // input name="file"

      if (!file) {
         return Response.json({ error: "No file uploaded" }, { status: 400 });
      }

      // Convert file to buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Upload to cloudinary
      const result = await new Promise((resolve, reject) => {
         cloudinary.uploader
            .upload_stream({ folder: "blog-thumbnails" }, (err, res) => {
               if (err) reject(err);
               else resolve(res);
            })
            .end(buffer);
      });

      return Response.json({ url: result.secure_url });
   } catch (err) {
      console.error(err);
      return Response.json({ error: "Upload failed" }, { status: 500 });
   }
}
