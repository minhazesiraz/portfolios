// components/DashboardCharts.jsx
"use client";

import {
   Bar,
   BarChart,
   CartesianGrid,
   Legend,
   ResponsiveContainer,
   Tooltip,
   XAxis,
   YAxis
} from "recharts";

// ... (existing code for COLORS, getRoleColor, etc.) ...

export function AuthorsBlogsWithBarCharts({ authorStatusData }) {
   // ... (existing data preparations) ...

   // --- Data preparation for Author Draft/Published Blogs Bar Chart ---
   //  const authorStatusData = stats.blogs.authorStatusCounts;

   return (
      <div
      // className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4"
      >
         {/* ... (Existing User Charts) ... */}

         {/* Top Authors Bar Chart */}
         {/* ... (Existing Top Authors Chart) ... */}

         {/* Monthly Blog Posts Line Chart */}
         {/* ... (Existing Monthly Blogs Chart) ... */}

         {/* NEW: Author Wise Draft & Published Blogs Chart */}
         <div
         // className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 col-span-full"
         >
            <h3
            // className="text-lg font-medium text-gray-800 dark:text-white mb-4"
            >
               Author Wise Blog Status
            </h3>
            <ResponsiveContainer width="100%" height={400}>
               <BarChart
                  data={authorStatusData}
                  margin={{
                     top: 5,
                     right: 30,
                     left: 20,
                     bottom: 5
                  }}
               >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis
                     dataKey="authorName"
                     angle={-0}
                     textAnchor="end"
                     height={25}
                     interval={0}
                  />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                     dataKey="publishedCount"
                     fill="#00C49F"
                     name="Published Blogs"
                  />
                  <Bar dataKey="draftCount" fill="#FFBB28" name="Draft Blogs" />
               </BarChart>
            </ResponsiveContainer>
         </div>

         {/* ... (Existing Simple Cards) ... */}
      </div>
   );
}
