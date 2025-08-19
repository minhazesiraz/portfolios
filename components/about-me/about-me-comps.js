import Image from "next/image";
import Link from "next/link";
// import { FaAws } from "react-icons/fa";
// import {
//    SiDocker,
//    SiExpress,
//    SiGraphql,
//    SiJavascript,
//    SiMongodb,
//    SiNextdotjs,
//    SiNodedotjs,
//    SiPostgresql,
//    SiReact,
//    SiTailwindcss,
//    SiTypescript
// } from "react-icons/si";
import TestimonialsComps from "../intro/testimonials-comps";
import FrequentlyAskedQuestionsComps from "../services/frequently-asked-questions-comps";
import ModernResumeComps from "./modern-resume-comps";
import StatsComps from "./stats-comps";
import TechnologiesIWorkWithComps from "./technologies-i-work-with-comps";

// const skills = [
//    {
//       name: "JavaScript (ES6+)",
//       icon: <SiJavascript />,
//       color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
//    },
//    {
//       name: "TypeScript",
//       icon: <SiTypescript />,
//       color: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
//    },
//    {
//       name: "React.js",
//       icon: <SiReact />,
//       color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900 dark:text-cyan-300"
//    },
//    {
//       name: "Next.js",
//       icon: <SiNextdotjs />,
//       color: "bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-white"
//    },
//    {
//       name: "Node.js",
//       icon: <SiNodedotjs />,
//       color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
//    },
//    {
//       name: "Express.js",
//       icon: <SiExpress />,
//       color: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200"
//    },
//    {
//       name: "MongoDB",
//       icon: <SiMongodb />,
//       color: "bg-green-200 text-green-700 dark:bg-green-800 dark:text-green-300"
//    },
//    {
//       name: "PostgreSQL",
//       icon: <SiPostgresql />,
//       color: "bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-300"
//    },
//    {
//       name: "GraphQL",
//       icon: <SiGraphql />,
//       color: "bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-300"
//    },
//    {
//       name: "Tailwind CSS",
//       icon: <SiTailwindcss />,
//       color: "bg-teal-100 text-teal-600 dark:bg-teal-900 dark:text-teal-300"
//    },
//    {
//       name: "Docker",
//       icon: <SiDocker />,
//       color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
//    },
//    {
//       name: "AWS",
//       icon: <FaAws />,
//       color: "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300"
//    }
// ];

export default function WhoIAmComps() {
   return (
      <>
         <div className="container mx-auto py-14 lg:py-20 space-y-12">
            {/* Hero Section */}
            <section className="text-center px-6">
               <div>
                  <h2
                     // className="text-base/7 font-semibold text-indigo-600"
                     className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white uppercase"
                  >
                     Who I Am?
                  </h2>
                  {/* <p className="mt-2 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl">
                     I’m a Full-Stack Developer delivering reliable, innovative
                     web apps with a strong focus on modern tools and design
                     integration.
                  </p> */}
               </div>
               <div className="flex flex-col items-center my-1.5 space-y-2">
                  {/* Top thin line */}
                  <div className="h-px w-24 rounded-full bg-gray-500 dark:bg-gray-400"></div>

                  {/* Middle thick line */}
                  <div className="h-[2px] w-40 rounded-full bg-gray-700 dark:bg-gray-300"></div>

                  {/* Bottom thin line */}
                  <div className="h-px w-24 rounded-full bg-gray-500 dark:bg-gray-400"></div>
               </div>
            </section>

            {/* Image and Bio */}
            <section className="flex flex-col md:flex-row items-center gap-8 px-6">
               <div className="w-96 h-48 relative overflow-hidden">
                  <Image
                     src="/avatar.png"
                     alt="Minhaz E Siraz"
                     fill
                     className="object-contain"
                  />
               </div>

               <div className="space-y-4">
                  <p
                     // className="text-lg font-medium text-pretty text-gray-600 sm:text-xl/8"
                     className="text-gray-500 dark:text-gray-300 text-xl tracking-tight"
                  >
                     I’m{" "}
                     <span className="text-blue-500 font-semibold">
                        Minhaz E Siraz
                     </span>{" "}
                     — a{" "}
                     <span className="font-semibold">Full-Stack Developer</span>{" "}
                     delivering reliable, innovative web apps with a strong
                     focus on modern tools and design integration.
                  </p>
                  <h3
                     // className="my-3 text-2xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl"
                     className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white"
                  >
                     Behind the Scenes
                  </h3>
                  <p
                     // className="text-lg font-medium text-pretty text-gray-600 sm:text-xl/8"
                     className="text-gray-500 dark:text-gray-300 text-xl"
                  >
                     Since 2020, I have been dedicated to mastering the art of
                     merging design and functionality through development. Over
                     the years, I’ve built everything from dynamic blogs to
                     scalable SaaS platforms using{" "}
                     <span className="font-semibold text-blue-500">
                        React.js
                     </span>
                     ,{" "}
                     <span className="font-semibold text-blue-500">
                        Next.js
                     </span>
                     ,{" "}
                     <span className="font-semibold text-blue-500">
                        Express.js
                     </span>
                     ,{" "}
                     <span className="font-semibold text-blue-500">
                        Node.js
                     </span>{" "}
                     and{" "}
                     <span className="font-semibold text-blue-500">
                        MongoDB
                     </span>
                     —always prioritizing performance, usability, and clean
                     code.
                  </p>
               </div>
            </section>
            <StatsComps />

            {/* Skills / Tech Stack */}
            {/* <section className="px-6">
               <h2
                  //  className="text-xl font-semibold mb-4"
                  className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white mb-6"
               >
                  Technologies I Work With
               </h2>
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center text-sm font-medium">
                  {skills.map((skill) => (
                     <div
                        key={skill.name}
                        className={`py-3 px-4 rounded-md shadow-sm hover:shadow-md transition flex items-center justify-center gap-2 ${skill.color}`}
                     >
                        <span className="text-2xl">{skill.icon}</span>
                        <span>{skill.name}</span>
                     </div>
                  ))}
               </div>
            </section> */}
            <TechnologiesIWorkWithComps />

            {/* Fun Facts */}
            {/* <section>
               <h2 className="text-2xl font-semibold mb-4">Quick Facts</h2>
               <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>🧠 Self-taught developer</li>
                  <li>🚀 Love building side projects</li>
                  <li>🎵 Music + coding = perfect combo</li>
                  <li>🌍 Based in Bangladesh</li>
               </ul>
            </section> */}

            {/* CTA / Resume */}
            <section className="text-center">
               {/* <button className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition cursor-pointer">
               Download My Resume
            </button> */}
               <ModernResumeComps
                  fileUrl="/Minhaz-E-Siraz-Resume.pdf"
                  fileName="Minhaz-E-Siraz-Resume.pdf"
               />
            </section>
            <div>
               <div className="mb-8">
                  <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-900 dark:text-gray-100 uppercase">
                     I Worked With
                  </h2>
                  <div className="flex flex-col items-center my-1.5 space-y-2">
                     {/* Top thin line */}
                     <div className="h-px w-24 md:w-32 lg:w-40 rounded-full bg-gray-500 dark:bg-gray-400"></div>

                     {/* Middle thick line */}
                     <div className="h-[2px] w-40 md:w-56 lg:w-64 rounded-full bg-gray-700 dark:bg-gray-300"></div>

                     {/* Bottom thin line */}
                     <div className="h-px w-24 md:w-32 lg:w-40 rounded-full bg-gray-500 dark:bg-gray-400"></div>
                  </div>
               </div>
               <TestimonialsComps />
            </div>
            <div>
               <div className="mb-8">
                  <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-900 dark:text-gray-100 uppercase">
                     Have any questions?
                  </h2>
                  <div className="flex flex-col items-center my-1.5 space-y-2">
                     {/* Top thin line */}
                     <div className="h-px w-24 md:w-32 lg:w-40 rounded-full bg-gray-500 dark:bg-gray-400"></div>

                     {/* Middle thick line */}
                     <div className="h-[2px] w-40 md:w-56 lg:w-72 rounded-full bg-gray-700 dark:bg-gray-300"></div>

                     {/* Bottom thin line */}
                     <div className="h-px w-24 md:w-32 lg:w-40 rounded-full bg-gray-500 dark:bg-gray-400"></div>
                  </div>
               </div>
               <FrequentlyAskedQuestionsComps />
            </div>
            <section className="py-16">
               <div className="container mx-auto px-6 max-w-4xl text-center space-y-6">
                  {/* Section Title */}
                  {/* <h2 className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white mb-6">
                     Let’s Transform Ideas Into Reality
                  </h2> */}
                  <div className="mb-8">
                     <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-900 dark:text-gray-100 uppercase">
                        Turning Ideas Into Code
                     </h2>
                     <div className="flex flex-col items-center my-1.5 space-y-2">
                        {/* Top thin line */}
                        <div className="h-px w-24 md:w-32 lg:w-40 rounded-full bg-gray-500 dark:bg-gray-400"></div>

                        {/* Middle thick line */}
                        <div className="h-[2px] w-40 md:w-56 lg:w-72 rounded-full bg-gray-700 dark:bg-gray-300"></div>

                        {/* Bottom thin line */}
                        <div className="h-px w-24 md:w-32 lg:w-40 rounded-full bg-gray-500 dark:bg-gray-400"></div>
                     </div>
                  </div>

                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
                     I’m always excited to dive into new projects and
                     challenges. The more details you share, the better prepared
                     I’ll be to make our first discussion valuable.
                  </p>
                  <div className="flex justify-center gap-2 mt-6">
                     <Link
                        href="/hire-me"
                        className="inline-block px-4 py-2 text-white font-medium border border-blue-600 rounded-md hover:bg-blue-600 transition-colors duration-300 shadow-lg"
                     >
                        Schedule a Meeting
                     </Link>
                     <Link
                        href="/services"
                        className="px-8 py-2 text-blue-500 hover:text-blue-600 font-medium rounded-md transition-colors duration-300 shadow-lg hidden md:inline-block"
                     >
                        Learn more →
                     </Link>
                  </div>
               </div>
            </section>
         </div>
      </>
   );
}
