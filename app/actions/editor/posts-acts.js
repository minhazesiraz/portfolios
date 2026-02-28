"use server";

import { auth } from "@/auth";
import dbConnect from "@/config/db";
import Blog from "@/models/Blog";
import { createSlug } from "@/utils/create-slug-utils";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";

async function uploadImageToImgBB(imageFile) {
   const imgbbApiKey = process.env.IMGBB_API_KEY;
   if (!imgbbApiKey) {
      console.error("IMGBB_API_KEY is not set in environment variables.");
      return null;
   }

   const uploadFormData = new FormData();
   uploadFormData.append("image", imageFile);

   try {
      const res = await fetch(
         `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
         {
            method: "POST",
            body: uploadFormData
         }
      );

      if (!res.ok) {
         const errorData = await res.json();
         console.error("ImgBB upload failed:", res.status, errorData);
         return null;
      }

      const data = await res.json();
      if (data.success && data.data && data.data.url) {
         return data.data.url;
      } else {
         console.error("ImgBB upload successful but no URL returned:", data);
         return null;
      }
   } catch (error) {
      console.error("Error uploading image to ImgBB:", error);
      return null;
   }
}

// export async function createPosts(prevState, formData) {
//    const session = await auth();

//    if (!session?.user || !session.user.uid) {
//       return {
//          success: false,
//          message: "You must be logged in to post a blog."
//       };
//    }

//    if (!(formData instanceof FormData)) {
//       console.error(
//          "createPosts received an argument that is not FormData:",
//          formData
//       );
//       return {
//          success: false,
//          message: "Invalid form submission. Please try again."
//       };
//    }

//    await dbConnect();

//    const titles = formData.get("titles");
//    const descriptions = formData.get("descriptions");
//    const tagsString = formData.get("tags"); // Comma-separated string
//    const thumbnail = formData.get("thumbnail");
//    const published = formData.get("published") === "on";

//    const errors = {};

//    if (
//       !titles ||
//       typeof titles !== "string" ||
//       titles.length < 5 ||
//       titles.length > 120
//    ) {
//       errors.titles = "Title must be between 5 and 120 characters.";
//    }

//    if (
//       !descriptions ||
//       typeof descriptions !== "string" ||
//       descriptions.length < 100
//    ) {
//       errors.descriptions = "Description must be at least 100 characters.";
//    }

//    if (!thumbnail || !(thumbnail instanceof File) || thumbnail.size === 0) {
//       errors.thumbnail = "Thumbnail image file is missing.";
//    } else if (!thumbnail.type.startsWith("image/")) {
//       errors.thumbnail = "Uploaded file is not an image.";
//    }

//    if (Object.keys(errors).length > 0) {
//       return {
//          success: false,
//          message: "Validation failed. Please check your inputs.",
//          errors
//       };
//    }

//    const thumbnailUrl = await uploadImageToImgBB(thumbnail);
//    if (!thumbnailUrl) {
//       return {
//          success: false,
//          message: "Failed to upload thumbnail image. Please try again."
//       };
//    }

//    const tags = tagsString
//       .split(",")
//       .map((tag) => tag.trim())
//       .filter(Boolean);

//    const author = new mongoose.Types.ObjectId(session.user.uid); // Converts to ObjectId

//    if (!author) {
//       return {
//          success: false,
//          message: "Authentication required to post a blog."
//       };
//    }

//    /*
//     const slug = titles
//        .toLowerCase()
//        .replace(/\s+/g, "-")
//        .replace(/[^\w-]+/g, "");
//        */

//    const slug = createSlug(titles);

//    try {
//       const newPosts = new Blog({
//          titles,
//          descriptions,
//          author: author,
//          tags,
//          published,
//          thumbnail: thumbnailUrl, // the URL from ImgBB
//          slug
//       });

//       await newPosts.save();

//       console.log("Blog post created successfully:", newPosts);

//       revalidatePath("/blogs");

//       return { success: true, message: "Posts created successfully!" };
//    } catch (error) {
//       console.error("Error creating blog post:", error);
//       // mongoose errors (e.g., duplicate slug!)
//       if (error.code === 11000 && error.keyPattern && error.keyPattern.slug) {
//          return {
//             success: false,
//             message:
//                "A posts with this title's already exists. Please choose a different title's.",
//             errors: { slug: "This title's is already taken." }
//          };
//       }
//       return {
//          success: false,
//          message: `Failed to create posts: ${
//             error.message || "An unknown error occurred."
//          }`
//       };
//    }
// }

// app/actions/editor/posts-acts.js
// "use server";

// import Blog from "@/models/blog-model";
// import dbConnect from "@/lib/dbConnect";

async function uploadThumbnailToCloudinary(file) {
   const cloud = process.env.CLOUDINARY_CLOUD_NAME;
   const preset = process.env.CLOUDINARY_UPLOAD_PRESET;

   const body = new FormData();
   body.append("file", file); // file from <input type="file" />
   body.append("upload_preset", preset); // unsigned preset

   const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloud}/image/upload`,
      {
         method: "POST",
         body
      }
   );
   const data = await res.json();
   if (!res.ok)
      throw new Error(data?.error?.message || "Thumbnail upload failed");
   return data.secure_url;
}

export async function createPosts(prev, formData) {
   const session = await auth();

   if (!session?.user || !session.user.uid) {
      return {
         success: false,
         message: "You must be logged in to post a blog."
      };
   }

   if (!(formData instanceof FormData)) {
      console.error(
         "createPosts received an argument that is not FormData:",
         formData
      );
      return {
         success: false,
         message: "Invalid form submission. Please try again."
      };
   }

   try {
      await dbConnect();

      const titles = formData.get("titles")?.toString().trim();
      const descriptions = formData.get("descriptions")?.toString().trim();
      const content = formData.get("content")?.toString(); // MDX text
      const tagStr = formData.get("tags")?.toString() || "";
      const tags = tagStr
         ? tagStr
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
         : [];
      const published = formData.get("published") === "on";

      if (!titles || titles.length < 5)
         return {
            success: false,
            message: "Title too short",
            errors: { titles: "Min length 5" }
         };
      if (!descriptions || descriptions.length < 100)
         return {
            success: false,
            message: "Description too short",
            errors: { descriptions: "Min length 100" }
         };
      if (!content)
         return {
            success: false,
            message: "Content required",
            errors: { content: "Provide MDX content" }
         };

      const slug = titles
         .toLowerCase()
         .replace(/[^a-z0-9]+/g, "-")
         .replace(/(^-|-$)+/g, "");

      // handle thumbnail upload
      let thumbnailUrl = "";
      const thumbnailFile = formData.get("thumbnail");
      if (
         thumbnailFile &&
         typeof thumbnailFile === "object" &&
         "name" in thumbnailFile
      ) {
         thumbnailUrl = await uploadThumbnailToCloudinary(thumbnailFile);
      }

      const author = new mongoose.Types.ObjectId(session.user.uid); // Converts to ObjectId

      if (!author) {
         return {
            success: false,
            message: "Authentication required to post a blog."
         };
      }

      await Blog.create({
         titles,
         descriptions,
         content,
         tags,
         thumbnail: thumbnailUrl,
         published,
         slug,
         author: author
      });

      return { success: true, message: "Article created successfully!" };
   } catch (err) {
      return { success: false, message: err.message };
   }
}

/* _id: posts identity */
export async function updatePosts(_id, prevState, formData) {
   if (!(formData instanceof FormData)) {
      console.error(
         "updatePosts received an argument that is not FormData:",
         formData
      );
      return {
         success: false,
         message: "Invalid form submission. Please try again."
      };
   }

   await dbConnect();

   const titles = formData.get("titles");
   const descriptions = formData.get("descriptions");
   const content = formData.get("content");
   const tagsString = formData.get("tags");
   const thumbnailFile = formData.get("thumbnail");
   const published = formData.get("published") === "on";

   const errors = {};
   let thumbnailUrl = formData.get("currentThumbnailUrl");

   if (
      !titles ||
      typeof titles !== "string" ||
      titles.length < 5 ||
      titles.length > 120
   ) {
      errors.titles = "Title must be between 5 and 120 characters.";
   }

   if (
      !descriptions ||
      typeof descriptions !== "string" ||
      descriptions.length < 100
   ) {
      errors.descriptions = "Description must be at least 100 characters.";
   }

   /*
   Manage thumbnail update:
   If a new file is uploaded, validate and upload it.
   Otherwise, ensure a currentThumbnailUrl is provided.
   */

   if (
      thumbnailFile &&
      thumbnailFile instanceof File &&
      thumbnailFile.size > 0
   ) {
      if (!thumbnailFile.type.startsWith("image/")) {
         errors.thumbnail = "Uploaded file is not an image.";
      } else {
         const uploadedUrl = await uploadImageToImgBB(thumbnailFile);
         if (!uploadedUrl) {
            errors.thumbnail = "Failed to upload new thumbnail image.";
         } else {
            thumbnailUrl = uploadedUrl; // Use the new uploaded URL
         }
      }
   } else if (
      !thumbnailUrl ||
      typeof thumbnailUrl !== "string" ||
      !/^(https?:\/\/).+\.(jpg|jpeg|png|gif|webp)$/i.test(thumbnailUrl)
   ) {
      // If no new file and no valid existing URL
      errors.thumbnail = "Thumbnail image is missing or invalid.";
   }

   if (Object.keys(errors).length > 0) {
      return {
         success: false,
         message: "Validation failed. Please check your inputs.",
         errors
      };
   }

   const tags = tagsString
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

   /*
   const newSlug = titles
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
      */
   const newSlug = createSlug(titles);

   try {
      const updatedPosts = await Blog.findByIdAndUpdate(
         _id,
         {
            titles,
            descriptions,
            content,
            tags,
            published,
            thumbnail: thumbnailUrl, // Use the (newly uploaded or existing) URL
            slug: newSlug
         },
         { new: true, runValidators: true }
      );

      if (!updatedPosts) {
         return { success: false, message: "Posts not found." };
      }

      console.log("Posts updated successfully:", updatedPosts);

      revalidatePath(`/blogs/${updatedPosts.slug}`);
      // revalidatePath(`/workspaces/posts/${updatedPosts.slug}`);
      revalidatePath("/blogs");
      // redirect(`/workspaces/posts/${updatePosts.slug}`);

      return {
         success: true,
         message: "Posts updated successfully!",
         slug: updatedPosts.slug
      };
   } catch (error) {
      console.error("Error updating posts:", error);
      if (error.code === 11000 && error.keyPattern && error.keyPattern.slug) {
         return {
            success: false,
            message:
               "A posts with this title's already exists. Please choose a different title's.",
            errors: { slug: "This title's is already taken." }
         };
      }
      return {
         success: false,
         message: `Failed to update posts: ${
            error.message || "An unknown error occurred."
         }`
      };
   }
}
