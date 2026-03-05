// app/api/telegram-webhook/route.js
import dbConnect from "@/config/db";
import ChatSession from "@/models/ChatSession";
import { NextResponse } from "next/server";

export async function POST(req) {
   const body = await req.json();

   // চেক করুন মেসেজটি অ্যাডমিনের রিপ্লাই কি না
   if (body.message && body.message.reply_to_message) {
      const adminText = body.message.text;
      const originalMessage = body.message.reply_to_message.text;

      // অরিজিনাল মেসেজ থেকে Session ID খুঁজে বের করা
      const sessionMatch = originalMessage.match(/Session:\s([a-zA-Z0-9-]+)/);

      if (sessionMatch && sessionMatch[1]) {
         const sessionId = sessionMatch[1];

         // ডাটাবেসে অ্যাডমিনের রিপ্লাই সেভ করা
         await dbConnect();
         await ChatSession.findOneAndUpdate(
            { sessionId },
            { $push: { messages: { sender: "admin", text: adminText } } }
         );
      }
   }

   return NextResponse.json({ success: true }); // টেলিগ্রামকে 200 OK পাঠাতে হবে
}
