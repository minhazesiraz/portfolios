// app/actions/orderActions.js
"use server";

import dbConnect from "@/config/db"; // আপনার ডাটাবেস কানেকশনের পাথ দিন
import Order from "@/models/Order"; // মাস্টার Order স্কিমার পাথ দিন
import { revalidatePath } from "next/cache";

export async function createOrder(orderData) {
   try {
      await dbConnect();

      // ১. চেক করা যে এই Order ID আগে থেকে আছে কিনা (ডুপ্লিকেট এড়াতে)
      const existingOrder = await Order.findOne({
         orderRef: orderData.orderRef
      });
      if (existingOrder) {
         return {
            success: false,
            error: "Order ID already exists. Please regenerate."
         };
      }

      // ২. ইনভয়েস আইডি জেনারেট করা (যেমন: INV-20260302-1234)
      const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const randomPart = Math.floor(1000 + Math.random() * 9000);
      const generatedInvoiceId = `DOC-${datePart}-${randomPart}`;

      // ৩. ডাটাবেসে সেভ করার জন্য নতুন অর্ডার অবজেক্ট তৈরি করা
      const newOrder = new Order({
         orderRef: orderData.orderRef,
         clientId: orderData.clientId,
         service: {
            heading: orderData.service.heading,
            shortDesc: orderData.service.shortDesc,
            picture: orderData.service.picture,
            liveLink: orderData.service.liveLink
         },
         status: orderData.status,
         estimatedDelivery: orderData.estimatedDelivery
            ? new Date(orderData.estimatedDelivery)
            : undefined,

         // বিলিং ফিল্ডগুলো সেট করা
         billing: {
            invoiceId: generatedInvoiceId,
            totalAmount: orderData.billing.totalAmount,
            paidAmount: orderData.billing.paidAmount,
            dueAmount: orderData.billing.dueAmount,
            status: orderData.billing.status,
            // যদি অ্যাডভান্স পেমেন্ট করে থাকে, তাহলে আজকের ডেট সেভ হবে
            lastPaymentDate:
               orderData.billing.paidAmount > 0 ? new Date() : undefined
         },

         hasReviewed: false,
         milestones: [],
         files: [],
         tickets: []
      });

      // ৪. ডাটাবেসে সেভ করা
      await newOrder.save();

      // ৫. ক্যাশ ক্লিয়ার করা (যাতে ক্লায়েন্ট পোর্টালে সাথে সাথে নতুন অর্ডার দেখায়)
      revalidatePath("/workspaces/subscribers"); // ক্লায়েন্ট ড্যাশবোর্ডের পাথ
      revalidatePath("/workplaces/allocate-orders"); // অ্যাডমিন প্যানেলের পাথ (যদি থাকে)

      return { success: true, message: "Order successfully assigned!" };
   } catch (error) {
      console.error("Error creating order:", error);
      return {
         success: false,
         error: error.message || "Failed to create order. Please try again."
      };
   }
}
