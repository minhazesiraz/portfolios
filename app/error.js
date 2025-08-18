"use client";
import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
   useEffect(() => {
      fetch("/api/error-log", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
            error: {
               name: error.name,
               message: error.message,
               stack: error.stack
            },
            source: "client"
         })
      });
   }, [error]);

   return (
      <html>
         <body>
            <h2>Something went wrong!</h2>
            <button onClick={() => reset()}>Try again</button>
         </body>
      </html>
   );
}
