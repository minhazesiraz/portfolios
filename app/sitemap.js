// import dbConnect from "@/config/db";
// import Blog from "@/models/Blog";

import dbConnect from "@/config/db";
import Blog from "@/models/Blog";

export default async function sitemap() {
   const siteUrl = process.env.SITE_URL || "https://minhazesiraz.com";

   // Connect DB
   await dbConnect();
   const blogs = await Blog.find({ published: true }, "slug updatedAt").lean();

   // Dynamic blog URLs
   const blogUrls = blogs.map((post) => ({
      url: `${siteUrl}/blogs/${post.slug}`,
      lastModified: post.updatedAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.8
   }));

   // Static pages
   const staticPages = [
      "/about-me",
      "/hire-me",
      "/pricing",
      "/services",
      "/teams",
      "/works",
      "/workspaces/profile",
      "/login",
      "/register",
      "/accounts/forgot-password"
   ].map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6
   }));

   return [...staticPages, ...blogUrls];
}
