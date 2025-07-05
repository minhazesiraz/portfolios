import { NextResponse } from "next/server";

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

   return NextResponse.next();
});

export const config = {
   matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"]
};
