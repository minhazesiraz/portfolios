import Communicate from "@/components/hire-me/Communicate";
import Inform from "@/components/hire-me/Inform";

export const metadata = {
   title: "Contact Minhaz E Siraz | MERN Stack Developer & Data Analyst",
   description:
      "Connect with Minhaz E Siraz — an experienced MERN Stack Developer and Data Analyst skilled in React, Node.js, Power BI, and Python. Let’s build something impactful together."
};

export default function HireMePage() {
   return (
      <>
         <section className="py-12 lg:py-20 p-6">
            <div className="mx-auto max-w-4xl text-center">
               <h2 className="text-base/7 font-semibold text-indigo-600">
                  Pricing
               </h2>
               <p className="mt-2 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-6xl">
                  Choose the right plan for you
               </p>
            </div>
            <p className="mx-auto my-6 max-w-2xl text-center text-lg font-medium text-pretty text-gray-600 sm:text-xl/8">
               Choose an affordable plan that’s packed with the best features
               for engaging your audience, creating customer loyalty, and
               driving sales.
            </p>
            <div
               aria-label="Contact Section"
               // className="min-h-screen flex flex-col justify-center lg:flex-row lg:items-center"
               className="flex flex-col justify-center lg:flex-row lg:items-center"
            >
               <div
                  // className="container p-6 m-auto"
                  className="m-auto"
               >
                  {/* <h2 className="my-6 text-2xl text-center font-semibold bg-slate-100 dark:bg-slate-800 py-2 rounded">
                  Let’s Collaborate
               </h2> */}

                  {/* <div className="relative flex items-center py-6"> */}
                  {/* <div className="flex-grow border-t border-gray-300" /> */}
                  {/* <span className="pr-3 text-xl">
                        Let&apos;s Collaborate
                     </span>
                     <div className="flex-grow border-t border-t-gray-200 dark:border-t-gray-600" />
                  </div> */}

                  <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                     <div
                        className="col-span-4 lg:col-span-5 border-b border-gray-200 dark:border-gray-600 pr-0 lg:pr-6 lg:border-b-0 lg:border-r"
                        //  className="col-span-4 lg:col-span-5 border-b border-slate-700 pr-6 lg:border-b-0 lg:border-r lg:border-slate-700 lg:pr-6"
                     >
                        <Inform />
                     </div>
                     <div className="col-span-4 lg:col-span-7">
                        <Communicate />
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </>
   );
}
