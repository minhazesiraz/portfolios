// // app/api/telegram-webhook/route.js
// import dbConnect from "@/config/db";
// import ChatSession from "@/models/ChatSession";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//    const body = await req.json();

//    // চেক করুন মেসেজটি অ্যাডমিনের রিপ্লাই কি না
//    if (body.message && body.message.reply_to_message) {
//       const adminText = body.message.text;
//       const originalMessage = body.message.reply_to_message.text;

//       // অরিজিনাল মেসেজ থেকে Session ID খুঁজে বের করা
//       const sessionMatch = originalMessage.match(/Session:\s([a-zA-Z0-9-]+)/);

//       if (sessionMatch && sessionMatch[1]) {
//          const sessionId = sessionMatch[1];

//          // ডাটাবেসে অ্যাডমিনের রিপ্লাই সেভ করা
//          await dbConnect();
//          await ChatSession.findOneAndUpdate(
//             { sessionId },
//             { $push: { messages: { sender: "admin", text: adminText } } }
//          );
//       }
//    }

//    return NextResponse.json({ success: true }); // টেলিগ্রামকে 200 OK পাঠাতে হবে
// }

import dbConnect from "@/config/db";
import ChatSession from "@/models/ChatSession";
// import ChatSession from "@/models/ChatSession";
import { NextResponse } from "next/server";

export async function POST(req) {
   try {
      const body = await req.json();

      // 🔴 Vercel Log এ দেখার জন্য প্রিন্ট করা
      console.log("Webhook Hit! Payload:", JSON.stringify(body, null, 2));

      // চেক করুন মেসেজটি অ্যাডমিনের রিপ্লাই কি না
      if (body.message && body.message.reply_to_message) {
         const adminText = body.message.text;
         const originalMessage = body.message.reply_to_message.text;

         console.log("Original Msg:", originalMessage);
         console.log("Admin Reply:", adminText);

         // অরিজিনাল মেসেজ থেকে Session ID খুঁজে বের করা (একটু রিলাক্সড রেজেক্স)
         const sessionMatch = originalMessage?.match(
            /Session:\s*([a-zA-Z0-9-]+)/
         );

         if (sessionMatch && sessionMatch[1]) {
            const sessionId = sessionMatch[1].trim();
            console.log("Extracted Session ID:", sessionId);

            // ডাটাবেসে অ্যাডমিনের রিপ্লাই সেভ করা
            await dbConnect();
            const updateResult = await ChatSession.findOneAndUpdate(
               { sessionId },
               { $push: { messages: { sender: "admin", text: adminText } } },
               { new: true } // আপডেট হওয়া ডাটা রিটার্ন করবে
            );

            if (updateResult) {
               console.log("✅ Successfully updated MongoDB!");
            } else {
               console.log(
                  "❌ Error: Session ID found but no matching chat in DB."
               );
            }
         } else {
            console.log(
               "⚠️ Error: Could not extract Session ID from original message."
            );
         }
      } else {
         console.log("ℹ️ Ignored: Not a reply to a bot message.");
      }

      return NextResponse.json({ success: true });
   } catch (error) {
      console.error("🔥 Webhook Crash Error:", error);
      // টেলিগ্রামকে 200 পাঠাতেই হবে, নাহলে সে বারবার রিকোয়েস্ট পাঠাতে থাকবে
      return NextResponse.json({ success: true, error: error.message });
   }
}
