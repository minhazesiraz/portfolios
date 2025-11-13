import PricingCards from "@/components/PricingCards";

const pricing_plans = [
   {
      type: "Ongoing",
      tagline: "Continuous that evolves with your business.",
      fee: 735.18,
      basis: "per month",
      features: [
         "Ongoing full-stack support covering design, frontend, backend, deployment, and maintenance every month.",
         "Unlimited design changes, feature updates, and iteration cycles tailored to evolving business needs.",
         "High-performance, scalable architecture with built-in SEO, speed, and security improvements.",
         "Business-specific admin dashboards with role-based access and workflow-specific tools.",
         "User-centered UI/UX design with wireframes, prototypes, and real-user testing for better engagement.",
         "Weekly strategy calls to review progress, align on goals, and adapt to business shifts.",
         "Priority bug fixing, monitoring, and performance audits for a worry-free, ongoing digital presence."
      ],
      isPopular: false,
      cta: "Schedule a Meeting"
   },
   {
      type: "One-Off",
      tagline: "Complete websites, delivered on time.",
      fee: 1470.36,
      basis: "forever",
      features: [
         "Includes up to 6 professionally designed, brand-consistent pages tailored to your business goals.",
         "Completely responsive layout ensures seamless experience across desktops, tablets, and mobile devices.",
         "User-friendly interface and clean UX design for better navigation and engagement.",
         "Integrated payment gateway to support secure and easy online transactions.",
         "SEO-enhanced structure to improve search engine visibility and organic traffic.",
         "One-month post-launch support for fixes, minor updates, and performance monitoring.",
         "Built for speed and conversions using performance-focused code, visuals, and layout structure."
      ],
      isPopular: true,
      cta: "Schedule a Meeting"
   },
   {
      type: "Clock In",
      tagline: "Pay as you go, no strings attached.",
      fee: 33.81,
      basis: "per hour",
      features: [
         "Perfect for one-off tasks, design tweaks, or urgent engineering help on demand.",
         "Ideal for bug fixing, layout adjustments, or adding small new features.",
         "Prompt turnaround for time-sensitive updates, patches, or code improvements.",
         "One-on-one sessions available for strategy, UI feedback, or coding guidance.",
         "Frontend or backend enhancements delivered with attention to detail and performance.",
         "Pay only for the exact time used—no extended agreement necessary.",
         "Efficient support for emerging needs, whether design, code, or quick deployments."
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
