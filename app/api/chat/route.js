// // app/api/chat/route.js
// import dbConnect from "@/config/db";
// import ChatSession from "@/models/ChatSession";
// import { NextResponse } from "next/server";

// const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
// const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;

// // ১. ইউজারের মেসেজ ফেচ করা (রিয়েল-টাইমের জন্য)
// export async function GET(req) {
//    const { searchParams } = new URL(req.url);
//    const sessionId = searchParams.get("sessionId");

//    await dbConnect();
//    const session = await ChatSession.findOne({ sessionId });
//    return NextResponse.json({
//       success: true,
//       messages: session?.messages || []
//    });
// }

// // ২. ইউজার থেকে মেসেজ রিসিভ করে টেলিগ্রামে পাঠানো
// export async function POST(req) {
//    const { sessionId, text } = await req.json();
//    await dbConnect();

//    // ডাটাবেসে ইউজারের মেসেজ সেভ করা
//    let session = await ChatSession.findOne({ sessionId });
//    if (!session) {
//       session = new ChatSession({ sessionId, messages: [] });
//    }
//    session.messages.push({ sender: "user", text });
//    await session.save();

//    // টেলিগ্রামে অ্যাডমিনকে মেসেজ পাঠানো (Session ID সহ)
//    const telegramMessage = `📩 New Message\n🔑 Session: ${sessionId}\n\n💬 ${text}`;
//    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//          chat_id: ADMIN_CHAT_ID,
//          text: telegramMessage
//       })
//    });

//    return NextResponse.json({ success: true });
// }

// // ৩. চ্যাট ক্লোজ করলে হিস্ট্রি ডিলিট করা
// export async function DELETE(req) {
//    const { searchParams } = new URL(req.url);
//    const sessionId = searchParams.get("sessionId");

//    await dbConnect();
//    await ChatSession.deleteOne({ sessionId }); // সেশন ডিলিট

//    return NextResponse.json({ success: true, message: "Chat history cleared" });
// }

// app/api/chat/route.js
import dbConnect from "@/config/db";
import ChatSession from "@/models/ChatSession";
import { Ratelimit } from "@upstash/ratelimit"; // 👈 Upstash ইমপোর্ট
import { Redis } from "@upstash/redis"; // 👈 Upstash ইমপোর্ট
import { NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;

// 🔹 রেট লিমিটিংয়ের জন্য Upstash Redis কানেকশন সেটআপ (গ্লোবাল স্কোপে)
const redis = new Redis({
   url: process.env.UPSTASH_REDIS_REST_URL,
   token: process.env.UPSTASH_REDIS_REST_TOKEN
});

// 🔹 রেট লিমিট রুল: ১ মিনিটে সর্বোচ্চ ৫টি মেসেজ পাঠাতে পারবে একজন ইউজার
const ratelimit = new Ratelimit({
   redis: redis,
   limiter: Ratelimit.slidingWindow(5, "60 s")
});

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
   // ==========================================
   // 🛑 Rate Limiting লজিক শুরু
   // ==========================================
   // ক্লায়েন্টের IP অ্যাড্রেস বের করা (Vercel-এ x-forwarded-for থাকে)
   const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";

   // IP অনুযায়ী লিমিট চেক করা
   const { success, limit, remaining, reset } = await ratelimit.limit(ip);

   // যদি লিমিট ক্রস করে (success === false), তবে 429 Error রিটার্ন করবে
   if (!success) {
      return NextResponse.json(
         {
            success: false,
            message:
               "আপনি খুব দ্রুত মেসেজ পাঠাচ্ছেন! কিছুক্ষণ পর আবার চেষ্টা করুন।"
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

   // নিচের অংশটুকু আপনার আগের অরিজিনাল কোড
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
