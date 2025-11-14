import PricingCards from "@/components/PricingCards";

const pricing_plans = [
   {
      type: "Ongoing",
      tagline: "Continuous care tailored to your business growth.",
      fee: 632.66,
      basis: "per month",
      features: [
         "Ongoing full-stack services covering sketches, frontend, backend, environment setup, and monthly maintenance.",
         "Unlimited sketch revisions, feature updates, and iteration cycles tailored to evolving business needs.",
         "High-performance, scalable architecture with built-in SEO, runtime performance monitoring, and security improvements.",
         "Business-specific dashboards with role-based access and workflow-specific tools.",
         "User-centered UI/UX sketches, wireframes, prototypes, and user testing for stronger results.",
         "Weekly strategy calls to review progress, align on goals, and adapt to business shifts.",
         "Priority troubleshooting, monitoring, and performance audits for a worry-free, ongoing web presence."
      ],
      isPopular: false,
      cta: "Schedule a Meeting"
   },
   {
      type: "One-Off",
      tagline: "Your ideas, built into a site — start to finish.",
      fee: 1265.31,
      basis: "forever",
      features: [
         "Includes up to 6 professionally sketched, on-brand pages tailored to your business goals.",
         "Completely responsive layout ensures seamless experience across desktops, tablets, and mobile devices.",
         "Thoughtful, user-centered sketches paired with a friendly interface for effortless browsing.",
         "Integrated payments for secure and seamless online transactions.",
         "SEO-enhanced structure to improve search engine visibility and organic traffic.",
         "Get 30 days of dedicated site care, including maintenance, updates, and performance monitoring.",
         "Crafted for performance, growth, and conversions with code, visuals, and layouts that deliver results."
      ],
      isPopular: true,
      cta: "Schedule a Meeting"
   },
   {
      type: "Clock In",
      tagline: "Pay as you go, no strings attached.",
      fee: 29.1,
      basis: "per hour",
      features: [
         "On-demand help for one-off projects, rapid sketch changes, and engineering needs.",
         "Ideal for resolving issues, making sketch adjustments, or adding small enhancements.",
         "Prompt turnaround for time-sensitive updates, patches, or code improvements.",
         "One-on-one sessions available for strategy, UI feedback, or coding guidance.",
         "Frontend or backend enhancements delivered with expertise, ensuring detail and performance.",
         "Pay only for the exact time used—no extended agreement necessary.",
         "Efficient assistance for emerging needs, whether sketch, code, or environment setups."
      ],
      isPopular: false,
      cta: "Schedule a Meeting"
   }
];

export const metadata = {
   title: "Pricing plans | Minhaz E Siraz",
   description: "Choose the right plan for you."
};

export default function PricingPage() {
   return (
      <>
         <div className="container mx-auto py-14 lg:py-20 px-6">
            <div className="mx-auto max-w-4xl text-center">
               <h2 className="text-base/7 font-semibold text-indigo-600">
                  Pricing
               </h2>
               <p className="mt-2 text-5xl font-semibold tracking-tight text-balance text-gray-800 dark:text-white sm:text-6xl">
                  Choose the right plan for you
               </p>
            </div>
            <p className="mx-auto my-6 max-w-2xl text-center text-lg font-medium text-pretty text-gray-500 dark:text-gray-400 sm:text-xl/8">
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
