import HerosComps from "@/components/intro/heros-comps";
import TestimonialsComps from "@/components/intro/testimonials-comps";
import ThreeWorksComps from "@/components/intro/three-works-comps";
import { getLatestThreeWorks } from "../queries/works-qrs";

export const metadata = {
   title: "Intro | Minhaz E Siraz",
   description:
      "Data Analyst | Transforming Data into Actionable Insights | Power BI · Excel · Python | Driving Business Growth with Analytics"
};

export default async function Intro() {
   const threeWorks = await getLatestThreeWorks();

   return (
      <>
         <HerosComps />
         <div className="container mx-auto">
            <div className="flex flex-col gap-12 my-12">
               {/* Featured work */}
               {threeWorks.length > 0 && <ThreeWorksComps works={threeWorks} />}
               {/* Testimonials */}
               {/* Blogs */}
               <TestimonialsComps />
            </div>
         </div>
      </>
   );
}
