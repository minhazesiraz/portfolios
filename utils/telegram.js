// utils/telegram.js - custom error logging to Telegram - testing purpose
export async function sendTelegramError({ error, requestId, extra }) {
   const token = process.env.TELEGRAM_BOT_TOKEN;
   const chatId = process.env.TELEGRAM_CHAT_ID;

   const message = `
🚨 Custom Error Alert
Request ID: ${requestId}
Error: ${error}
${extra ? "Extra info: " + extra : ""}
`;

   try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ chat_id: chatId, text: message })
      });
   } catch (err) {
      console.error("Failed to send Telegram message:", err);
   }
}
