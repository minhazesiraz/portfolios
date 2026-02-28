const { default: dbConnect } = require("./config/db");
const { default: Blog } = require("./models/Blog");

const siteUrl = process.env.SITE_URL || "https://minhazesiraz.com";

// const dbConnect = require("./config/db").default;
// const Blog = require("@/models/Blog").default;

module.exports = {
   siteUrl,
   generateRobotsTxt: true,
   changefreq: "daily",
   priority: 0.7,

   additionalPaths: async () => {
      await dbConnect();

      // 2️⃣ Fetch dynamic blog URLs
      const blogs = await Blog.find(
         { published: true },
         "slug updatedAt"
      ).lean();
      const postsPaths = blogs.map((posts) => ({
         loc: `${siteUrl}/blogs/${posts.slug}`,
         changefreq: "weekly",
         priority: 0.8,
         lastmod: posts.updatedAt
            ? posts.updatedAt.toISOString()
            : new Date().toISOString()
      }));

      // 3️⃣ Add static pages manually
      // const staticPaths = [
      //    { loc: `${siteUrl}/about-me`, changefreq: "monthly", priority: 0.6 },
      //    { loc: `${siteUrl}/hire-me`, changefreq: "monthly", priority: 0.6 },
      //    { loc: `${siteUrl}/pricing`, changefreq: "monthly", priority: 0.6 },
      //    { loc: `${siteUrl}/services`, changefreq: "monthly", priority: 0.6 },
      //    { loc: `${siteUrl}/teams`, changefreq: "monthly", priority: 0.6 },
      //    { loc: `${siteUrl}/works`, changefreq: "monthly", priority: 0.7 }
      // ];

      // 🔹 Static pages you want to include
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
         loc: `${siteUrl}${path}`,
         changefreq: "monthly",
         priority: 0.6,
         lastmod: new Date().toISOString() // update date, optional
      }));

      // 4️⃣ Merge and return all paths
      return [...staticPages, ...postsPaths];
   }
};

// /** @type {import('next-sitemap').IConfig} */
// module.exports = {
//    siteUrl: process.env.SITE_URL || "https://minhazesiraz.com",
//    generateRobotsTxt: true, // will generate robots.txt
//    sitemapSize: 7000, // optional, splits if you have too many pages
//    changefreq: "daily",
//    priority: 0.7,
//    // Add dynamic URLs manually
//   additionalPaths: async (config) => {
//     const posts = [
//       { slug: "nextjs-tutorial" },
//       { slug: "seo-best-practices" },
//     ]; // you can fetch from DB or API here

//     return posts.map((post) => ({
//       loc: `${siteUrl}/blogs/${post.slug}`, // full URL
//       changefreq: "daily",
//       priority: 0.8,
//       lastmod: new Date().toISOString(),
//     }));
//   },
//    robotsTxtOptions: {
//       policies: [
//          { userAgent: "*", allow: "/" }
//          // { userAgent: "*", disallow: "/admin" } // example to block admin
//       ]
//    }
// };
