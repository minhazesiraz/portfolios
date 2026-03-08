import { auth } from "@/auth";
import { SessionProvider } from "next-auth/react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
   variable: "--font-geist-sans",
   subsets: ["latin"]
});

const geistMono = Geist_Mono({
   variable: "--font-geist-mono",
   subsets: ["latin"]
});

// export const metadata = {
//    title: "Minhaz E Siraz",
//    description: "Minhaz E Siraz's personal website and blog, showcasing his portfolio, blog posts, and more.",
//    keywords: "Minhaz E Siraz, portfolio, blog, personal website, web developer, software engineer, Next.js, React, JavaScript",
//    authors: [{ name: "Minhaz E Siraz", url: "https://minhazesiraz.com" }],
//    creator: "Minhaz E Siraz",
//    openGraph: {
//       title: "Minhaz E Siraz",
//       description: "Minhaz E Siraz's personal website and blog, showcasing his portfolio, blog posts, and more.",
//       url: "https://minhazesiraz.com",
//       siteName: "Minhaz E Siraz",
//       images: [
//          {
//             url: "https://minhazesiraz.com/og-image.png",
//             width: 1200,
//             height: 630,
//             alt: "Minhaz E Siraz - Personal Website and Blog"
//          }
//       ],
//       locale: "en_US",
//       type: "website"
//    },
//    twitter: {
//       card: "summary_large_image",
//       title: "Minhaz E Siraz",
//       description: "Minhaz E Siraz's personal website and blog, showcasing his portfolio, blog posts, and more.",
//       creator: "@minhazesiraz",
//       images: ["https://minhazesiraz.com/og-image.png"]
//    }
// };

export const metadata = {
   title: "Minhaz E Siraz",
   description:
      "Personal website and blog of Minhaz E Siraz, featuring his portfolio, articles, and web development projects.",
   keywords: [
      "Minhaz E Siraz",
      "portfolio",
      "blog",
      "personal website",
      "web developer",
      "software engineer",
      "Next.js",
      "React",
      "JavaScript"
   ],
   authors: [{ name: "Minhaz E Siraz", url: "https://minhazesiraz.com" }],
   creator: "Minhaz E Siraz",
   openGraph: {
      title: "Minhaz E Siraz",
      description:
         "Personal website and blog of Minhaz E Siraz, featuring his portfolio, articles, and web development projects.",
      url: "https://minhazesiraz.com",
      siteName: "Minhaz E Siraz",
      images: [
         {
            url: "https://minhazesiraz.com/og-image.png",
            width: 1200,
            height: 630,
            alt: "Minhaz E Siraz - Personal Website and Blog"
         }
      ],
      locale: "en_US",
      type: "website"
   },
   twitter: {
      card: "summary_large_image",
      title: "Minhaz E Siraz",
      description:
         "Personal website and blog of Minhaz E Siraz, featuring his portfolio, articles, and web development projects.",
      creator: "@minhazesiraz",
      images: ["https://minhazesiraz.com/og-image.png"]
   },
   metadataBase: new URL("https://minhazesiraz.com"),
   // Optional SEO additions:
   alternates: {
      canonical: "/"
   },
   robots: {
      index: true,
      follow: true,
      nocache: false
   }
   //  themeColor: "#0f172a"
};

export default async function RootLayout({ children }) {
   const session = await auth();

   return (
      // 🔴 FIX 1: suppressHydrationWarning যুক্ত করা হয়েছে যাতে Next.js ডার্ক মোড ক্লাস নিয়ে কোনো এরর না দেয়
      <html lang="en" suppressHydrationWarning>
         <head>
            <link rel="icon" href="/favicon.ico" type="image/x-icon" />
            {/* dark mode toggle flash */}
            {/* 🔴 FIX 2: গ্লোবাল থিম চেকার (পেজ রেন্ডার হওয়ার আগেই এটি কাজ করবে) */}
            <script
               dangerouslySetInnerHTML={{
                  __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `
               }}
            />
            {/* Or for .png: */}
            {/* <link rel="icon" href="/favicon.png" type="image/png" /> */}
         </head>
         {/* <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
         >
            <SessionProvider session={session}>{children}</SessionProvider>
         </body> */}
         <body
            //  className="relative isolate bg-white"
            // className={`relative isolate bg-white ${geistSans.variable} ${geistMono.variable} antialiased`}
            className={`relative isolate bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 ${geistSans.variable} ${geistMono.variable} antialiased`}
         >
            {/* Top Gradient Blob */}
            <div
               aria-hidden="true"
               className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
            >
               <div
                  style={{
                     clipPath:
                        "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
                  }}
                  className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
               />
            </div>

            {/* Your Page Content */}
            <main>
               <SessionProvider session={session}>{children}</SessionProvider>
            </main>

            {/* Bottom Gradient Blob */}
            <div
               aria-hidden="true"
               className="absolute inset-x-0 top-[calc(100%-26rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-50rem)]"
            >
               <div
                  style={{
                     clipPath:
                        "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
                  }}
                  className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
               />
            </div>
         </body>
      </html>
   );
}

// import { auth } from "@/auth"; // Import your auth configuration
// import { SessionProvider } from "next-auth/react";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//    variable: "--font-geist-sans",
//    subsets: ["latin"]
// });

// const geistMono = Geist_Mono({
//    variable: "--font-geist-mono",
//    subsets: ["latin"]
// });

// export const metadata = {
//    title: "Create Next App",
//    description: "Generated by create next app"
// };

// export default async function RootLayout({ children }) {
//    // Make RootLayout async
//    const session = await auth(); // Fetch the session on the server

//    return (
//       <html lang="en">
//          <body
//             className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//          >
//             {/* Pass the fetched session to the SessionProvider */}
//             <SessionProvider session={session}>{children}</SessionProvider>
//          </body>
//       </html>
//    );
// }
