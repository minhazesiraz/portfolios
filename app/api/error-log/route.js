// import { sendErrorToTelegram } from "@/utils/telegramlog-utils";
// import { NextResponse } from "next/server";
// // import { sendErrorToTelegram } from "@/lib/telelog";

// export const runtime = "nodejs";

// export async function POST(req) {
//    try {
//       const body = await req.json().catch(() => ({}));
//       const err = body?.error || "Unknown error";
//       const source = body?.source || "api";

//       const ua = req.headers.get("user-agent");
//       const method = req.method;
//       const url = req.nextUrl?.pathname || "";
//       const requestId = req.headers.get("x-request-id");

//       await sendErrorToTelegram(err, {
//          source,
//          requestId,
//          userAgent: ua,
//          method,
//          url,
//          extra: body?.extra
//       });

//       return NextResponse.json({ ok: true });
//    } catch (e) {
//       await sendErrorToTelegram(e, { source: "api" });
//       return NextResponse.json({ ok: false }, { status: 500 });
//    }
// }

import { auth } from "@/auth"; // 🔴 আপনার NextAuth ইমপোর্ট করুন
import { sendErrorToTelegram } from "@/utils/telegramlog-utils";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req) {
   try {
      // Body থেকে ডাটা পার্স করা
      const body = await req.json().catch(() => ({}));

      const err = body?.error || "Unknown error";
      const source = body?.source || "client-side"; // সাধারণত ক্লায়েন্ট সাইড থেকেই এটি কল হবে

      // 🔴 FIX: Body থেকে আসল URL এবং Method নেওয়া (যদি না থাকে, তবে ফলব্যাক)
      const url = body?.url || req.nextUrl?.pathname || "UNKNOWN_URL";
      const originalMethod = body?.method || "UNKNOWN_METHOD";
      const extraInfo = body?.extra || "";

      // Headers থেকে ডাটা নেওয়া
      const ua = req.headers.get("user-agent") || "Unknown Browser";
      const requestId = req.headers.get("x-request-id") || "N/A";

      // 🔴 NEW: কোন ইউজার এররটি ফেস করেছে তা বের করা
      const session = await auth();
      const userEmail = session?.user?.email || "Guest/Unauthenticated";

      // টেলিগ্রামে পাঠানো
      await sendErrorToTelegram(err, {
         source,
         requestId,
         userAgent: ua,
         method: originalMethod, // আসল মেথড
         url, // আসল ইউআরএল যেখানে এরর হয়েছে
         user: userEmail, // ইউজারের ইমেইল
         extra: extraInfo
      });

      return NextResponse.json({ ok: true });
   } catch (e) {
      // যদি এই API নিজেই ক্র্যাশ করে!
      await sendErrorToTelegram(e.message || "Logger API Crashed", {
         source: "api-route-crash",
         url: req.nextUrl?.pathname
      });
      return NextResponse.json(
         { ok: false, error: "Failed to log error" },
         { status: 500 }
      );
   }
}
