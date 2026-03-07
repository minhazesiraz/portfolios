"use server";

import dbConnect from "@/config/db";
// import dbConnect from "@/lib/db";
import Order from "@/models/Order"; // আপনার Order মডেলের সঠিক পাথ দিন
import { revalidatePath } from "next/cache";

export async function createSupportTicket(orderId, ticketData) {
   try {
      await dbConnect();

      // ৬ ডিজিটের র্যান্ডম টিকেট আইডি জেনারেট
      const randomId = Math.floor(100000 + Math.random() * 900000);

      const newTicket = {
         ticketId: `TKT-${randomId}`,
         subject: ticketData.subject,
         description: ticketData.description,
         priority: ticketData.priority || "Medium",
         status: "Open"
      };

      // নির্দিষ্ট অর্ডারের ভেতরে টিকেটটি পুশ করা
      const updatedOrder = await Order.findByIdAndUpdate(
         orderId,
         { $push: { tickets: newTicket } },
         { new: true }
      );

      if (!updatedOrder) {
         return { success: false, error: "Order not found." };
      }

      // UI রিফ্রেশ করার জন্য
      revalidatePath("/workspaces/subscribers"); // আপনার ক্লায়েন্ট প্যানেলের পাথ
      return { success: true, message: "Ticket created successfully!" };
   } catch (error) {
      console.error("Error creating ticket:", error);
      return { success: false, error: "Failed to create support ticket." };
   }
}
