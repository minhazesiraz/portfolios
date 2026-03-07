/** @type {import('next').NextConfig} */

// Content-Security-Policy সেটআপ (আপনার সব ইমেজ ডোমেইন এখানে যুক্ত করা হয়েছে)
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://images.unsplash.com https://drive.google.com https://example.com https://i.ibb.co https://i.ibb.co.com https://lh3.googleusercontent.com https://placehold.co https://i.pravatar.cc https://ui-avatars.com https://*.cloudinary.com;
  font-src 'self' data:;
`.replace(/\n/g, ""); // হেডার ভ্যালিড রাখার জন্য নতুন লাইন রিমুভ করা হয়েছে

const securityHeaders = [
   { key: "X-DNS-Prefetch-Control", value: "on" },
   { key: "X-XSS-Protection", value: "1; mode=block" },
   { key: "X-Frame-Options", value: "SAMEORIGIN" },
   { key: "X-Content-Type-Options", value: "nosniff" },
   { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
   {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=()"
   },
   { key: "Content-Security-Policy", value: ContentSecurityPolicy }
];

const nextConfig = {
   compiler: {
      removeConsole: process.env.NODE_ENV === "production"
   },

   images: {
      remotePatterns: [
         {
            protocol: "https",
            hostname: "images.unsplash.com",
            port: "",
            pathname: "/**"
         },
         {
            protocol: "https",
            hostname: "drive.google.com",
            port: "",
            pathname: "/**"
         },
         {
            protocol: "https",
            hostname: "example.com",
            port: "",
            pathname: "/**"
         },
         { protocol: "https", hostname: "i.ibb.co", port: "", pathname: "/**" },
         {
            protocol: "https",
            hostname: "i.ibb.co.com",
            port: "",
            pathname: "/**"
         },
         {
            protocol: "https",
            hostname: "lh3.googleusercontent.com",
            port: "",
            pathname: "/**"
         },
         {
            protocol: "https",
            hostname: "placehold.co",
            port: "",
            pathname: "/**"
         },
         {
            protocol: "https",
            hostname: "i.pravatar.cc",
            port: "",
            pathname: "/**"
         },
         {
            protocol: "https",
            hostname: "ui-avatars.com",
            port: "",
            pathname: "/**"
         },
         { protocol: "https", hostname: "**.cloudinary.com" }
      ]
   },

   // সিকিউরিটি হেডারগুলো অ্যাপে যুক্ত করার ফাংশন
   async headers() {
      return [
         {
            source: "/(.*)",
            headers: securityHeaders
         }
      ];
   }
};

export default nextConfig;

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//    compiler: {
//       removeConsole: process.env.NODE_ENV === "production"
//    },

//    images: {
//       remotePatterns: [
//          {
//             protocol: "https",
//             hostname: "images.unsplash.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "drive.google.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "example.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "i.ibb.co",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "i.ibb.co.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "lh3.googleusercontent.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "placehold.co",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "i.pravatar.cc",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "ui-avatars.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "**.cloudinary.com"
//          }
//       ]
//    }
// };

// export default nextConfig;

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//    //  experimental: {
//    //     instrumentationHook: true
//    //  },
//    images: {
//       remotePatterns: [
//          {
//             protocol: "https",
//             hostname: "images.unsplash.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "drive.google.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "example.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "i.ibb.co",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "i.ibb.co.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "lh3.googleusercontent.com",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "placehold.co",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "i.pravatar.cc",
//             port: "",
//             pathname: "/**"
//          },
//          {
//             protocol: "https",
//             hostname: "ui-avatars.com",
//             port: "",
//             pathname: "/**"
//          },
//          { protocol: "https", hostname: "**.cloudinary.com" }
//       ]
//    }
// };

// export default nextConfig;

// // import nextMDX from "@next/mdx";

// // /** @type {import('next').NextConfig} */
// // const withMDX = nextMDX({
// //    extension: /\.mdx?$/
// // });

// // const nextConfig = {
// //    images: {
// //       remotePatterns: [
// //          {
// //             protocol: "https",
// //             hostname: "images.unsplash.com",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "drive.google.com",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "example.com",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "i.ibb.co",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "i.ibb.co.com",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "lh3.googleusercontent.com",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "placehold.co",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          {
// //             protocol: "https",
// //             hostname: "i.pravatar.cc",
// //             port: "",
// //             pathname: "/**"
// //          },
// //          { protocol: "https", hostname: "**.cloudinary.com" }
// //       ]
// //    },
// //    pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"]
// // };

// // export default withMDX(nextConfig);
