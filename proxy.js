import { NextResponse } from "next/server";
import {
   ADMIN_ROUTES,
   AWAITING_CONFIRMATION_ROUTES,
   EDITOR_ROUTES,
   PUBLIC_ROUTES,
   SUBSCRIBER_ROUTES,
   VERIFIED_ROUTES
} from "./utils/routes";

import NextAuth from "next-auth";
import { auth_config } from "./auth.config";

const { auth } = NextAuth(auth_config);

// 🔹 Telegram Logger Function
async function logToTelegram(error, requestId) {
   try {
      const token = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      const message =
         `🚨 Proxy Error:\n\n${error?.message || error}\n\n` +
         `Stack:\n${error?.stack || "no stack"}\n\n` +
         `Request ID: ${requestId}`;

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ chat_id: chatId, text: message })
      });
   } catch (err) {
      console.error("Failed to send log to Telegram:", err);
   }
}

export default auth(async (req) => {
   const requestId = crypto.randomUUID();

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
            pathname === "/login" ||
            pathname === "/register")
      ) {
         return NextResponse.redirect(new URL("/", nextUrl));
      }

      if (isPublicPage) return NextResponse.next();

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

      if (isSubscriberPage && !["admin", "subscriber"].includes(role)) {
         return NextResponse.redirect(new URL("/", nextUrl));
      }

      return NextResponse.next();
   } catch (error) {
      await logToTelegram(error, requestId);
      return NextResponse.redirect(new URL("/error", req.nextUrl));
   }
});

export const config = {
   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};
