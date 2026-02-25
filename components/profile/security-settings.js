export default function SecuritySettings() {
   return (
      <div className="animate-in fade-in duration-300">
         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Security Settings
         </h3>
         <div className="space-y-5 max-w-md">
            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Existing password
               </label>
               <input
                  type="password"
                  placeholder="•••••••"
                  className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Create a password
               </label>
               <input
                  type="password"
                  placeholder="•••••••"
                  className="w-full px-4 py-2.5 bg-white/50 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
               />
            </div>
         </div>
         <div className="mt-8">
            <button
               // className="bg-gray-900/90 dark:bg-white/90 text-white dark:text-gray-900 px-8 py-3 rounded-md font-medium hover:bg-gray-800 dark:hover:bg-gray-100 shadow-lg border border-gray-700/50 dark:border-gray-200/50 transition-all active:scale-95"
               className="bg-blue-600/90 hover:bg-blue-700/90 text-white px-8 py-3 rounded-md font-medium shadow-lg shadow-blue-500/30 border border-blue-500/50 transition-all active:scale-95"
            >
               {/* Update Password */}
               Password Change
            </button>
         </div>
      </div>
   );
}
