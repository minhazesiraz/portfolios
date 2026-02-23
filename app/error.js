"use client";
import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
   useEffect(() => {
      fetch("/api/error-log", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
            error: {
               name: error?.name,
               message: error?.message,
               stack: error?.stack
            },
            source: "client"
         })
      });
   }, [error]);

   return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-10">
         <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>

         <button
            onClick={() => reset()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
         >
            Try again
         </button>
      </div>
   );
}

// "use client";
// import { useEffect } from "react";

// export default function GlobalError({ error, reset }) {
//    useEffect(() => {
//       fetch("/api/error-log", {
//          method: "POST",
//          headers: { "Content-Type": "application/json" },
//          body: JSON.stringify({
//             error: {
//                name: error.name,
//                message: error.message,
//                stack: error.stack
//             },
//             source: "client"
//          })
//       });
//    }, [error]);

//    return (
//       <html>
//          <body>
//             <h2>Something went wrong!</h2>
//             <button onClick={() => reset()}>Try again</button>
//          </body>
//       </html>
//    );
// }
