import TestimonialsComps from "@/components/intro/testimonials-comps";
import FrequentlyAskedQuestionsComps from "@/components/services/frequently-asked-questions-comps";
import ServicesComps from "@/components/services/services-comps";

export const metadata = {
   title: "Services | Minhaz E Siraz",
   description:
      "Offering UI/UX design, full-stack web development, and end-to-end data analytics. Crafting brands, building digital futures, and delivering modern, impactful experiences with design, technology, and data."
};

export default function Services() {
   return (
      <>
         <div className="py-6 lg:py-10">
            <ServicesComps />
            <div className="mt-4 mb-12 lg:mt-8 lg:mb-16">
               <TestimonialsComps />
            </div>
            <div>
               <FrequentlyAskedQuestionsComps />
            </div>
         </div>
      </>
   );
}
