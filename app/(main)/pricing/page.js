import PricingCards from "@/components/PricingCards";

const pricing_plans = [
   {
      type: "Full-Time",
      tagline: "Dedicated service for full months",
      fee: 735.18,
      basis: "month",
      features: [
         "Complete eCommerce development",
         "Unlimited design & content updates",
         "Custom admin dashboard with role control",
         "Advanced SEO & speed optimization",
         "Weekly strategy and progress meetings",
         "Dedicated priority support",
         "Dedicated priority support",
         "Ongoing performance monitoring"
      ],
      isPopular: false,
      cta: "Let's Talk"
   },
   {
      type: "Project-Based",
      tagline: "One-time complete delivery within timeline",
      fee: 1470.36,
      basis: "project",
      features: [
         "Custom website (up to 6 pages)",
         "Product upload (up to 20 products)",
         "Payment gateway integration",
         "Responsive UI/UX design",
         "SEO-ready setup",
         "1 month post-delivery support"
      ],
      isPopular: true,
      cta: "Get Started"
   },
   {
      type: "Hourly",
      tagline: "Ideal for small tasks or consultations",
      fee: 33.81,
      basis: "hour",
      features: [
         "Bug fixing",
         "Consultation or code review",
         "Small frontend/backend features",
         "Responsive tweaks",
         "Urgent tasks or emergency fixes"
      ],
      isPopular: false,
      cta: "Book Now"
   }
];

export default function PricingPage() {
   return (
      <>
         <div className="container mx-auto py-12 lg:py-20 px-6">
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
               // className="lg:max-md-full mx-auto max-w-sm overflow-hidden rounded bg-white text-slate-500 shadow-lg shadow-slate-200"
               className="flex flex-wrap justify-center gap-6"
            >
               {pricing_plans.map((plan, i) => (
                  //  <div key={i} className="w-full sm:w-72 md:w-80 lg:w-96">
                  <PricingCards
                     key={i}
                     i={i}
                     type={plan.type}
                     tagline={plan.tagline}
                     fee={plan.fee}
                     basis={plan.basis}
                     features={plan.features}
                     isPopular={plan.isPopular}
                     cta={plan.cta}
                  />
                  //  </div>
               ))}
            </div>
         </div>
      </>
   );
}
