import { getPostsByUserId } from "@/app/queries/blogs-qrs";
import { getOrdersByUser } from "@/app/queries/orders-qrs";
import { getSpecificUser } from "@/app/queries/user-qrs";
import { auth } from "@/auth";
import LeftCards from "@/components/subscribers/left-cards";
import RightTabs from "@/components/subscribers/right-tabs";

export async function generateMetadata() {
   const session = await auth();

   const userName = session?.user?.name
      ? `${session.user.name}'s Workspace`
      : "Client Workspace";

   return {
      title: `${userName} | Minhaz E Siraz`,
      description:
         "Manage your orders, support tickets, billing, and profile settings securely in your personalized workspace.",
      // 🔴 অত্যন্ত জরুরি: প্রাইভেট ড্যাশবোর্ড গুগল সার্চে যেন না আসে, তাই noindex করা হলো
      robots: {
         index: false,
         follow: false,
         nocache: true
      },
      openGraph: {
         title: `${userName} | Minhaz E Siraz`,
         description: "Access your personalized client dashboard.",
         type: "website"
      }
   };
}

export default async function Page() {
   const session = await auth();
   const user = await getSpecificUser(session.user.uid);
   const JSONParseUser = JSON.parse(JSON.stringify(user));
   //  console.log("Fetched user in profile page:", user);
   //  console.log("Session data in profile page:", session);
   const posts = await getPostsByUserId(user._id);
   //  console.log("Fetched posts for user in profile page:", posts);
   const orders = await getOrdersByUser(session.user.uid);
   const JSONParserOrders = JSON.parse(JSON.stringify(orders));
   //  console.log("Fetched orders for user in profile page:", JSONParserOrders);

   //  const Orders = [
   //     {
   //        _id: "ORD-798234",
   //        service: {
   //           heading: "UI/UX Design for E-commerce",
   //           shortDesc:
   //              "Complete wireframing and prototyping for a modern e-commerce platform including mobile and desktop views.",
   //           picture:
   //              "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80",
   //           liveLink: "https://www.figma.com/file/dummy-link",
   //           filesLink: "https://drive.google.com/drive/folders/dummy-link"
   //        },
   //        billing: { amount: "$450.00", date: "2025-11-20" },
   //        status: "Completed",
   //        hasReviewed: false // 🔴 এটি false থাকায় "Write Review" বাটন দেখাবে
   //     },
   //     {
   //        _id: "ORD-349857",
   //        service: {
   //           heading: "Full-Stack Web Development",
   //           shortDesc:
   //              "Building a responsive, fast, and scalable web application using Next.js and Tailwind CSS.",
   //           picture:
   //              "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=300&q=80",
   //           liveLink: "https://www.minhazesiraz.com/",
   //           filesLink: "https://github.com/dummy/repo"
   //        },
   //        billing: { amount: "$850.00", date: "2025-08-15" },
   //        status: "Completed",
   //        hasReviewed: false // 🔴 এটি true থাকায় "Review Submitted" দেখাবে এবং ডিজেবল থাকবে
   //     },
   //     {
   //        _id: "ORD-992102",
   //        service: {
   //           heading: "SEO Optimization & Auditing",
   //           shortDesc:
   //              "Comprehensive SEO audit, keyword research, and on-page optimization to improve search engine rankings.",
   //           picture:
   //              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80",
   //           liveLink: "https://analytics.google.com/dummy"
   //           // ইন প্রোগ্রেস তাই ফাইল লিংক দেওয়া নেই
   //        },
   //        billing: { amount: "$300.00", date: "2026-02-10" },
   //        status: "In Progress",
   //        hasReviewed: false
   //     },
   //     {
   //        _id: "ORD-112233",
   //        service: {
   //           heading: "Brand Identity Design",
   //           shortDesc:
   //              "Creating a unique brand identity including logo design, color palette, and typography guidelines.",
   //           picture:
   //              "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=300&q=80"
   //           // কোনো লিংক নেই
   //        },
   //        billing: { amount: "$250.00", date: "2026-02-25" },
   //        status: "Pending",
   //        hasReviewed: false
   //     }
   //  ];

   // 🔴 নতুন: ইউজারের আইডি দিয়ে তার সব অর্ডার ফেচ করুন
   //  const orders = await getOrdersByUserId(user._id);
   // মঙ্গোডিবি ডকুমেন্ট থেকে প্লেইন অবজেক্টে কনভার্ট করার জন্য JSON parse (Hydration error এড়াতে)
   //  const JSONParseOrders = orders ? JSON.parse(JSON.stringify(orders)) : [];

   if (!session?.user) {
      return null;
      // return (
      //    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-200">
      //       <div className="bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 rounded-md shadow-xl p-6 text-center">
      //          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
      //             Access Denied
      //          </h2>
      //          <p className="text-gray-700 dark:text-gray-300 mb-6">
      //             You do not have permission to access this page.
      //          </p>
      //          <a
      //             href="/login"
      //             className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors duration-200"
      //          >
      //             Go to Login
      //          </a>
      //       </div>
      //    </div>
      // );
   }

   return (
      // {/* 🔴 items-start দিয়ে লেআউট টপে রাখা হয়েছে */}
      //      <div className="min-h-screen w-full flex items-start justify-center bg-linear-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 pt-4 md:pt-8 transition-colors duration-300">
      //         <div className="relative w-full flex items-start justify-center p-4 sm:p-6 lg:p-8 font-sans">

      //            <div className="w-full max-w-7xl grid md:grid-cols-12 gap-6 lg:gap-8">
      //               <div className="md:col-span-4 lg:col-span-3">
      //                  <LeftCards user={JSONParseUser} />
      //               </div>

      //               <div className="md:col-span-8 lg:col-span-9">
      //                  <RightTabs
      //                     user={JSONParseUser}
      //                     posts={posts}
      //                     orders={JSONParserOrders?.orders || []}
      //                  />
      //               </div>
      //            </div>

      //         </div>
      //      </div>
      <div
         //  className="relative min-h-screen w-full flex items-center justify-center bg-linear-to-br from-indigo-300 via-purple-300 to-pink-300 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 p-4 sm:p-6 lg:p-8 font-sans transition-colors duration-200 overflow-y-auto"
         className="relative w-full flex items-start justify-center p-4 sm:p-6 lg:p-8 pt-15 font-sans transition-colors duration-200 overflow-y-auto"
      >
         <div className="w-full max-w-7xl grid md:grid-cols-12 gap-6 lg:gap-8 my-auto">
            <LeftCards user={JSONParseUser} />
            <RightTabs
               user={JSONParseUser}
               posts={posts}
               //  orders={ordersdim?.orders || []
               orders={JSONParserOrders?.orders || []}
            />
         </div>
      </div>
   );
}
