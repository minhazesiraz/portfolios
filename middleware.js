// import { NextResponse } from "next/server";
// import {
//    ADMIN_ROUTES,
//    AWAITING_CONFIRMATION_ROUTES,
//    EDITOR_ROUTES,
//    PUBLIC_ROUTES,
//    SUBSCRIBER_ROUTES,
//    VERIFIED_ROUTES
// } from "./utils/routes";

// const { default: NextAuth } = require("next-auth");
// const { auth_config } = require("./auth.config");

// const { auth } = NextAuth(auth_config);

// export default auth((req) => {
//    const { nextUrl, auth } = req;
//    const pathname = nextUrl.pathname;

//    const user = auth?.user;
//    const role = user?.role;
//    const isVerified = user?.isVerified;

//    console.log("\n user in middleware:", user);

//    const isPublicPage = PUBLIC_ROUTES.some((street) => {
//       if (street.endsWith("/[slug]")) {
//          const base = street.replace("/[slug]", "");

//          return pathname.startsWith(base + "/");
//       }
//       return street === pathname;
//    });

//    const isAdminPage = ADMIN_ROUTES.some((street) =>
//       pathname.startsWith(street)
//    );

//    const isEditorPage = EDITOR_ROUTES.some((street) =>
//       pathname.startsWith(street)
//    );

//    const isSubscriberPage = SUBSCRIBER_ROUTES.some((street) =>
//       pathname.startsWith(street)
//    );

//    const isVerifiedPage = VERIFIED_ROUTES.some((street) =>
//       pathname.startsWith(street)
//    );

//    const isAwaitingConfirmationPage = AWAITING_CONFIRMATION_ROUTES.some(
//       (street) => pathname.startsWith(street)
//    );

//    //  if (!user) {
//    //     return NextResponse.redirect(new URL(`/login`, nextUrl));
//    //  }

//    //  if (user && isVerified !== true && isPublicPage) {
//    //     return NextResponse.redirect(
//    //        new URL(`/accounts/awaiting-confirmation?email=${user.email}`, nextUrl)
//    //     );
//    //  }

//    // ✅ Redirect unverified users from protected pages (not public or confirmation page)
//    if (
//       user &&
//       isVerified !== true &&
//       !isPublicPage &&
//       !isAwaitingConfirmationPage
//    ) {
//       return NextResponse.redirect(
//          new URL(`/accounts/awaiting-confirmation?email=${user.email}`, nextUrl)
//       );
//    }

//    // ✅ Prevent verified users from accessing the confirmation page
//    //  if (user && isVerified === true && isAwaitingConfirmationPage) {
//    //     return NextResponse.redirect(new URL("/", nextUrl));
//    //  }

//    if (
//       user &&
//       isVerified === true &&
//       (isAwaitingConfirmationPage ||
//          nextUrl.pathname === "/login" ||
//          nextUrl.pathname === "/register")
//    ) {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    if (isPublicPage) {
//       return null;
//    }

//    if (
//       !user &&
//       (isAdminPage ||
//          isEditorPage ||
//          isSubscriberPage ||
//          isAwaitingConfirmationPage)
//    ) {
//       return NextResponse.redirect(new URL("/login", nextUrl));
//    }

//    if (isAdminPage && role !== "admin") {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    if (isEditorPage && !["admin", "editor"].includes(role)) {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    if (isSubscriberPage && !["admin", "subscriber"].includes(role)) {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    return NextResponse.next();
// });

// export const config = {
//    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
// };

// import { randomUUID } from "crypto";
// import { NextResponse } from "next/server";
// import {
//    ADMIN_ROUTES,
//    AWAITING_CONFIRMATION_ROUTES,
//    EDITOR_ROUTES,
//    PUBLIC_ROUTES,
//    SUBSCRIBER_ROUTES,
//    VERIFIED_ROUTES
// } from "./utils/routes";

// const { default: NextAuth } = require("next-auth");
// const { auth_config } = require("./auth.config");
// const { auth } = NextAuth(auth_config);

// // 🔹 Telegram Logger Function
// async function logToTelegram(error, requestId) {
//    try {
//       const token = process.env.TELEGRAM_BOT_TOKEN;
//       const chatId = process.env.TELEGRAM_CHAT_ID;
//       const message =
//          `🚨 Middleware Error:\n\n${error?.message || error}\n\n` +
//          `Stack:\n${error?.stack || "no stack"}\n\n` +
//          `Request ID: ${requestId}`;

//       await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
//          method: "POST",
//          headers: { "Content-Type": "application/json" },
//          body: JSON.stringify({ chat_id: chatId, text: message })
//       });
//    } catch (err) {
//       // console.error("Failed to send log to Telegram:", err);
//    }
// }

// export default auth(async (req) => {
//    // 🔹 generate request ID
//    //  const requestId = randomUUID();
//    const requestId = crypto.randomUUID();
//    req.headers.set("x-request-id", requestId);

//    try {
//       const { nextUrl, auth } = req;
//       const pathname = nextUrl.pathname;

//       const user = auth?.user;
//       const role = user?.role;
//       const isVerified = user?.isVerified;

//       // console.log("\n user in middleware:", user, "RequestId:", requestId);

//       // custom error handling
//       // if (req.nextUrl.pathname.includes("test")) {
//       //    throw new Error("Something went wrong in the test route!");
//       // }

//       const isPublicPage = PUBLIC_ROUTES.some((street) => {
//          if (street.endsWith("/[slug]")) {
//             const base = street.replace("/[slug]", "");
//             return pathname.startsWith(base + "/");
//          }
//          return street === pathname;
//       });

//       const isAdminPage = ADMIN_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );

//       const isEditorPage = EDITOR_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );

//       const isSubscriberPage = SUBSCRIBER_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );

//       const isVerifiedPage = VERIFIED_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );

//       const isAwaitingConfirmationPage = AWAITING_CONFIRMATION_ROUTES.some(
//          (street) => pathname.startsWith(street)
//       );

//       // ✅ Redirect unverified users
//       if (
//          user &&
//          isVerified !== true &&
//          !isPublicPage &&
//          !isAwaitingConfirmationPage
//       ) {
//          return NextResponse.redirect(
//             new URL(
//                `/accounts/awaiting-confirmation?email=${user.email}`,
//                nextUrl
//             )
//          );
//       }

//       // ✅ Prevent verified users from visiting confirmation / login / register
//       if (
//          user &&
//          isVerified === true &&
//          (isAwaitingConfirmationPage ||
//             nextUrl.pathname === "/login" ||
//             nextUrl.pathname === "/register")
//       ) {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       if (isPublicPage) {
//          return null;
//       }

//       if (
//          !user &&
//          (isAdminPage ||
//             isEditorPage ||
//             isSubscriberPage ||
//             isAwaitingConfirmationPage)
//       ) {
//          return NextResponse.redirect(new URL("/login", nextUrl));
//       }

//       if (isAdminPage && role !== "admin") {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       if (isEditorPage && !["admin", "editor"].includes(role)) {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       if (
//          isSubscriberPage &&
//          !["admin", "editor", "subscriber"].includes(role)
//       ) {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       return NextResponse.next();
//    } catch (error) {
//       // custom error handling
//       //  await sendTelegramError({
//       //     error: error.message,
//       //     requestId,
//       //     extra: `Path: ${req.nextUrl.pathname}`
//       //  });
//       // 🔹 send to Telegram with requestId
//       await logToTelegram(error, requestId);
//       return NextResponse.redirect(new URL("/error", req.nextUrl));
//    }
// });

// export const config = {
//    runtime: "experimental-edge",
//    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
// };

import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { auth_config } from "./auth.config"; // 🔴 FIX: require এর বদলে import ব্যবহার করা হয়েছে
import {
   ADMIN_ROUTES,
   AWAITING_CONFIRMATION_ROUTES,
   EDITOR_ROUTES,
   PUBLIC_ROUTES,
   SUBSCRIBER_ROUTES,
   VERIFIED_ROUTES
} from "./utils/routes";

const { auth } = NextAuth(auth_config);

// 🔹 Telegram Logger Function
// async function logToTelegram(error, requestId) {
//    try {
//       const token = process.env.TELEGRAM_BOT_TOKEN;
//       const chatId = process.env.TELEGRAM_CHAT_ID;
//       const message =
//          `🚨 Middleware Error:\n\n${error?.message || error}\n\n` +
//          `Stack:\n${error?.stack || "no stack"}\n\n` +
//          `Request ID: ${requestId}`;

//       await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
//          method: "POST",
//          headers: { "Content-Type": "application/json" },
//          body: JSON.stringify({ chat_id: chatId, text: message })
//       });
//    } catch (err) {
//       // console.error("Failed to send log to Telegram:", err);
//    }
// }
// 🔹 Telegram Logger Function (Updated for better debugging)
async function logToTelegram(error, requestId, req) {
   try {
      const token = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      // Request থেকে দরকারী ইনফরমেশন বের করা
      const method = req?.method || "UNKNOWN";
      const path = req?.nextUrl?.pathname || "UNKNOWN PATH";
      const userEmail = req?.auth?.user?.email || "Unauthenticated User";

      // স্ট্যাক ট্রেস অনেক বড় হয়, তাই প্রথম ৩-৪ লাইন কেটে নেওয়া
      const shortStack = error?.stack
         ? error.stack.split("\n").slice(0, 4).join("\n")
         : "No stack available";

      // Telegram-এর জন্য HTML ফরম্যাটে সুন্দর করে সাজানো মেসেজ
      const message =
         `🚨 <b>Middleware Error Detected</b>\n\n` +
         `<b>📍 Path:</b> <code>${method} ${path}</code>\n` +
         `<b>👤 User:</b> <code>${userEmail}</code>\n` +
         `<b>🆔 Req ID:</b> <code>${requestId}</code>\n\n` +
         `<b>❌ Error:</b>\n<code>${error?.message || error}</code>\n\n` +
         `<b>🛠 Stack Trace:</b>\n<pre>${shortStack}</pre>`;

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "HTML" // 🔴 এটি যুক্ত করা হয়েছে যাতে লেখাগুলো বোল্ড এবং কোড ব্লকে দেখায়
         })
      });
   } catch (err) {
      // console.error("Failed to send log to Telegram:", err);
   }
}

export default auth(async (req) => {
   // 🔹 generate request ID (Edge Runtime-এ গ্লোবাল crypto সাপোর্ট করে)
   const requestId = crypto.randomUUID();
   req.headers.set("x-request-id", requestId);

   try {
      const { nextUrl, auth } = req;
      const pathname = nextUrl.pathname;

      const user = auth?.user;
      const role = user?.role;
      const isVerified = user?.isVerified;

      const isPublicPage = PUBLIC_ROUTES.some((street) => {
         if (street.endsWith("/[slug]")) {
            const base = street.replace("/[slug]", "");
            return pathname.startsWith(base + "/");
         }
         return street === pathname;
      });

      const isAdminPage = ADMIN_ROUTES.some((street) =>
         pathname.startsWith(street)
      );
      const isEditorPage = EDITOR_ROUTES.some((street) =>
         pathname.startsWith(street)
      );
      const isSubscriberPage = SUBSCRIBER_ROUTES.some((street) =>
         pathname.startsWith(street)
      );
      const isVerifiedPage = VERIFIED_ROUTES.some((street) =>
         pathname.startsWith(street)
      );
      const isAwaitingConfirmationPage = AWAITING_CONFIRMATION_ROUTES.some(
         (street) => pathname.startsWith(street)
      );

      // ✅ Redirect unverified users
      if (
         user &&
         isVerified !== true &&
         !isPublicPage &&
         !isAwaitingConfirmationPage
      ) {
         return NextResponse.redirect(
            new URL(
               `/accounts/awaiting-confirmation?email=${user.email}`,
               nextUrl
            )
         );
      }

      // ✅ Prevent verified users from visiting confirmation / login / register
      if (
         user &&
         isVerified === true &&
         (isAwaitingConfirmationPage ||
            nextUrl.pathname === "/login" ||
            nextUrl.pathname === "/register")
      ) {
         return NextResponse.redirect(new URL("/", nextUrl));
      }

      if (isPublicPage) {
         return null;
      }

      if (
         !user &&
         (isAdminPage ||
            isEditorPage ||
            isSubscriberPage ||
            isAwaitingConfirmationPage)
      ) {
         return NextResponse.redirect(new URL("/login", nextUrl));
      }

      if (isAdminPage && role !== "admin") {
         return NextResponse.redirect(new URL("/", nextUrl));
      }

      if (isEditorPage && !["admin", "editor"].includes(role)) {
         return NextResponse.redirect(new URL("/", nextUrl));
      }

      if (
         isSubscriberPage &&
         !["admin", "editor", "subscriber"].includes(role)
      ) {
         return NextResponse.redirect(new URL("/", nextUrl));
      }

      return NextResponse.next();
   } catch (error) {
      // 🔹 send to Telegram with requestId
      // await logToTelegram(error, requestId);
      // return NextResponse.redirect(new URL("/error", req.nextUrl));
      // 🔴 FIX: এখানে req পাস করে দেওয়া হয়েছে
      await logToTelegram(error, requestId, req);
      return NextResponse.redirect(new URL("/error", req.nextUrl));
   }
});

export const config = {
   // 🔴 FIX: runtime: "experimental-edge" লাইনটি মুছে দেওয়া হয়েছে ওয়ার্নিং বন্ধ করার জন্য
   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};

// import { Ratelimit } from "@upstash/ratelimit";
// import { Redis } from "@upstash/redis";
// import NextAuth from "next-auth";
// import { NextResponse } from "next/server";
// import { auth_config } from "./auth.config";
// import {
//    ADMIN_ROUTES,
//    AWAITING_CONFIRMATION_ROUTES,
//    EDITOR_ROUTES,
//    PUBLIC_ROUTES,
//    SUBSCRIBER_ROUTES,
//    VERIFIED_ROUTES
// } from "./utils/routes";

// const { auth } = NextAuth(auth_config);

// // 🔹 Upstash Redis কানেকশন
// const redis = new Redis({
//    url: process.env.UPSTASH_REDIS_REST_URL,
//    token: process.env.UPSTASH_REDIS_REST_TOKEN
// });

// // 🔹 রাউট অনুযায়ী আলাদা Rate Limit রুলস
// const rateLimiters = {
//    // সাধারণ API গুলোর জন্য (১০ সেকেন্ডে ১০টি রিকোয়েস্ট)
//    default: new Ratelimit({
//       redis: redis,
//       limiter: Ratelimit.slidingWindow(10, "10 s")
//    }),
//    // আপলোডের জন্য কড়া লিমিট (১ মিনিটে সর্বোচ্চ ২টি আপলোড রিকোয়েস্ট)
//    upload: new Ratelimit({
//       redis: redis,
//       limiter: Ratelimit.slidingWindow(2, "60 s")
//    }),
//    // চ্যাটের জন্য (১ মিনিটে সর্বোচ্চ ৫টি রিকোয়েস্ট)
//    chat: new Ratelimit({
//       redis: redis,
//       limiter: Ratelimit.slidingWindow(5, "60 s")
//    })
// };

// // 🔹 Telegram Logger Function
// async function logToTelegram(error, requestId) {
//    try {
//       const token = process.env.TELEGRAM_BOT_TOKEN;
//       const chatId = process.env.TELEGRAM_CHAT_ID;
//       const message =
//          `🚨 Middleware Error:\n\n${error?.message || error}\n\n` +
//          `Stack:\n${error?.stack || "no stack"}\n\n` +
//          `Request ID: ${requestId}`;

//       await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
//          method: "POST",
//          headers: { "Content-Type": "application/json" },
//          body: JSON.stringify({ chat_id: chatId, text: message })
//       });
//    } catch (err) {
//       // console.error("Failed to send log to Telegram:", err);
//    }
// }

// export default auth(async (req) => {
//    const requestId = crypto.randomUUID();
//    req.headers.set("x-request-id", requestId);

//    try {
//       const { nextUrl, auth } = req;
//       const pathname = nextUrl.pathname;

//       // ✅ Specific Rate Limiting লজিক
//       if (pathname.startsWith("/api")) {
//          const ip = req.ip || req.headers.get("x-forwarded-for") || "127.0.0.1";

//          // ডিফল্টভাবে সাধারণ লিমিটার সিলেক্ট করা হলো
//          let limiter = rateLimiters.default;

//          // রাউট অনুযায়ী লিমিটার পরিবর্তন
//          if (
//             pathname.startsWith("/api/upload") ||
//             pathname.startsWith("/api/cloudinary-upload")
//          ) {
//             limiter = rateLimiters.upload;
//          } else if (pathname.startsWith("/api/chat")) {
//             limiter = rateLimiters.chat;
//          }

//          const { success, limit, reset, remaining } = await limiter.limit(ip);

//          if (!success) {
//             return NextResponse.json(
//                {
//                   success: false,
//                   message:
//                      "অতিরিক্ত রিকোয়েস্ট পাঠানো হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।"
//                },
//                {
//                   status: 429,
//                   headers: {
//                      "X-RateLimit-Limit": limit.toString(),
//                      "X-RateLimit-Remaining": remaining.toString(),
//                      "X-RateLimit-Reset": reset.toString()
//                   }
//                }
//             );
//          }
//       }

//       // ✅ Authentication লজিক (আগের মতোই)
//       const user = auth?.user;
//       const role = user?.role;
//       const isVerified = user?.isVerified;

//       const isPublicPage = PUBLIC_ROUTES.some((street) => {
//          if (street.endsWith("/[slug]")) {
//             const base = street.replace("/[slug]", "");
//             return pathname.startsWith(base + "/");
//          }
//          return street === pathname;
//       });

//       const isAdminPage = ADMIN_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );
//       const isEditorPage = EDITOR_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );
//       const isSubscriberPage = SUBSCRIBER_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );
//       const isVerifiedPage = VERIFIED_ROUTES.some((street) =>
//          pathname.startsWith(street)
//       );
//       const isAwaitingConfirmationPage = AWAITING_CONFIRMATION_ROUTES.some(
//          (street) => pathname.startsWith(street)
//       );

//       if (
//          user &&
//          isVerified !== true &&
//          !isPublicPage &&
//          !isAwaitingConfirmationPage
//       ) {
//          return NextResponse.redirect(
//             new URL(
//                `/accounts/awaiting-confirmation?email=${user.email}`,
//                nextUrl
//             )
//          );
//       }

//       if (
//          user &&
//          isVerified === true &&
//          (isAwaitingConfirmationPage ||
//             pathname === "/login" ||
//             pathname === "/register")
//       ) {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       if (isPublicPage) {
//          return null;
//       }

//       if (
//          !user &&
//          (isAdminPage ||
//             isEditorPage ||
//             isSubscriberPage ||
//             isAwaitingConfirmationPage)
//       ) {
//          return NextResponse.redirect(new URL("/login", nextUrl));
//       }

//       if (isAdminPage && role !== "admin") {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       if (isEditorPage && !["admin", "editor"].includes(role)) {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       if (
//          isSubscriberPage &&
//          !["admin", "editor", "subscriber"].includes(role)
//       ) {
//          return NextResponse.redirect(new URL("/", nextUrl));
//       }

//       return NextResponse.next();
//    } catch (error) {
//       await logToTelegram(error, requestId);
//       return NextResponse.redirect(new URL("/error", req.nextUrl));
//    }
// });

// export const config = {
//    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
// };
