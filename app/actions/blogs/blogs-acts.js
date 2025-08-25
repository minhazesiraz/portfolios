"use server";

import dbConnect from "@/config/db";
import Blog from "@/models/Blog";
import { revalidatePath } from "next/cache";

export async function deletePostsBySlug(slug) {
   console.log("Deleting blog with slug:", slug);
   try {
      await dbConnect();

      const deleted = await Blog.findOneAndDelete({ slug });

      if (!deleted) {
         return { success: false, message: "Blog not found" };
      }

      // Revalidate blog list and the single blog page
      revalidatePath("/blogs");
      revalidatePath(`/blogs/${slug}`);

      return { success: true, message: "Blog deleted successfully" };
   } catch (error) {
      console.error("Delete Blog Error:", error);
      return { success: false, message: "Failed to delete blog" };
   }
}
