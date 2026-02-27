"use server";

import dbConnect from "@/config/db";
import Order from "@/models/Order";

// import dbConnect from "@/lib/dbConnect";
// import Order from "@/models/Order";

// MongoDB থেকে নির্দিষ্ট অর্ডারের ফাইলগুলো ফেচ করার ফাংশন
export async function getOrderFiles(orderId) {
   try {
      await dbConnect();

      // orderRef দিয়ে অর্ডারটি খুঁজবে এবং শুধুমাত্র 'files' ফিল্ডটি নিয়ে আসবে
      const order = await Order.findOne({ orderRef: orderId })
         .select("files")
         .lean();

      if (!order) {
         return { success: false, error: "Order not found" };
      }

      // 🔴 Next.js Server Action থেকে ডাটা পাঠানোর সময় প্লেইন অবজেক্ট (Plain Object) করে পাঠাতে হয়
      const serializedFiles = JSON.parse(JSON.stringify(order.files));

      return { success: true, files: serializedFiles };
   } catch (error) {
      console.error("DB Fetch Error:", error);
      return { success: false, error: error.message };
   }
}
