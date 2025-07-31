/** @type {import('next').NextConfig} */
const nextConfig = {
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
         }
      ]
   }
};

export default nextConfig;
