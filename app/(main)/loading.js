export default function Loading() {
   return (
      <div className="flex items-center justify-center min-h-screen">
         {/* bg-white dark:bg-gray-900 */}
         <div className="flex space-x-2">
            {/*
          Using the arbitrary value syntax `[animation-delay:-0.15s]`
          is a modern Tailwind approach that works out of the box
          without needing custom CSS.
        */}
            <div className="w-4 h-4 rounded-full bg-blue-500 dark:bg-blue-400 animate-pulse"></div>
            <div className="w-4 h-4 rounded-full bg-blue-500 dark:bg-blue-400 animate-pulse [animation-delay:-0.15s]"></div>
            <div className="w-4 h-4 rounded-full bg-blue-500 dark:bg-blue-400 animate-pulse [animation-delay:-0.3s]"></div>
         </div>
      </div>
   );
}
