import { sendErrorToTelegram } from "@/utils/telegramlog-utils";
import { NextResponse } from "next/server";
// import { sendErrorToTelegram } from "@/lib/telelog";

export const runtime = "nodejs";

export async function POST(req) {
   try {
      const body = await req.json().catch(() => ({}));
      const err = body?.error || "Unknown error";
      const source = body?.source || "api";

      const ua = req.headers.get("user-agent");
      const method = req.method;
      const url = req.nextUrl?.pathname || "";
      const requestId = req.headers.get("x-request-id");

      await sendErrorToTelegram(err, {
         source,
         requestId,
         userAgent: ua,
         method,
         url,
         extra: body?.extra
      });

      return NextResponse.json({ ok: true });
   } catch (e) {
      await sendErrorToTelegram(e, { source: "api" });
      return NextResponse.json({ ok: false }, { status: 500 });
   }
}
