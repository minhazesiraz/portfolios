// import { getBlogs } from "@/app/queries/blogs-qrs";
// import { cookies } from "next/headers";
// import { NextResponse } from "next/server";

// const CACHE_DURATION = 6 * 60 * 60 * 1000; // 6h in ms
// const COOKIE_NAME = "blogSearchCache";

// export async function GET(request) {
//    const { searchParams } = new URL(request.url);
//    const currentSearch = searchParams.get("search") || "";
//    const page = parseInt(searchParams.get("page") || "1");
//    const limit = parseInt(searchParams.get("limit") || "6");

//    // Read existing cookie
//    const cookieStore = await cookies();
//    const cacheCookie = cookieStore.get(COOKIE_NAME);
//    let searchTerm = currentSearch;

//    if (cacheCookie) {
//       try {
//          const cachedData = JSON.parse(cacheCookie.value);
//          if (Date.now() - cachedData.timestamp < CACHE_DURATION) {
//             searchTerm = cachedData.search;
//             console.log(
//                `✅ Using cached search term from cookie: '${searchTerm}'`
//             );
//          }
//       } catch {
//          console.log("❌ Failed to parse cookie.");
//       }
//    }

//    const { blogs, total } = await getBlogs({
//       page,
//       limit,
//       search: searchTerm
//    });

//    // Build response
//    const response = NextResponse.json({ blogs, total });

//    // Set/refresh cookie
//    response.cookies.set(
//       COOKIE_NAME,
//       JSON.stringify({
//          search: searchTerm,
//          timestamp: Date.now()
//       }),
//       {
//          maxAge: CACHE_DURATION / 1000,
//          httpOnly: true,
//          path: "/"
//       }
//    );

//    return response;
// }
