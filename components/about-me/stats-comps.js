"use client";

import { useEffect, useRef, useState } from "react";
import StatItemsComps from "./stats-items-comps";

// Data for the stats section
const statsData = [
   {
      value: 82,
      suffix: "+",
      // Use a JSX fragment to group the text and the <br/> tag
      label: (
         <>
            Projects <br /> Delivered
         </>
      )
   },
   {
      value: 45,
      suffix: "+",
      label: (
         <>
            Happy <br /> Clients
         </>
      )
   },
   {
      value: 13,
      label: (
         <>
            Year of <br /> Experience
         </>
      ),
      suffix: "+"
   },
   {
      value: 95,
      label: (
         <>
            Repeat <br /> Business
         </>
      ),
      suffix: "%"
   }
];

export default function StatsComps() {
   const [inView, setInView] = useState(false);
   const sectionRef = useRef(null);

   useEffect(() => {
      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) {
               setInView(true);
            } else {
               setInView(false);
            }
         },
         {
            threshold: 0.5
         }
      );

      const currentSection = sectionRef.current;
      if (currentSection) {
         observer.observe(currentSection);
      }

      return () => {
         if (currentSection) {
            observer.unobserve(currentSection);
         }
      };
   }, []);

   return (
      <section ref={sectionRef} className="px-6">
         <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {/* CORRECT: We are now mapping and rendering the StatItem component */}
            {statsData.map((stat, index) => (
               <StatItemsComps key={index} stat={stat} inView={inView} />
            ))}
         </div>
      </section>
   );
}
