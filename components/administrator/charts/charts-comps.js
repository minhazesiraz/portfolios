import { getStats } from "@/app/queries/charts-qrs";
import { CgFormatSeparator } from "react-icons/cg";
import { FiUsers } from "react-icons/fi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { IoEllipseOutline } from "react-icons/io5";
import {
   MdOutlinePublishedWithChanges,
   MdOutlineUnpublished
} from "react-icons/md";
import { AuthorsBlogsWithBarCharts } from "./authors-blogs-with-bar-charts";
import AuthorsWithBarCharts from "./authors-with-bar-charts";
import BlogsWithLineCharts from "./blogs-with-line-charts";
import DesignateWithPieCharts from "./designate-with-pie-charts";

export default async function ChartsComps() {
   const stats = await getStats();

   const { total, verifiedUsers, unverifiedUsers } = stats.users;
   const blogs = stats.blogs;
   const monthlyBlogsData = stats.blogs.monthlyCounts;
   const authorStatusData = stats.blogs.authorStatusCounts;

   // পার্সেন্টেজ ক্যালকুলেশন (নতুন উইজেটের জন্য)
   const verificationRate =
      total > 0 ? Math.round((verifiedUsers / total) * 100) : 0;
   const publishRate =
      blogs.total > 0
         ? Math.round((blogs.totalPublished / blogs.total) * 100)
         : 0;

   // 🔴 আপডেট করা স্ট্যান্ডার্ড টাইটেল এবং বক্স কালার
   const statCards = [
      {
         title: "Total Users",
         value: total,
         icon: FiUsers,
         cardBg:
            "bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800/30",
         iconBg: "bg-blue-100 dark:bg-blue-900/40",
         textColor: "text-blue-600 dark:text-blue-400"
      },
      {
         title: "Verified Members",
         value: verifiedUsers,
         icon: IoMdCheckmarkCircleOutline,
         cardBg:
            "bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800/30",
         iconBg: "bg-emerald-100 dark:bg-emerald-900/40",
         textColor: "text-emerald-600 dark:text-emerald-400"
      },
      {
         title: "Pending Verifications",
         value: unverifiedUsers,
         icon: IoEllipseOutline,
         cardBg:
            "bg-amber-50/50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-800/30",
         iconBg: "bg-amber-100 dark:bg-amber-900/40",
         textColor: "text-amber-600 dark:text-amber-400"
      },
      {
         title: "Total Articles",
         value: blogs.total,
         icon: CgFormatSeparator,
         cardBg:
            "bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-800/30",
         iconBg: "bg-purple-100 dark:bg-purple-900/40",
         textColor: "text-purple-600 dark:text-purple-400"
      },
      {
         title: "Live Articles",
         value: blogs.totalPublished,
         icon: MdOutlinePublishedWithChanges,
         cardBg:
            "bg-teal-50/50 dark:bg-teal-900/10 border-teal-100 dark:border-teal-800/30",
         iconBg: "bg-teal-100 dark:bg-teal-900/40",
         textColor: "text-teal-600 dark:text-teal-400"
      },
      {
         title: "Drafts in Progress",
         value: blogs.totalDrafts,
         icon: MdOutlineUnpublished,
         cardBg:
            "bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50",
         iconBg: "bg-slate-200 dark:bg-slate-700/50",
         textColor: "text-slate-600 dark:text-slate-400"
      }
   ];

   return (
      <section className="min-h-screen py-12 pt-24 transition-colors duration-300">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* --- Header Section --- */}
            <div>
               <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  System Overview
               </h2>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Monitor your platform&apos;s user engagement and publishing
                  metrics.
               </p>
            </div>

            {/* --- 1. Stats Grid (6 Items) --- */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
               {statCards.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                     // 🔴 FIX: পুরো বক্সে এখন টাইটেলের সাথে ম্যাচ করা ব্যাকগ্রাউন্ড এবং বর্ডার কালার আছে
                     <div
                        key={idx}
                        className={`flex flex-col items-center justify-center p-5 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${stat.cardBg}`}
                     >
                        <div className={`p-3 rounded-full ${stat.iconBg}`}>
                           <Icon className={`text-3xl ${stat.textColor}`} />
                        </div>
                        <h3 className="mt-4 text-xs font-bold text-gray-500 dark:text-gray-400 text-center uppercase tracking-wider">
                           {stat.title}
                        </h3>
                        <p
                           className={`mt-1 text-2xl font-extrabold ${stat.textColor}`}
                        >
                           {stat.value}
                        </p>
                     </div>
                  );
               })}
            </div>

            {/* --- 2. Main Charts Section --- */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <div className="bg-white dark:bg-slate-800/50 p-6 border border-gray-200 dark:border-gray-700/50 rounded-2xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                     Author Status Distribution
                  </h3>
                  <AuthorsBlogsWithBarCharts
                     authorStatusData={authorStatusData}
                  />
               </div>

               <div className="bg-white dark:bg-slate-800/50 p-6 border border-gray-200 dark:border-gray-700/50 rounded-2xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                     Monthly Publication Flow
                  </h3>
                  <BlogsWithLineCharts monthlyBlogsData={monthlyBlogsData} />
               </div>
            </div>

            {/* --- 3. Secondary Charts Section --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <div className="bg-white dark:bg-slate-800/50 p-6 border border-gray-200 dark:border-gray-700/50 rounded-2xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                     User Role Breakdown
                  </h3>
                  <DesignateWithPieCharts users={stats.users} />
               </div>

               <div className="bg-white dark:bg-slate-800/50 p-6 border border-gray-200 dark:border-gray-700/50 rounded-2xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                     Top Contributing Authors
                  </h3>
                  <AuthorsWithBarCharts
                     topAuthorsData={stats.blogs.topAuthors}
                  />
               </div>

               {/* 🔴 NEW: Reserved স্পেসের বদলে নতুন Performance KPIs উইজেট */}
               <div className="bg-white dark:bg-slate-800/50 p-6 border border-gray-200 dark:border-gray-700/50 rounded-2xl shadow-sm flex flex-col justify-center">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
                     Performance KPIs
                  </h3>

                  <div className="space-y-6">
                     {/* Verification Rate Progress */}
                     <div>
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                              User Verification Rate
                           </span>
                           <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                              {verificationRate}%
                           </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                           <div
                              className="bg-emerald-500 h-2.5 rounded-full transition-all duration-1000"
                              style={{ width: `${verificationRate}%` }}
                           ></div>
                        </div>
                     </div>

                     {/* Publishing Rate Progress */}
                     <div>
                        <div className="flex justify-between items-center mb-2">
                           <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                              Article Publishing Rate
                           </span>
                           <span className="text-sm font-bold text-teal-600 dark:text-teal-400">
                              {publishRate}%
                           </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                           <div
                              className="bg-teal-500 h-2.5 rounded-full transition-all duration-1000"
                              style={{ width: `${publishRate}%` }}
                           ></div>
                        </div>
                     </div>

                     {/* Summary Alert */}
                     <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50">
                        <p className="text-sm text-blue-800 dark:text-blue-300">
                           <span className="font-bold">Insight: </span>
                           You have a total of {total} users and {blogs.total}{" "}
                           articles in the system. Keep growing! 🚀
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
