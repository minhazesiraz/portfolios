import { NextResponse } from "next/server";
import { sendErrorToTelegram } from "./telegramlog-utils";
// import { sendErrorToTelegram } from "./telelog";

export function withErrorLogging(handler, source = "api") {
   return async (req) => {
      try {
         return await handler(req);
      } catch (e) {
         await sendErrorToTelegram(e, {
            source,
            requestId: req.headers.get("x-request-id"),
            method: req.method,
            url: req.nextUrl?.pathname || ""
         });
         return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
         );
      }
   };
}
