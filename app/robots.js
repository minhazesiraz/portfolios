export default function robots() {
   const siteUrl = process.env.SITE_URL || "https://minhazesiraz.com";

   return {
      rules: {
         userAgent: "*",
         allow: "/"
      },
      sitemap: `${siteUrl}/sitemap.xml`
   };
}
