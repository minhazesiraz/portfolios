// app/about/page.tsx or components/AboutPage.tsx
import Image from "next/image";

export default function AboutPage() {
   return (
      <div className="container mx-auto px-6 py-12 space-y-12">
         {/* Hero Section */}
         <section className="text-center">
            <h1 className="text-4xl font-bold mb-4">👋 Who I Am</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
               I&apos;m{" "}
               <span className="font-semibold text-blue-600">
                  Minhaz E Siraz
               </span>
               , a full stack developer passionate about building fast,
               user-friendly applications that solve real problems.
            </p>
         </section>

         {/* Image and Bio */}
         <section className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-40 h-40 relative rounded-full overflow-hidden border-4 border-blue-500">
               <Image
                  src="https://merakiui.com/images/components/Catalogue-pana.svg" // Replace with your image path
                  alt="Minhaz E Siraz"
                  fill
                  className="object-cover"
               />
            </div>

            <div>
               <h2 className="text-2xl font-semibold mb-2">My Story</h2>
               <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  I began my journey into web development in [Your Start Year],
                  driven by a love for creativity and logic. Over the years,
                  I&apos;ve worked with tools like{" "}
                  <strong>React, Next.js, Node.js</strong>, and{" "}
                  <strong>MongoDB</strong> to build everything from blog
                  platforms to full-stack SaaS apps.
                  <br />
                  <br />
                  I’m always learning, improving, and building.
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
            <a
               href="/resume.pdf"
               target="_blank"
               rel="noopener noreferrer"
               className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
            >
               Download My Resume
            </a>
         </section>
      </div>
   );
}
