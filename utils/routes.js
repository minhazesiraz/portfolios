export const PUBLIC_ROUTES = [
   "/",
   "/blog/[slug]",
   //  "/plans",
   //  "/teams",
   "/register",
   //  "/accounts/awaiting-confirmation",
   "/login",
   "/hire-me",
   "/accounts/forgot-password",
   "/accounts/reset-password",
   "/api/auth/providers",
   "/api/auth/signin",
   "/api/auth/callback/credentials",
   "/api/auth/signin/google",
   "/api/auth/callback/google",
   "/api/auth/session",
   "/api/auth/csrf",
   "/api/auth/signout",
   "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..900&display=swap"
];
export const ADMIN_ROUTES = [
   //  "/workspaces",
   "/workspaces/settings",
   "/workspaces/users",
   "/workspaces/users/[_id]",
   "/workspaces/charts"
];
export const EDITOR_ROUTES = [
   //  "/workspaces",
   "/workspaces/posts",
   "/workspaces/posts/[slug]"
   //  "/workspaces/profile"
];
export const SUBSCRIBER_ROUTES = ["/workspaces/subscribers"];
export const VERIFIED_ROUTES = [
   //  "/accounts/awaiting-confirmation",
   //  "/api/auth/providers",
   "/api/auth/signout",
   //  "/api/auth/signin",
   //  "/api/auth/callback/credentials",
   //  "/api/auth/signin/google",
   //  "/api/auth/callback/google",
   "/api/auth/session",
   "/api/auth/csrf",
   "/login"
];

export const AWAITING_CONFIRMATION_ROUTES = [
   "/accounts/awaiting-confirmation"
   //  "/register",
   //  "/login"
];

// // app/utils/routes.js

// export const PUBLIC_ROUTES = [
//    "/",
//    "/blog", // Base path for dynamic blog posts
//    "/register",
//    "/login",
//    "/hire-me",
//    "/accounts/forgot-password",
//    "/accounts/reset-password"
//    // NextAuth.js API routes are handled explicitly in middleware.js
//    // No need to list them here as public routes for path matching.
// ];

// export const ADMIN_ROUTES = [
//    "/dashboard",
//    "/dashboard/settings",
//    "/dashboard/users" // Base path for dynamic user pages
// ];

// export const EDITOR_ROUTES = ["/dashboard", "/dashboard/posts"];

// // Awaiting confirmation routes are for users who need to verify their email.
// export const AWAITING_CONFIRMATION_ROUTES = ["/accounts/awaiting-confirmation"];

// // VERIFIED_ROUTES was removed as its logic is now implicitly handled
// // by the general flow: if a user is not verified and tries to access
// // a non-public, non-awaiting-confirmation page, they are redirected.
// // If you have specific pages that *only* verified users can see,
// // and these are not covered by admin/editor roles, you could add them here
// // and add a specific check in the middleware.
