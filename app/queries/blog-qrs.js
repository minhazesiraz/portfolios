// import { dbConnect } from "@/lib/db";
// import Blog from "@/models/Blog";

import dbConnect from "@/config/db";
import Blog from "@/models/Blog";

export async function getBlogs({ page = 1, limit = 6, search = "" }) {
   await dbConnect();

   const query = {};

   if (search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [
         { titles: { $regex: regex } },
         { descriptions: { $regex: regex } }
         //  { content: { $regex: regex } }
      ];
   }

   const skip = (page - 1) * limit;

   const [blogs, total] = await Promise.all([
      Blog.find(query)
         .sort({ createdAt: -1 })
         .skip(skip)
         .limit(limit)
         .populate("author", "name email picture")
         .lean(),
      Blog.countDocuments(query)
   ]);

   return { blogs, total };
}

export async function getBlogBySlug(slug) {
   await dbConnect();

   const blog = await Blog.findOne({ slug, published: true })
      .populate("author", "name email picture")
      .lean();

   console.log(blog);

   if (!blog) return null;

   return {
      _id: blog._id,
      titles: blog.titles,
      slug: blog.slug,
      descriptions: blog.descriptions,
      tags: blog.tags,
      thumbnail: blog.thumbnail,
      author: {
         name: blog.author?.name || "Unnamed",
         email: blog.author?.email || "minhazesiraz@gmail.com",
         picture: blog.author?.picture || null
      }
      // createdAt: blog.createdAt,
   };
}

export async function getRelevantBlogsByTags({
   tags = [],
   excludeSlug,
   limit = 3
}) {
   await dbConnect();

   const blogs = await Blog.find({
      slug: { $ne: excludeSlug }, // exclude the current blog
      tags: { $in: tags }
   })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

   return blogs;
}
