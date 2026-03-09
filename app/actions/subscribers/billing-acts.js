// "use server";

// import dbConnect from "@/config/db";
// // import dbConnect from "@/lib/db"; // আপনার সঠিক পাথ দিন
// import Order from "@/models/Order"; // Order মডেল
// import User from "@/models/User"; // User মডেল
// import { revalidatePath } from "next/cache";

// // ১. বিলিং ইনফরমেশন সেভ করার ফাংশন
// // export async function saveBillingInfo(userId, billingData) {
// //    try {
// //       await dbConnect();

// //       // ইউজারের প্রোফাইলে বিলিং ইনফো সেভ করা
// //       await User.findByIdAndUpdate(
// //          userId,
// //          { $set: { billingInfo: billingData } },
// //          { new: true }
// //       );

// //       revalidatePath("/workspaces/subscribers");
// //       return { success: true, message: "Billing info saved successfully!" };
// //    } catch (error) {
// //       console.error("Error saving billing info:", error);
// //       return { success: false, error: "Failed to save billing information." };
// //    }
// // }

// export async function saveBillingInfo(userId, billingData) {
//    try {
//       await dbConnect();

//       if (!userId) {
//          return { success: false, error: "User ID is required." };
//       }

//       // 🔴 ইউজারের প্রোফাইলে বিলিং ইনফো আপডেট করা
//       const updatedUser = await User.findByIdAndUpdate(
//          userId,
//          {
//             $set: {
//                "billingInfo.companyName": billingData.companyName,
//                "billingInfo.taxId": billingData.taxId,
//                "billingInfo.address": billingData.address
//             }
//          },
//          { new: true } // আপডেট হওয়ার পর নতুন ডাটা রিটার্ন করবে
//       );

//       if (!updatedUser) {
//          return { success: false, error: "User not found in database." };
//       }

//       // UI রিফ্রেশ করার জন্য
//       revalidatePath("/workspaces/subscribers");
//       return { success: true, message: "Billing info saved successfully!" };
//    } catch (error) {
//       console.error("Error saving billing info:", error);
//       return { success: false, error: "Failed to save billing information." };
//    }
// }

// // ২. পেমেন্ট রিপোর্ট সাবমিট করার ফাংশন
// export async function submitPaymentProof(orderId, paymentData) {
//    try {
//       await dbConnect();

//       // অর্ডারের ভেতরে পেমেন্টের রেকর্ড পুশ করা এবং বিলিং স্ট্যাটাস আপডেট করা
//       const updatedOrder = await Order.findOneAndUpdate(
//          { orderRef: orderId },
//          {
//             $push: {
//                // 🔴 FIX 1: paymentReports এর বদলে অ্যাডমিনের মতো 'billing.transactions' এ পুশ করা হলো
//                "billing.transactions": {
//                   transactionId: paymentData.trxId,
//                   amount: Number(paymentData.amount),
//                   method: paymentData.method,
//                   status: "Pending", // ক্লায়েন্ট সাবমিট করলে পেন্ডিং থাকবে
//                   submittedBy: "Client",
//                   note: "Direct payment logged by client",
//                   date: new Date()
//                }
//             },
//             // 🔴 FIX 2: পুরো Array কে String না বানিয়ে, শুধুমাত্র 'billing.status' আপডেট করা হলো
//             $set: { "billing.status": "Pending Verification" }
//          },
//          { new: true }
//       );

//       if (!updatedOrder) {
//          return { success: false, error: "Order not found." };
//       }

//       revalidatePath("/workspaces/subscribers");
//       return { success: true, message: "Payment reported successfully!" };
//    } catch (error) {
//       console.error("Error submitting payment:", error);
//       return { success: false, error: "Failed to submit payment proof." };
//    }
// }

"use server";

import dbConnect from "@/config/db";
import Order from "@/models/Order";
import User from "@/models/User";
import { revalidatePath } from "next/cache";

// 🔴 FIX 1: সরাসরি টেলিগ্রাম লগার ইমপোর্ট করে নিন (আপনার সঠিক পাথ দিন)
import { sendErrorToTelegram } from "@/utils/telegramlog-utils";

// ১. বিলিং ইনফরমেশন সেভ করার ফাংশন
export async function saveBillingInfo(userId, billingData) {
   try {
      await dbConnect();

      if (!userId) {
         return { success: false, error: "User ID is required." };
      }

      const updatedUser = await User.findByIdAndUpdate(
         userId,
         {
            $set: {
               "billingInfo.companyName": billingData.companyName,
               "billingInfo.taxId": billingData.taxId,
               "billingInfo.address": billingData.address
            }
         },
         { new: true }
      );

      if (!updatedUser) {
         return { success: false, error: "User not found in database." };
      }

      revalidatePath("/workspaces/subscribers");
      return { success: true, message: "Billing info saved successfully!" };
   } catch (error) {
      console.error("Error saving billing info:", error);

      // 🔴 FIX 2: টেলিগ্রামে এরর পাঠানো হচ্ছে
      await sendErrorToTelegram(error, {
         source: "Server Action: saveBillingInfo", // কোন ফাংশন থেকে এরর আসলো
         user: userId, // কোন ইউজারের বিলিং ইনফো ছিল
         method: "UPDATE",
         extra: { billingData } // ইউজার কী ডেটা দিয়েছিল, তা টেলিগ্রামে দেখতে পাবেন
      });

      return { success: false, error: "Failed to save billing information." };
   }
}

// ২. পেমেন্ট রিপোর্ট সাবমিট করার ফাংশন
export async function submitPaymentProof(orderId, paymentData) {
   try {
      // 🔴 TEST: টেলিগ্রাম লগার টেস্ট করার জন্য ইচ্ছা করে এরর তৈরি করা হলো
      // throw new Error(
      //    "Hello Boss! This is a test error to check Telegram Logger."
      // );

      await dbConnect();

      const updatedOrder = await Order.findOneAndUpdate(
         { orderRef: orderId },
         {
            $push: {
               "billing.transactions": {
                  transactionId: paymentData.trxId,
                  amount: Number(paymentData.amount),
                  method: paymentData.method,
                  status: "Pending",
                  submittedBy: "Client",
                  note: "Direct payment logged by client",
                  date: new Date()
               }
            },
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

      // 🔴 FIX 3: টেলিগ্রামে এরর পাঠানো হচ্ছে
      await sendErrorToTelegram(error, {
         source: "Server Action: submitPaymentProof", // ফাংশনের নাম
         method: "UPDATE",
         extra: { orderId, paymentData } // কোন অর্ডার আইডিতে কী পেমেন্ট ডেটা ছিল
      });

      return { success: false, error: "Failed to submit payment proof." };
   }
}

// how to send error to telegram from frontend and backend

// // ফ্রন্টএন্ডে এরর ক্যাচ করার উদাহরণ
// catch (error) {
//    await fetch("/api/log-error", { // আপনার API এর লিংক
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//          error: error.message,
//          source: "Dashboard Profile Update", // কোথা থেকে এরর আসছে
//          url: window.location.pathname,      // 🔴 ইউজার ঠিক কোন পেজে আছে
//          method: "PUT",                      // ইউজার কী করার চেষ্টা করছিল
//          extra: "Tried to update avatar"
//       })
//    });
// }
