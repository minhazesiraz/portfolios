// import { sendErrorToTelegram } from "./lib/telelog";

import { sendErrorToTelegram } from "./telegramlog-utils";

export async function register() {
   process.on("unhandledRejection", (reason) => {
      sendErrorToTelegram(reason, { source: "unhandled" });
   });
   process.on("uncaughtException", (err) => {
      sendErrorToTelegram(err, { source: "unhandled" });
   });
}
