import ContactDetails from "@/components/connect-with-me/ContactDetails";
import ReachOut from "@/components/connect-with-me/ReachOut";

export const metadata = {
   title: "Contact Minhaz E Siraz | MERN Stack Developer & Data Analyst",
   description:
      "Connect with Minhaz E Siraz — an experienced MERN Stack Developer and Data Analyst skilled in React, Node.js, Power BI, and Python. Let’s build something impactful together."
};

export default function ConnectWithMePage() {
   return (
      <>
         <section
            aria-label="Contact Section"
            // className="min-h-screen flex flex-col justify-center lg:flex-row lg:items-center"
            className="py-12 lg:py-20 flex flex-col justify-center lg:flex-row lg:items-center"
         >
            <div
               // className="container p-6 m-auto"
               className="p-6 m-auto"
            >
               <h2 className="my-6 text-2xl text-center font-semibold bg-slate-100 dark:bg-slate-800 py-2 rounded">
                  Let’s Collaborate
               </h2>
               <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                  <div
                     className="col-span-4 lg:col-span-5 border-b border-slate-700 pr-0 lg:pr-6 lg:border-b-0 lg:border-r"
                     //  className="col-span-4 lg:col-span-5 border-b border-slate-700 pr-6 lg:border-b-0 lg:border-r lg:border-slate-700 lg:pr-6"
                  >
                     <ContactDetails />
                  </div>
                  <div className="col-span-4 lg:col-span-7">
                     <ReachOut />
                  </div>
               </div>
            </div>
         </section>
      </>
   );
}
