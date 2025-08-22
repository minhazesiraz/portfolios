/** @type {import('next').NextConfig} */
const nextConfig = {
   //  experimental: {
   //     instrumentationHook: true
   //  },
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
         { protocol: "https", hostname: "**.cloudinary.com" }
      ]
   }
};

export default nextConfig;
