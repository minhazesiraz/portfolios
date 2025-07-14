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
   "/dashboard",
   "/dashboard/settings",
   "/dashboard/users",
   "/dashboard/users/[_id]"
];
export const EDITOR_ROUTES = ["/dashboard", "/dashboard/posts"];
// export const CLIENT_ROUTES = [];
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
