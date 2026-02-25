// import { dbConnect } from "@/lib/db";
// import Blog from "@/models/Blog";

import dbConnect from "@/config/db";
import Blog from "@/models/Blog";

// export async function getCMSBlogs({ page = 1, limit = 6, search = "" }) {
//    await dbConnect();

//    const query = {};

//    if (search.trim()) {
//       const regex = new RegExp(search.trim(), "i");
//       query.$or = [
//          { titles: { $regex: regex } },
//          { descriptions: { $regex: regex } },
//          { published: { $regex: regex } } // true or false value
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

export async function getCMSBlogs({
   page = 1,
   limit = 10,
   search = "",
   status = "all"
}) {
   await dbConnect();

   const filter = {};

   // Filter by published status
   if (status === "published") {
      filter.published = true;
   } else if (status === "draft") {
      filter.published = false;
   }

   // Search by blog title (case-insensitive)
   //  if (search) {
   //     filter.titles = { $regex: search, $options: "i" };
   //  }

   if (search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [
         { titles: { $regex: regex } },
         { descriptions: { $regex: regex } }
         //  { published: { $regex: regex } } // true or false value
      ];
   }

   const skip = (Number(page) - 1) * Number(limit);

   const [blogs, total] = await Promise.all([
      Blog.find(filter)
         .sort({ createdAt: -1 }) // Newest first
         .skip(skip)
         .limit(Number(limit))
         .populate("author", "name email picture") // Add any other fields needed
         .lean(),
      Blog.countDocuments(filter)
   ]);

   return {
      blogs,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
   };
}

// export async function getCMSBlogs({
//    page = 1,
//    limit = 10,
//    search = "",
//    status = "all"
// }) {
//    await dbConnect();

//    const filter = {};

//    // Apply status filter
//    if (status === "published") {
//       filter.published = true;
//    } else if (status === "draft") {
//       filter.published = false;
//    }

//    //  const query = {};

//    // Filter by status if provided
//    //  if (status) {
//    //     query.status = status; // example: 'published', 'draft'
//    //  }

//    // Search by title
//    if (search) {
//       filter.titles = { $regex: search, $options: "i" }; // case-insensitive
//    }

//    const skip = (page - 1) * limit;

//    const [blogs, total] = await Promise.all([
//       Blog.find(filter)
//          .sort({ createdAt: -1 }) // newest first
//          .skip(skip)
//          .limit(limit)
//          .populate("author", "name email picture")
//          .lean(),
//       Blog.countDocuments(filter)
//    ]);

//    return {
//       blogs,
//       total,
//       page: Number(page),
//       pages: Math.ceil(total / limit)
//    };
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

   //  { slug, published: true }
   const posts = await Blog.findOne({ slug })
      .populate("author", "name email role picture")
      .lean();

   console.log("getPostsBySlug func:", posts);

   if (!posts) return null;

   return {
      // _id: posts._id,
      _id: posts._id.toString(),
      titles: posts.titles,
      // slug: posts.slug,
      descriptions: posts.descriptions,
      content: posts.content, // MDX content
      tags: posts.tags,
      published: posts.published,
      thumbnail: posts.thumbnail,
      author: {
         name: posts.author?.name || "Anonymous",
         email: posts.author?.email || "minhazesiraz@gmail.com",
         role: posts.author?.role || "Moderator",
         picture: posts.author?.picture || null
      }
      // createdAt: posts.createdAt.toISOString(),
      // updatedAt: posts.updatedAt.toISOString()
   };
}

export async function getRelatedPostsByTags({
   tags = [],
   excludeSlug,
   limit = 3
}) {
   await dbConnect();

   const blogs = await Blog.find({
      slug: { $ne: excludeSlug }, // exclude the current blog
      tags: { $in: tags }
   })
      .populate("author", "name email role picture")
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

   return blogs;
}

export async function getLatestThreeBlogs() {
   await dbConnect();

   const blogs = await Blog.find({ published: true }) // Optional: remove if you want all blogs
      .sort({ createdAt: -1 }) // 📅 Latest first
      .limit(4) // 🧮 Only 4 blogs
      .populate("author", "name email picture")
      .lean();

   return blogs;
}

export async function getPostsByUserId(userId) {
   await dbConnect();

   try {
      // Find all posts where the author matches the userId
      // Use .select() to grab ONLY the fields you need for better performance
      const posts = await Blog.find({ author: userId })
         .select("titles slug published createdAt")
         .sort({ createdAt: -1 }) // Sort by newest first
         .lean();

      if (!posts || posts.length === 0) return [];

      // Map over the results to ensure they are plain JS objects for Next.js
      return posts.map((post) => ({
         _id: post._id.toString(), // Convert ObjectId to string
         titles: post.titles,
         slug: post.slug,
         published: post.published,
         createdAt: post.createdAt ? post.createdAt.toISOString() : null // Convert Date to string
      }));
   } catch (error) {
      console.error("Error fetching user posts:", error);
      return []; // Return empty array on error so your UI doesn't break
   }
}
