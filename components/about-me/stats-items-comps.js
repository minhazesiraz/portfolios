"use client";

import { useEffect, useState } from "react";

/**
 * A custom hook to animate a number from 0 to a target value.
 * @param {number} targetValue - The final value for the count.
 * @param {boolean} inView - A boolean indicating if the component is in the viewport.
 * @param {number} duration - The duration of the animation in milliseconds.
 * @returns {number} The current count.
 */
const useCountUp = (targetValue, inView, duration = 2000) => {
   const [count, setCount] = useState(0);

   useEffect(() => {
      if (!inView) {
         setCount(0); // Reset the count when out of view
         return;
      }

      let startTimestamp = null;
      const step = (timestamp) => {
         if (!startTimestamp) startTimestamp = timestamp;
         const progress = timestamp - startTimestamp;
         const newCount = Math.min(
            Math.floor((progress / duration) * targetValue),
            targetValue
         );
         setCount(newCount);
         if (progress < duration) {
            window.requestAnimationFrame(step);
         }
      };

      window.requestAnimationFrame(step);
   }, [inView, targetValue, duration]);

   return count;
};

export default function StatItemsComps({ stat, inView }) {
   // CORRECT: The useCountUp hook is now called at the top level of this component.
   const animatedCount = useCountUp(stat.value, inView);

   return (
      <div className="space-y-2 flex gap-3 items-center justify-center p-3 rounded-lg shadow-lg border border-gray-400 dark:border-gray-700">
         <span className="text-6xl md:text-7xl font-bold text-violet-600 dark:text-violet-500">
            {animatedCount}
            {stat.suffix}
         </span>
         {/* This will correctly render the JSX element passed as the label */}
         <p className="text-lg font-medium text-gray-600 dark:text-gray-400">
            {stat.label}
         </p>
      </div>
   );
}
