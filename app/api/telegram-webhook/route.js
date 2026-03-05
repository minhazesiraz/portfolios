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
import { NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;

export async function POST(req) {
   try {
      const body = await req.json();

      // 🔴 DEBUG STEP 1: টেলিগ্রাম রিকোয়েস্ট করলেই সার্ভার আপনাকে একটি মেসেজ পাঠাবে
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
            chat_id: ADMIN_CHAT_ID,
            text: `🔥 Webhook Hit Successfully!\nMessage received: ${body.message?.text || "No Text"}`
         })
      });

      // চেক করুন মেসেজটি অ্যাডমিনের রিপ্লাই কি না
      if (body.message && body.message.reply_to_message) {
         const adminText = body.message.text;
         const originalMessage = body.message.reply_to_message.text;

         // অরিজিনাল মেসেজ থেকে Session ID খুঁজে বের করা
         const sessionMatch = originalMessage?.match(
            /Session:\s*([a-zA-Z0-9-]+)/
         );

         if (sessionMatch && sessionMatch[1]) {
            const sessionId = sessionMatch[1].trim();

            // ডাটাবেসে অ্যাডমিনের রিপ্লাই সেভ করা
            await dbConnect();
            const updateResult = await ChatSession.findOneAndUpdate(
               { sessionId },
               { $push: { messages: { sender: "admin", text: adminText } } },
               { new: true }
            );

            if (updateResult) {
               // 🔴 DEBUG STEP 2: ডাটাবেস আপডেট হলে সার্ভার আবার মেসেজ পাঠাবে
               await fetch(
                  `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
                  {
                     method: "POST",
                     headers: { "Content-Type": "application/json" },
                     body: JSON.stringify({
                        chat_id: ADMIN_CHAT_ID,
                        text: `✅ Database Updated Successfully for session: ${sessionId}`
                     })
                  }
               );
            }
         }
      }

      return NextResponse.json({ success: true });
   } catch (error) {
      return NextResponse.json({ success: true, error: error.message });
   }
}
