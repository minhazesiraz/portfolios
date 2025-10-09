import HerosComps from "@/components/intro/heros-comps";
import TestimonialsComps from "@/components/intro/testimonials-comps";

export const metadata = {
   title: "Intro | Minhaz E Siraz",
   description:
      "Data Analyst | Transforming Data into Actionable Insights | Power BI · Excel · Python | Driving Business Growth with Analytics"
};

export default function Intro() {
   return (
      <>
         <HerosComps />
         <div className="container mx-auto">
            <div className="py-10 lg:py-20">
               <TestimonialsComps />
            </div>
         </div>
      </>
   );
}
