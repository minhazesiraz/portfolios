// import { dbConnect } from "@/lib/db";
// import Blog from "@/models/Blog";

import dbConnect from "@/config/db";
import Blog from "@/models/Blog";

// export async function getBlogs({ page = 1, limit = 6, search = "" }) {
//    await dbConnect();

//    const query = {};

//    if (search.trim()) {
//       const regex = new RegExp(search.trim(), "i");
//       query.$or = [
//          { titles: { $regex: regex } },
//          { descriptions: { $regex: regex } }
//          //  { content: { $regex: regex } }
//       ];
//    }

//    const skip = (page - 1) * limit;

//    const [blogs, total] = await Promise.all([
//       Blog.find(query)
//          .sort({ createdAt: -1 })
//          .skip(skip)
//          .limit(limit)
//          .populate("author", "name email picture")
//          .lean(),
//       Blog.countDocuments(query)
//    ]);

//    return { blogs, total };
// }

export async function getBlogs({
   page = 1,
   limit = 6,
   search = "",
   published = true
}) {
   await dbConnect();

   const query = {};

   // 🔍 Add search filter
   if (search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [
         { titles: { $regex: regex } },
         { descriptions: { $regex: regex } }
      ];
   }

   // ✅ Add published filter (missing in your original code)
   if (typeof published === "boolean") {
      query.published = published;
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

export async function getPostsBySlug(slug) {
   await dbConnect();

   const posts = await Blog.findOne({ slug, published: true })
      .populate("author", "name email picture")
      .lean();

   console.log(posts);

   if (!posts) return null;

   return {
      // _id: posts._id,
      _id: posts._id.toString(),
      titles: posts.titles,
      // slug: posts.slug,
      descriptions: posts.descriptions,
      tags: posts.tags,
      published: posts.published,
      thumbnail: posts.thumbnail,
      author: {
         name: posts.author.name || "Unnamed",
         email: posts.author.email || "minhazesiraz@gmail.com",
         picture: posts.author.picture || null
      }
      // createdAt: posts.createdAt.toISOString(),
      // updatedAt: posts.updatedAt.toISOString()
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
