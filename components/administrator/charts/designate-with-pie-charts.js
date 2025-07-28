"use client";

import {
   Cell,
   Legend,
   Pie,
   PieChart,
   ResponsiveContainer,
   Tooltip
} from "recharts";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00c49f"];

export default function DesignateWithPieCharts({ stats }) {
   const designateData = Object.entries(stats.users.roles).map(
      ([role, count]) => ({
         name: role.charAt(0).toUpperCase() + role.slice(1),
         value: count
      })
   );

   return (
      <div className="w-full h-64">
         <ResponsiveContainer width="100%" height="100%">
            <PieChart>
               <Pie
                  data={designateData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
               >
                  {designateData.map((entry, index) => (
                     <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                     />
                  ))}
               </Pie>
               <Tooltip />
               <Legend />
            </PieChart>
         </ResponsiveContainer>
      </div>
   );
}
