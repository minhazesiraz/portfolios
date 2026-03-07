"use server";

import dbConnect from "@/config/db";
// import dbConnect from "@/lib/db"; // আপনার সঠিক পাথ দিন
import Order from "@/models/Order"; // Order মডেল
import User from "@/models/User"; // User মডেল
import { revalidatePath } from "next/cache";

// ১. বিলিং ইনফরমেশন সেভ করার ফাংশন
// export async function saveBillingInfo(userId, billingData) {
//    try {
//       await dbConnect();

//       // ইউজারের প্রোফাইলে বিলিং ইনফো সেভ করা
//       await User.findByIdAndUpdate(
//          userId,
//          { $set: { billingInfo: billingData } },
//          { new: true }
//       );

//       revalidatePath("/workspaces/subscribers");
//       return { success: true, message: "Billing info saved successfully!" };
//    } catch (error) {
//       console.error("Error saving billing info:", error);
//       return { success: false, error: "Failed to save billing information." };
//    }
// }

export async function saveBillingInfo(userId, billingData) {
   try {
      await dbConnect();

      if (!userId) {
         return { success: false, error: "User ID is required." };
      }

      // 🔴 ইউজারের প্রোফাইলে বিলিং ইনফো আপডেট করা
      const updatedUser = await User.findByIdAndUpdate(
         userId,
         {
            $set: {
               "billingInfo.companyName": billingData.companyName,
               "billingInfo.taxId": billingData.taxId,
               "billingInfo.address": billingData.address
            }
         },
         { new: true } // আপডেট হওয়ার পর নতুন ডাটা রিটার্ন করবে
      );

      if (!updatedUser) {
         return { success: false, error: "User not found in database." };
      }

      // UI রিফ্রেশ করার জন্য
      revalidatePath("/workspaces/subscribers");
      return { success: true, message: "Billing info saved successfully!" };
   } catch (error) {
      console.error("Error saving billing info:", error);
      return { success: false, error: "Failed to save billing information." };
   }
}

// ২. পেমেন্ট রিপোর্ট সাবমিট করার ফাংশন
export async function submitPaymentProof(orderId, paymentData) {
   try {
      await dbConnect();

      // অর্ডারের ভেতরে পেমেন্টের রেকর্ড পুশ করা এবং বিলিং স্ট্যাটাস আপডেট করা
      const updatedOrder = await Order.findOneAndUpdate(
         { orderRef: orderId },
         {
            $push: {
               // 🔴 FIX 1: paymentReports এর বদলে অ্যাডমিনের মতো 'billing.transactions' এ পুশ করা হলো
               "billing.transactions": {
                  transactionId: paymentData.trxId,
                  amount: Number(paymentData.amount),
                  method: paymentData.method,
                  status: "Pending", // ক্লায়েন্ট সাবমিট করলে পেন্ডিং থাকবে
                  submittedBy: "Client",
                  note: "Direct payment logged by client",
                  date: new Date()
               }
            },
            // 🔴 FIX 2: পুরো Array কে String না বানিয়ে, শুধুমাত্র 'billing.status' আপডেট করা হলো
            $set: { "billing.status": "Pending Verification" }
         },
         { new: true }
      );

      if (!updatedOrder) {
         return { success: false, error: "Order not found." };
      }

      revalidatePath("/workspaces/subscribers");
      return { success: true, message: "Payment reported successfully!" };
   } catch (error) {
      console.error("Error submitting payment:", error);
      return { success: false, error: "Failed to submit payment proof." };
   }
}
