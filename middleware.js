import { NextResponse } from "next/server";
import {
   ADMIN_ROUTES,
   AWAITING_CONFIRMATION_ROUTES,
   EDITOR_ROUTES,
   PUBLIC_ROUTES,
   SUBSCRIBER_ROUTES,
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

   const isSubscriberPage = SUBSCRIBER_ROUTES.some((street) =>
      pathname.startsWith(street)
   );

   const isVerifiedPage = VERIFIED_ROUTES.some((street) =>
      pathname.startsWith(street)
   );

   const isAwaitingConfirmationPage = AWAITING_CONFIRMATION_ROUTES.some(
      (street) => pathname.startsWith(street)
   );

   //  if (!user) {
   //     return NextResponse.redirect(new URL(`/login`, nextUrl));
   //  }

   //  if (user && isVerified !== true && isPublicPage) {
   //     return NextResponse.redirect(
   //        new URL(`/accounts/awaiting-confirmation?email=${user.email}`, nextUrl)
   //     );
   //  }

   // ✅ Redirect unverified users from protected pages (not public or confirmation page)
   if (
      user &&
      isVerified !== true &&
      !isPublicPage &&
      !isAwaitingConfirmationPage
   ) {
      return NextResponse.redirect(
         new URL(`/accounts/awaiting-confirmation?email=${user.email}`, nextUrl)
      );
   }

   // ✅ Prevent verified users from accessing the confirmation page
   //  if (user && isVerified === true && isAwaitingConfirmationPage) {
   //     return NextResponse.redirect(new URL("/", nextUrl));
   //  }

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

   if (isSubscriberPage && !["admin", "subscriber"].includes(role)) {
      return NextResponse.redirect(new URL("/", nextUrl));
   }

   return NextResponse.next();
});

export const config = {
   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};

// // middleware.js
// import { NextResponse } from "next/server";
// import {
//    ADMIN_ROUTES,
//    AWAITING_CONFIRMATION_ROUTES,
//    EDITOR_ROUTES,
//    PUBLIC_ROUTES
// } from "./utils/routes"; // Import only necessary route arrays

// const { default: NextAuth } = require("next-auth");
// const { auth_config } = require("./auth.config");

// const { auth } = NextAuth(auth_config);

// export default auth((req) => {
//    const { nextUrl, auth } = req;
//    const pathname = nextUrl.pathname;

//    const user = auth?.user;
//    const role = user?.role;
//    const isVerified = user?.isVerified;

//    console.log("\n user in middleware:", user); // Keep for debugging

//    // Helper function to check if a pathname starts with any of the given routes
//    const matchesRoute = (routesArray, currentPath) => {
//       return routesArray.some((route) => {
//          if (route.includes("[slug]")) {
//             // Handle dynamic segments like /blog/[slug]
//             const baseRoute = route.split("/[slug]")[0];
//             return (
//                currentPath.startsWith(baseRoute + "/") ||
//                currentPath === baseRoute
//             );
//          }
//          // Exact match or startsWith for non-dynamic routes
//          return currentPath === route || currentPath.startsWith(route + "/");
//       });
//    };

//    const isPublicPath = matchesRoute(PUBLIC_ROUTES, pathname);
//    const isAdminPath = matchesRoute(ADMIN_ROUTES, pathname);
//    const isEditorPath = matchesRoute(EDITOR_ROUTES, pathname);
//    const isAwaitingConfirmationPath = matchesRoute(
//       AWAITING_CONFIRMATION_ROUTES,
//       pathname
//    );

//    // --- Core Middleware Logic ---

//    // 1. Allow all NextAuth.js API routes to pass through without authentication checks.
//    // This is crucial for sign-in, sign-out, session, and callback routes to function.
//    if (pathname.startsWith("/api/auth/")) {
//       return NextResponse.next();
//    }

//    // 2. If the path is public, allow access regardless of authentication state.
//    if (isPublicPath) {
//       return NextResponse.next();
//    }

//    // 3. If user is not authenticated and tries to access a non-public page, redirect to login.
//    // This covers admin, editor, and other protected routes.
//    if (!user) {
//       return NextResponse.redirect(new URL("/login", nextUrl));
//    }

//    // From this point onwards, 'user' is guaranteed to exist (user is authenticated).

//    // 4. Redirect unverified users from any protected page (not public or awaiting confirmation).
//    if (isVerified !== true && !isAwaitingConfirmationPath) {
//       return NextResponse.redirect(
//          new URL(`/accounts/awaiting-confirmation?email=${user.email}`, nextUrl)
//       );
//    }

//    // 5. Prevent verified users from accessing the awaiting confirmation page.
//    if (isVerified === true && isAwaitingConfirmationPath) {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    // 6. Role-based access control for authenticated and verified users.
//    if (isAdminPath && role !== "admin") {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    if (isEditorPath && !["admin", "editor"].includes(role)) {
//       return NextResponse.redirect(new URL("/", nextUrl));
//    }

//    // 7. If none of the above conditions triggered a redirect, allow access.
//    return NextResponse.next();
// });

// export const config = {
//    // Match all paths except those with a file extension or _next internal paths.
//    // Also explicitly match the root and /api|trpc paths.
//    matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
// };
