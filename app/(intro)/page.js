import FourBlogsComps from "@/components/intro/four-blogs-comps";
import HerosComps from "@/components/intro/heros-comps";
import ThreeWorksComps from "@/components/intro/three-works-comps";
import TwoTestimonialsComps from "@/components/intro/two-testimonials-comps";
import { getLatestThreeBlogs } from "../queries/blogs-qrs";
import { getLatestThreeWorks } from "../queries/works-qrs";

export const metadata = {
   title: "Introducing | Minhaz E Siraz",
   description:
      "Data Analyst | Transforming Data into Actionable Insights | Power BI · Excel · Python | Driving Business Growth with Analytics"
};

export default async function Intro() {
   const threeWorks = await getLatestThreeWorks();
   const threeBlogs = await getLatestThreeBlogs();

   return (
      <>
         <HerosComps />
         <div className="container mx-auto">
            <div className="flex flex-col gap-12 mb-12 lg:my-12">
               {/* Featured work */}
               {threeWorks.length > 0 && <ThreeWorksComps works={threeWorks} />}
               {/* Testimonials */}
               {/* Blogs */}
               {/* <TestimonialsComps /> */}
               <TwoTestimonialsComps />
               {threeBlogs.length > 0 && <FourBlogsComps blogs={threeBlogs} />}
            </div>
         </div>
      </>
   );
}
