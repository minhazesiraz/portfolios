/** @type {import('next').NextConfig} */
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
         {
            protocol: "https",
            hostname: "i.ibb.co",
            port: "",
            pathname: "/**"
         },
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
         {
            protocol: "https",
            hostname: "**.cloudinary.com"
         }
      ]
   }
};

export default nextConfig;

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
