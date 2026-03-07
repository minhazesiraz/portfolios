import { auth } from "@/auth";
import { google } from "googleapis";
import { NextResponse } from "next/server";

export async function POST(request) {
   try {
      const session = await auth();
      if (!session || !session.user) {
         return NextResponse.json(
            { error: "Unauthorized access." },
            { status: 401 }
         );
      }

      const { driveId } = await request.json();
      if (!driveId) {
         return NextResponse.json(
            { error: "Drive ID is required" },
            { status: 400 }
         );
      }

      const oauth2Client = new google.auth.OAuth2(
         process.env.GOOGLE_CLIENT_ID,
         process.env.GOOGLE_CLIENT_SECRET
      );
      oauth2Client.setCredentials({
         refresh_token: process.env.GOOGLE_REFRESH_TOKEN
      });

      const drive = google.drive({ version: "v3", auth: oauth2Client });

      // 🔴 FIX: 404 Error হ্যান্ডেল করার জন্য স্মার্ট বাইপাস
      try {
         await drive.files.delete({ fileId: driveId });
      } catch (driveError) {
         // যদি ড্রাইভ বলে ফাইলটি নেই (404), তবে আমরা এটিকে ইগনোর করবো
         if (driveError.code === 404 || driveError.status === 404) {
            console.warn(
               "File already deleted or not found in Google Drive. Proceeding to update database..."
            );
         } else {
            // অন্য কোনো সমস্যা (যেমন টোকেন এরর বা 403) হলে ক্র্যাশ করবে
            throw driveError;
         }
      }

      return NextResponse.json({
         success: true,
         message: "Successfully removed (or ignored) from Drive"
      });
   } catch (error) {
      console.error("Drive Delete Error Full Details:", error);
      return NextResponse.json(
         { error: "Failed to process delete request." },
         { status: 500 }
      );
   }
}

// import { auth } from "@/auth";
// import { google } from "googleapis";
// import { NextResponse } from "next/server";

// export async function POST(request) {
//    try {
//       const session = await auth();
//       if (!session || !session.user) {
//          return NextResponse.json(
//             { error: "Unauthorized access." },
//             { status: 401 }
//          );
//       }

//       const { driveId } = await request.json();
//       if (!driveId) {
//          return NextResponse.json(
//             { error: "Drive ID is required" },
//             { status: 400 }
//          );
//       }

//       // Google Drive Setup
//       const oauth2Client = new google.auth.OAuth2(
//          process.env.GOOGLE_CLIENT_ID,
//          process.env.GOOGLE_CLIENT_SECRET
//       );
//       oauth2Client.setCredentials({
//          refresh_token: process.env.GOOGLE_REFRESH_TOKEN
//       });

//       const drive = google.drive({ version: "v3", auth: oauth2Client });

//       // ড্রাইভ থেকে ফাইল ডিলিট করা
//       await drive.files.delete({ fileId: driveId });

//       return NextResponse.json({
//          success: true,
//          message: "Deleted from Drive"
//       });
//    } catch (error) {
//       console.error("Drive Delete Error:", error);
//       return NextResponse.json(
//          { error: "Failed to delete file from Google Drive" },
//          { status: 500 }
//       );
//    }
// }
