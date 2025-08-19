import Image from "next/image";
import ModernResumeComps from "./modern-resume-comps";

export default function WhoIAmComps() {
   return (
      <>
         <div className="container mx-auto px-6 py-14 lg:py-20 space-y-12">
            {/* Hero Section */}
            <section className="text-center">
               <div className="mx-auto max-w-6xl text-center">
                  <h2 className="text-base/7 font-semibold text-indigo-600">
                     Who I Am?
                  </h2>
                  {/* <p className="mt-2 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl">
                     I’m a Full-Stack Developer delivering reliable, innovative
                     web apps with a strong focus on modern tools and design
                     integration.
                  </p> */}
               </div>
            </section>

            {/* Image and Bio */}
            <section className="flex flex-col md:flex-row items-center gap-8">
               <div className="w-96 h-48 relative overflow-hidden">
                  <Image
                     src="/avatar.png"
                     alt="Minhaz E Siraz"
                     fill
                     className="object-contain"
                  />
               </div>

               <div>
                  <p className="mt-6 text-lg font-medium text-pretty text-gray-600 sm:text-xl/8">
                     I’m a Full-Stack Developer delivering reliable, innovative
                     web apps with a strong focus on modern tools and design
                     integration.
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl">
                     Behind the Scenes
                  </h3>
                  <p className="mt-6 text-lg font-medium text-pretty text-gray-600 sm:text-xl/8">
                     Since 2020, I have been dedicated to mastering the art of
                     merging design and functionality through development. Over
                     the years, I’ve built everything from dynamic blogs to
                     scalable SaaS platforms using React, Next.js, Express.js,
                     Node.js, and MongoDB—always prioritizing performance,
                     usability, and clean code.
                  </p>
               </div>
            </section>

            {/* Skills / Tech Stack */}
            <section>
               <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-center text-sm font-medium text-gray-800 dark:text-gray-200">
                  {[
                     "React",
                     "Next.js",
                     "Tailwind CSS",
                     "JavaScript",
                     "TypeScript",
                     "Node.js",
                     "MongoDB",
                     "Git"
                  ].map((skill) => (
                     <div
                        key={skill}
                        className="bg-gray-100 dark:bg-gray-800 py-2 px-3 rounded-lg shadow-sm hover:shadow-md transition"
                     >
                        {skill}
                     </div>
                  ))}
               </div>
            </section>

            {/* Fun Facts */}
            <section>
               <h2 className="text-2xl font-semibold mb-4">Quick Facts</h2>
               <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>🧠 Self-taught developer</li>
                  <li>🚀 Love building side projects</li>
                  <li>🎵 Music + coding = perfect combo</li>
                  <li>🌍 Based in Bangladesh</li>
               </ul>
            </section>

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
         </div>
      </>
   );
}
