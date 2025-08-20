import { IoCheckmarkCircleOutline } from "react-icons/io5";
import ModernResumeComps from "./modern-resume-comps";

const skills = [
   // Engineering
   {
      name: "React.js • Next.js",
      category: "Engineering",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "Node.js • Express.js",
      category: "Engineering",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "MongoDB",
      category: "Engineering",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "REST APIs & GraphQL",
      category: "Engineering",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "TypeScript (Typed JavaScript)",
      category: "Engineering",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "Tailwind CSS • Responsive UI",
      category: "Engineering",
      icon: <IoCheckmarkCircleOutline />
   },

   // Data & Analytics
   {
      name: "Python (Pandas • NumPy)",
      category: "Data & Analytics",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "MS Power BI",
      category: "Data & Analytics",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "Google Sheets • MS Excel",
      category: "Data & Analytics",
      icon: <IoCheckmarkCircleOutline />
   },

   // Built With
   {
      name: "Git & GitHub",
      category: "Built With",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "Docker",
      category: "Built With",
      icon: <IoCheckmarkCircleOutline />
   },
   {
      name: "Vercel • Firebase • Google Cloud",
      category: "Built With",
      icon: <IoCheckmarkCircleOutline />
   }
];

export default function TechnologiesIWorkWithComps() {
   const categories = ["Engineering", "Data & Analytics", "Built With"];

   return (
      <section className="py-12 px-6">
         <div className="mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-900 dark:text-gray-100 uppercase">
               Crafting With
            </h2>
            <div className="flex flex-col items-center my-1.5 space-y-2">
               {/* Top thin line */}
               <div className="h-px w-24 rounded-full bg-gray-500 dark:bg-gray-400"></div>

               {/* Middle thick line */}
               <div className="h-[2px] w-40 rounded-full bg-gray-700 dark:bg-gray-300"></div>

               {/* Bottom thin line */}
               <div className="h-px w-24 rounded-full bg-gray-500 dark:bg-gray-400"></div>
            </div>
         </div>

         <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-3">
            {categories.map((category) => (
               <div key={category}>
                  <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
                     {category}
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                     {skills
                        .filter((skill) => skill.category === category)
                        .map((skill) => (
                           <div
                              key={skill.name}
                              className="flex items-center gap-3 px-3 py-1.5 border border-gray-400 dark:border-gray-700 rounded-md shadow hover:shadow-lg transition uppercase"
                           >
                              <span className="text-2xl text-blue-500">
                                 {skill.icon}
                              </span>
                              <span className="font-medium text-gray-800 dark:text-gray-100">
                                 {skill.name}
                              </span>
                           </div>
                        ))}
                  </div>
               </div>
            ))}
         </div>
         {/* CTA / Resume */}
         {/* <section className="text-center"> */}
         {/* <button className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition cursor-pointer">
               Download My Resume
            </button> */}
         <ModernResumeComps
            fileUrl="/Minhaz-E-Siraz-Resume.pdf"
            fileName="Minhaz-E-Siraz-Resume.pdf"
         />
         {/* </section> */}
      </section>
   );
}
