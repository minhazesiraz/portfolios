import { NextResponse } from "next/server";
import {
   ADMIN_ROUTES,
   AWAITING_CONFIRMATION_ROUTES,
   EDITOR_ROUTES,
   PUBLIC_ROUTES,
   VERIFIED_ROUTES
} from "./utils/routes";

const { default: NextAuth } = require("next-auth");
const { auth_config } = require("./auth.config");

const { auth } = NextAuth(auth_config);

export default auth((req) => {
   const { nextUrl, auth } = req;
   const pathname = nextUrl.pathname;

   const user = auth?.user;
   const role = user?.role;
   const isVerified = user?.isVerified;

   console.log("\n user in middleware:", user);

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

   //  const isClientPage = CLIENT_ROUTES.some((street) =>
   //     pathname.startsWith(street)
   //  );

   const isVerifiedPage = VERIFIED_ROUTES.some((street) =>
      pathname.startsWith(street)
   );

   const isAwaitingConfirmationPage = AWAITING_CONFIRMATION_ROUTES.some(
      (street) => pathname.startsWith(street)
   );

   if (user && isVerified !== true) {
      return NextResponse.redirect(
         new URL(`/accounts/awaiting-confirmation?email=${user.email}`, nextUrl)
      );
   }

   if (user && isVerified === true && isAwaitingConfirmationPage) {
      return NextResponse.redirect(new URL("/", nextUrl));
   }

   if (isPublicPage) {
      return null;
   }

   if (!user && (isAdminPage || isEditorPage)) {
      return NextResponse.redirect(new URL("/login", nextUrl));
   }

   if (isAdminPage && role !== "admin") {
      return NextResponse.redirect(new URL("/", nextUrl));
   }

   if (isEditorPage && !["admin", "editor"].includes(role)) {
      return NextResponse.redirect(new URL("/", nextUrl));
   }

   //  if (isClientPage && !["admin", "client"].includes(role)) {
   //     return NextResponse.redirect(new URL("/", nextUrl));
   //  }

   return NextResponse.next();
});

export const config = {
   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};
