export const PUBLIC_ROUTES = [
   "/",
   "/blog/[slug]",
   //  "/plans",
   //  "/teams",
   "/register",
   //  "/accounts/awaiting-confirmation",
   "/login",
   "/about-me", // Who I Am
   "/accounts/change-or-reset-password",
   "/accounts/forgot-password",
   "/accounts/OTP",
   "/blogs",
   "/blogs/[slug]",
   "/hire-me",
   "/pricing",
   "/services",
   "/services/[slug]",
   "/teams",
   "/works",
   "/api/auth/providers",
   "/api/auth/signin",
   "/api/auth/callback/credentials",
   "/api/auth/signin/google",
   "/api/auth/callback/google",
   "/api/auth/session",
   "/api/auth/csrf",
   "/api/auth/signout",
   "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..900&display=swap",
   "https://minhazesiraz.com/sitemap.xml",
   "/sitemap.xml"
];
export const ADMIN_ROUTES = [
   //  "/workspaces",
   //  "/workspaces/subscribers",
   //  "/workspaces/blogs",
   //  "/workspaces/posts",
   //  "/workspaces/posts/[slug]",
   //  "/workspaces/charts",
   //  "/workspaces/users",
   //  "/workspaces/users/[_id]",
   //  "/workspaces/orders",
   //  "/workspaces/transactions"
];
export const EDITOR_ROUTES = [
   //  "/workspaces",
   //  "/workspaces/subscribers",
   "/workspaces/blogs",
   "/workspaces/posts",
   "/workspaces/posts/[slug]",
   "/workspaces/usage-stats"
];
export const SUBSCRIBER_ROUTES = [
   "/workspaces/subscribers"
   //  "/workspaces/milestones"
];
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
