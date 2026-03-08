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
async function logToTelegram(error, requestId) {
   try {
      const token = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;
      const message =
         `🚨 Middleware Error:\n\n${error?.message || error}\n\n` +
         `Stack:\n${error?.stack || "no stack"}\n\n` +
         `Request ID: ${requestId}`;

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ chat_id: chatId, text: message })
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
      await logToTelegram(error, requestId);
      return NextResponse.redirect(new URL("/error", req.nextUrl));
   }
});

export const config = {
   // 🔴 FIX: runtime: "experimental-edge" লাইনটি মুছে দেওয়া হয়েছে ওয়ার্নিং বন্ধ করার জন্য
   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};
