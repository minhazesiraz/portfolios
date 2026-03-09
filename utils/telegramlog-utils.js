import crypto from "crypto";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
const APP_NAME = process.env.APP_NAME || "Minhaz E Siraz Bot";
const APP_ENV = process.env.APP_ENV || process.env.VERCEL_ENV || "development";
const APP_RELEASE =
   process.env.APP_RELEASE || process.env.VERCEL_GIT_COMMIT_SHA || "local";
const HOSTNAME =
   process.env.VERCEL_URL || process.env.NEXT_PUBLIC_SITE_URL || "localhost";

const lastSent = new Map();
const WINDOW_MS = 30000; // 30 sec

function hashSignature(text) {
   return crypto.createHash("sha256").update(text).digest("hex");
}

function format(obj) {
   try {
      return typeof obj === "string" ? obj : JSON.stringify(obj, null, 2);
   } catch {
      return String(obj);
   }
}

export async function sendErrorToTelegram(error, opts = {}) {
   if (!BOT_TOKEN || !CHAT_ID) return;

   const err =
      error instanceof Error
         ? { name: error.name, message: error.message, stack: error.stack }
         : { message: String(error) };

   const signature = hashSignature(
      `${err.name || ""}:${err.message || ""}:${err.stack || ""}`
   );
   const now = Date.now();
   const last = lastSent.get(signature) || 0;
   if (now - last < WINDOW_MS) return; // prevent spam
   lastSent.set(signature, now);

   const metaLines = [
      `🧩 App: ${APP_NAME}`,
      `🌿 Env: ${APP_ENV}`,
      `🏷️ Release: ${APP_RELEASE}`,
      `🖥️ Host: ${HOSTNAME}`,
      opts.source ? `📍 Source: ${opts.source}` : null,
      opts.method
         ? `🛣️ ${opts.method} ${opts.url || ""}`
         : opts.url
           ? `🔗 URL: ${opts.url}`
           : null,
      opts.requestId ? `🆔 Request-ID: ${opts.requestId}` : null,
      opts.userAgent ? `📱 UA: ${opts.userAgent}` : null
   ].filter(Boolean);

   const extraStr = opts.extra ? `\n\nExtra:\n${format(opts.extra)}` : "";
   const stackStr = err.stack ? `\n\nStack:\n${err.stack}` : "";

   const text =
      `🚨 *Error Alert*\n*${err.name || "Error"}*: ${
         err.message || "Unknown error"
      }\n\n` +
      metaLines.join("\n") +
      extraStr +
      stackStr;

   //  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
   //     method: "POST",
   //     headers: { "Content-Type": "application/json" },
   //     body: JSON.stringify({
   //        chat_id: CHAT_ID,
   //        text: text.slice(0, 3900),
   //        parse_mode: "Markdown",
   //        disable_web_page_preview: true
   //     })
   //  }).catch(() => {});
   // আপনার বর্তমান কোডে ঠিক এই জায়গাটিতে পরিবর্তন করুন:
   await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
         chat_id: CHAT_ID,
         text: text.slice(0, 4000),
         parse_mode: "HTML",
         disable_web_page_preview: true
      })
   })
      // 🔴 FIX: এখান থেকে আমরা দেখতে পাবো টেলিগ্রাম কেন মেসেজটি ব্লক করছে!
      .then(async (res) => {
         if (!res.ok) {
            const errorText = await res.text();
            console.error("❌ Telegram API Error:", errorText);
         }
      })
      .catch((err) => console.error("❌ Fetch Error:", err));
}
