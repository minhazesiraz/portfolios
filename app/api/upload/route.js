// import { auth } from "@/auth";
// import { google } from "googleapis";
// import { NextResponse } from "next/server";
// import { Readable } from "stream";

// export async function POST(request) {
//    try {
//       const session = await auth();

//       if (!session || !session.user) {
//          return NextResponse.json(
//             { error: "Unauthorized access. Please log in first." },
//             { status: 401 }
//          );
//       }

//       const uploaderRole = session.user.role || "subscriber";
//       const uploaderId = session.user.uid;

//       const formData = await request.formData();
//       const file = formData.get("file");
//       const orderId = formData.get("orderId");

//       if (!file) {
//          return NextResponse.json(
//             { error: "No file uploaded" },
//             { status: 400 }
//          );
//       }

//       // 🔴 FIX: Stream তৈরি করার সবচেয়ে সেফ এবং আধুনিক পদ্ধতি
//       const buffer = Buffer.from(await file.arrayBuffer());
//       const stream = Readable.from(buffer);

//       const oauth2Client = new google.auth.OAuth2(
//          process.env.GOOGLE_CLIENT_ID,
//          process.env.GOOGLE_CLIENT_SECRET,
//          "https://developers.google.com/oauthplayground"
//       );

//       oauth2Client.setCredentials({
//          refresh_token: process.env.GOOGLE_REFRESH_TOKEN
//       });

//       const drive = google.drive({ version: "v3", auth: oauth2Client });

//       const fileMetadata = {
//          name: `[${orderId}]_${file.name}`
//       };

//       // 🔴 FIX: 400 Error ঠেকানোর জন্য সেফটি চেক!
//       // যদি .env ফাইলে ফোল্ডার আইডি থাকে, শুধুমাত্র তখনই এটি ফোল্ডারে যাবে।
//       // নাহলে এটি সরাসরি আপনার ড্রাইভের রুটে (Home) সেভ হবে, কিন্তু ক্র্যাশ করবে না।
//       if (process.env.GOOGLE_DRIVE_FOLDER_ID) {
//          fileMetadata.parents = [process.env.GOOGLE_DRIVE_FOLDER_ID];
//       }

//       const media = {
//          mimeType: file.type,
//          body: stream
//       };

//       const response = await drive.files.create({
//          requestBody: fileMetadata,
//          media: media,
//          fields: "id, webViewLink, webContentLink"
//       });

//       return NextResponse.json(
//          {
//             success: true,
//             fileData: response.data,
//             uploadedBy: uploaderRole,
//             uploaderId: uploaderId
//          },
//          { status: 200 }
//       );
//    } catch (error) {
//       console.error("Drive Upload Error Full Details:", error);
//       return NextResponse.json(
//          { error: error.message || "File upload failed" },
//          { status: 500 }
//       );
//    }
// }

import { auth } from "@/auth";
import { Ratelimit } from "@upstash/ratelimit"; // 👈 Upstash ইমপোর্ট
import { Redis } from "@upstash/redis"; // 👈 Upstash ইমপোর্ট
import { google } from "googleapis";
import { NextResponse } from "next/server";
import { Readable } from "stream";

// 🔹 রেট লিমিটিংয়ের জন্য Upstash Redis কানেকশন সেটআপ (গ্লোবাল স্কোপে)
const redis = new Redis({
   url: process.env.UPSTASH_REDIS_REST_URL,
   token: process.env.UPSTASH_REDIS_REST_TOKEN
});

// 🔹 আপলোডের জন্য কড়া রেট লিমিট: ১ মিনিটে সর্বোচ্চ ৩টি আপলোড করতে পারবে
const ratelimit = new Ratelimit({
   redis: redis,
   limiter: Ratelimit.slidingWindow(3, "60 s")
});

export async function POST(request) {
   // ==========================================
   // 🛑 Rate Limiting লজিক শুরু (সবার আগে চেক করবে)
   // ==========================================
   const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
   const { success, limit, remaining, reset } = await ratelimit.limit(ip);

   if (!success) {
      return NextResponse.json(
         {
            error: "অনেক বেশি ফাইল আপলোড করা হয়েছে! দয়া করে কিছুক্ষণ পর আবার চেষ্টা করুন।"
         },
         {
            status: 429,
            headers: {
               "X-RateLimit-Limit": limit.toString(),
               "X-RateLimit-Remaining": remaining.toString(),
               "X-RateLimit-Reset": reset.toString()
            }
         }
      );
   }
   // ==========================================
   // ✅ Rate Limiting লজিক শেষ
   // ==========================================

   try {
      const session = await auth();

      if (!session || !session.user) {
         return NextResponse.json(
            { error: "Unauthorized access. Please log in first." },
            { status: 401 }
         );
      }

      const uploaderRole = session.user.role || "subscriber";
      const uploaderId = session.user.uid;

      const formData = await request.formData();
      const file = formData.get("file");
      const orderId = formData.get("orderId");

      if (!file) {
         return NextResponse.json(
            { error: "No file uploaded" },
            { status: 400 }
         );
      }

      // 🔴 FIX: Stream তৈরি করার সবচেয়ে সেফ এবং আধুনিক পদ্ধতি
      const buffer = Buffer.from(await file.arrayBuffer());
      const stream = Readable.from(buffer);

      const oauth2Client = new google.auth.OAuth2(
         process.env.GOOGLE_CLIENT_ID,
         process.env.GOOGLE_CLIENT_SECRET,
         "https://developers.google.com/oauthplayground"
      );

      oauth2Client.setCredentials({
         refresh_token: process.env.GOOGLE_REFRESH_TOKEN
      });

      const drive = google.drive({ version: "v3", auth: oauth2Client });

      const fileMetadata = {
         name: `[${orderId}]_${file.name}`
      };

      // 🔴 FIX: 400 Error ঠেকানোর জন্য সেফটি চেক!
      // যদি .env ফাইলে ফোল্ডার আইডি থাকে, শুধুমাত্র তখনই এটি ফোল্ডারে যাবে।
      // নাহলে এটি সরাসরি আপনার ড্রাইভের রুটে (Home) সেভ হবে, কিন্তু ক্র্যাশ করবে না।
      if (process.env.GOOGLE_DRIVE_FOLDER_ID) {
         fileMetadata.parents = [process.env.GOOGLE_DRIVE_FOLDER_ID];
      }

      const media = {
         mimeType: file.type,
         body: stream
      };

      const response = await drive.files.create({
         requestBody: fileMetadata,
         media: media,
         fields: "id, webViewLink, webContentLink"
      });

      return NextResponse.json(
         {
            success: true,
            fileData: response.data,
            uploadedBy: uploaderRole,
            uploaderId: uploaderId
         },
         { status: 200 }
      );
   } catch (error) {
      console.error("Drive Upload Error Full Details:", error);
      return NextResponse.json(
         { error: error.message || "File upload failed" },
         { status: 500 }
      );
   }
}
