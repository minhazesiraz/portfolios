// app/api/chat/route.js
import dbConnect from "@/config/db";
import ChatSession from "@/models/ChatSession";
import { NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;

// ১. ইউজারের মেসেজ ফেচ করা (রিয়েল-টাইমের জন্য)
export async function GET(req) {
   const { searchParams } = new URL(req.url);
   const sessionId = searchParams.get("sessionId");

   await dbConnect();
   const session = await ChatSession.findOne({ sessionId });
   return NextResponse.json({
      success: true,
      messages: session?.messages || []
   });
}

// ২. ইউজার থেকে মেসেজ রিসিভ করে টেলিগ্রামে পাঠানো
export async function POST(req) {
   const { sessionId, text } = await req.json();
   await dbConnect();

   // ডাটাবেসে ইউজারের মেসেজ সেভ করা
   let session = await ChatSession.findOne({ sessionId });
   if (!session) {
      session = new ChatSession({ sessionId, messages: [] });
   }
   session.messages.push({ sender: "user", text });
   await session.save();

   // টেলিগ্রামে অ্যাডমিনকে মেসেজ পাঠানো (Session ID সহ)
   const telegramMessage = `📩 New Message\n🔑 Session: ${sessionId}\n\n💬 ${text}`;
   await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
         chat_id: ADMIN_CHAT_ID,
         text: telegramMessage
      })
   });

   return NextResponse.json({ success: true });
}

// ৩. চ্যাট ক্লোজ করলে হিস্ট্রি ডিলিট করা
export async function DELETE(req) {
   const { searchParams } = new URL(req.url);
   const sessionId = searchParams.get("sessionId");

   await dbConnect();
   await ChatSession.deleteOne({ sessionId }); // সেশন ডিলিট

   return NextResponse.json({ success: true, message: "Chat history cleared" });
}
