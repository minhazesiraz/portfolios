import TestimonialsComps from "@/components/intro/testimonials-comps";
import FrequentlyAskedQuestionsComps from "@/components/services/frequently-asked-questions-comps";
import ServicesComps from "@/components/services/services-comps";

export const metadata = {
   title: "Services | Minhaz E Siraz",
   description:
      "Data Analyst | Transforming Data into Actionable Insights | Power BI · Excel · Python | Driving Business Growth with Analytics"
};

export default function Services() {
   return (
      <>
         <div className="py-6 lg:py-10">
            <ServicesComps />
            <TestimonialsComps />
            <FrequentlyAskedQuestionsComps />
         </div>
      </>
   );
}
