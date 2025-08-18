// app/api/test/route.js
// import { withErrorLogging } from "@/lib/withErrorLogging";

import { withErrorLogging } from "@/utils/with-error-logging-utils";

async function handler(req) {
   if (Math.random() < 0.5) throw new Error("Random Test Error");
   return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" }
   });
}

export const GET = withErrorLogging(handler, "api");
