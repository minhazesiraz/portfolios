"use client";

import {
   CartesianGrid,
   Legend,
   Line,
   LineChart,
   ResponsiveContainer,
   Tooltip,
   XAxis,
   YAxis
} from "recharts";

export default function BlogsWithLineCharts({ monthlyBlogsData }) {
   return (
      <>
         <div
         //  className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 col-span-full"
         >
            <h3
            // className="text-lg font-medium text-gray-800 dark:text-white mb-4"
            >
               Blogs Published Each Month – Current Year
            </h3>
            <ResponsiveContainer width="100%" height={400}>
               <LineChart
                  data={monthlyBlogsData}
                  margin={{
                     top: 5,
                     right: 30,
                     left: 20,
                     bottom: 5
                  }}
               >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="monthName" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                     type="monotone"
                     dataKey="count"
                     stroke="#82ca9d"
                     name="Posts"
                     activeDot={{ r: 8 }}
                  />
               </LineChart>
            </ResponsiveContainer>
         </div>
      </>
   );
}
