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

export default function AuthorsWithBarCharts({ topAuthorsData }) {
   return (
      <>
         <div
         // className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 col-span-1 md:col-span-2"
         >
            <h3
            // className="text-lg font-medium text-gray-800 dark:text-white mb-4"
            >
               Top Contributors by Number of Posts
            </h3>
            <ResponsiveContainer width="100%" height={350}>
               <BarChart
                  data={topAuthorsData}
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
                     angle={-45}
                     textAnchor="end"
                     height={80}
                     interval={0}
                  />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                     dataKey="blogCount"
                     fill="#8884d8"
                     name="Number of Blogs"
                  />
               </BarChart>
            </ResponsiveContainer>
         </div>
      </>
   );
}
