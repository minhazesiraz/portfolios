import { auth } from "@/auth";
import { google } from "googleapis";
import { NextResponse } from "next/server";
import { Readable } from "stream";

export async function POST(request) {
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

      // 🔴 FIX: Stream তৈরি করার সবচেয়ে সেফ এবং আধুনিক পদ্ধতি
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

// import { google } from "googleapis";
// import { NextResponse } from "next/server";
// import { Readable } from "stream";

// export async function POST(request) {
//    try {
//       const formData = await request.formData();
//       const file = formData.get("file");
//       const orderId = formData.get("orderId");

//       if (!file) {
//          return NextResponse.json(
//             { error: "No file uploaded" },
//             { status: 400 }
//          );
//       }

//       const buffer = Buffer.from(await file.arrayBuffer());
//       const stream = new Readable();
//       stream.push(buffer);
//       stream.push(null);

//       // 🔴 এখানে API কে বলে দেওয়া হচ্ছে নতুন .env ভ্যালু (OAuth) ব্যবহার করার জন্য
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
//          name: `[${orderId}]_${file.name}`,
//          parents: [process.env.GOOGLE_DRIVE_FOLDER_ID]
//       };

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
//          { success: true, fileData: response.data },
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

// import { auth } from "@/auth"; // 🔴 আপনার auth.js ফাইলের সঠিক পাথ দিন (যেমন: "@/auth" বা "../auth")
// import { google } from "googleapis";
// import { NextResponse } from "next/server";
// import { Readable } from "stream";

// export async function POST(request) {
//    try {
//       // ১. NextAuth থেকে ইউজারের সেশন চেক করা (সিকিউরিটি ফিক্স)
//       const session = await auth();

//       // ২. যদি ইউজার লগইন করা না থাকে, তাহলে আপলোড ব্লক করা
//       if (!session || !session.user) {
//          return NextResponse.json(
//             { error: "Unauthorized access. Please log in first." },
//             { status: 401 }
//          );
//       }

//       // ৩. সেশন থেকে ইউজারের আসল রোল এবং আইডি বের করা
//       // আপনার auth.js অনুযায়ী আইডি হলো uid এবং রোল হলো role
//       const uploaderRole = session.user.role || "subscriber"; // ডিফল্ট রোল "subscriber" ধরে নেওয়া হচ্ছে যদি auth.js এ রোল না থাকে
//       const uploaderId = session.user.uid;

//       // ---------------------------------------------------------
//       // ফাইলের ডাটা রিসিভ করা
//       // ---------------------------------------------------------
//       const formData = await request.formData();
//       const file = formData.get("file");
//       const orderId = formData.get("orderId");

//       if (!file) {
//          return NextResponse.json(
//             { error: "No file uploaded" },
//             { status: 400 }
//          );
//       }

//       const buffer = Buffer.from(await file.arrayBuffer());
//       const stream = new Readable();
//       stream.push(buffer);
//       stream.push(null);

//       // Google Drive OAuth Setup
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
//          name: `[${orderId}]_${file.name}`,
//          parents: [process.env.GOOGLE_DRIVE_FOLDER_ID]
//       };

//       const media = {
//          mimeType: file.type,
//          body: stream
//       };

//       const response = await drive.files.create({
//          requestBody: fileMetadata,
//          media: media,
//          fields: "id, webViewLink, webContentLink"
//       });

//       // 🔴 এখানে আপনি চাইলে ডাটাবেসে সেভ করার লজিক লিখতে পারেন
//       // উদাহরণ: await db.upload.create({ data: { fileUrl: response.data.webViewLink, uploadBy: uploaderRole, uploaderId: uploaderId }})

//       return NextResponse.json(
//          {
//             success: true,
//             fileData: response.data,
//             // রেসপন্সে বোঝার সুবিধার জন্য পাঠানো হচ্ছে যে কে আপলোড করলো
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
