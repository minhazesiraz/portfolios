// "use server";

// import dbConnect from "@/config/db";
// import Order from "@/models/Order";
// // import dbConnect from "@/lib/dbConnect"; // আপনার ডাটাবেস কানেকশন ফাইল
// // import Order from "@/models/Order";
// import { revalidatePath } from "next/cache";

// // ১. ফাইল সেভ করার ফাংশন
// export async function saveFileToDatabase(orderId, fileData) {
//    try {
//       await dbConnect();

//       // অর্ডারের files অ্যারেতে নতুন ফাইল পুশ করা
//       // const updatedOrder = await Order.findByIdAndUpdate(
//       //    orderId,
//       //    { $push: { files: fileData } },
//       //    { new: true }
//       // );
//       const updatedOrder = await Order.findOneAndUpdate(
//          { orderRef: orderId }, // 👈 _id এর বদলে orderRef (বা আপনার স্কিমায় থাকা নাম) দিয়ে খুঁজবে
//          { $push: { files: fileData } },
//          { new: true }
//       );

//       if (!updatedOrder) throw new Error("Order not found!");

//       // UI আপডেট করার জন্য Next.js ক্যাশ ক্লিয়ার করা
//       revalidatePath("/workspace");

//       return { success: true, message: "File saved to DB!" };
//    } catch (error) {
//       console.error("DB Save Error:", error);
//       return { success: false, error: error.message };
//    }
// }

// // ২. ফাইল ফেচ করার ফাংশন (যদি আলাদা করে লাগে)
// export async function getOrderFiles(orderId) {
//    try {
//       await dbConnect();
//       const order = await Order.findById(orderId).select("files");

//       // Next.js Server Action থেকে ডাটা পাঠানোর আগে প্লেইন অবজেক্ট করে নেওয়া ভালো
//       return {
//          success: true,
//          files: JSON.parse(JSON.stringify(order?.files || []))
//       };
//    } catch (error) {
//       return { success: false, error: error.message };
//    }
// }

"use server";

import { auth } from "@/auth"; // 🔴 আপনার auth.js এর সঠিক পাথ দিন
import dbConnect from "@/config/db";
import Order from "@/models/Order";
import { revalidatePath } from "next/cache";

// ১. ফাইল সেভ করার ফাংশন
export async function saveFileToDatabase(orderId, fileData) {
   try {
      // 🔴 ১. সেশন চেক করা (সিকিউরিটি ফিক্স)
      const session = await auth();

      if (!session || !session.user) {
         throw new Error("Unauthorized access. Please log in.");
      }

      await dbConnect();

      // 🔴 ২. সেশন থেকে ইউজারের আসল রোল বের করা
      const uploaderRole = session.user.role || "subscriber"; // ডিফল্ট রোল "subscriber" ধরে নেওয়া হচ্ছে যদি auth.js এ রোল না থাকে
      const uploaderId = session.user.uid;

      // 🔴 ৩. ফ্রন্টএন্ডের ডাটার সাথে ব্যাকএন্ডের সিকিউর ডাটা যুক্ত করা
      const secureFileData = {
         ...fileData,
         uploadBy: uploaderRole, // ফ্রন্টএন্ড থেকে কিছু আসলেও এটা ওভাররাইট হয়ে যাবে
         uploaderId: uploaderId, // কে আপলোড করেছে তার আইডি রাখা ভালো
         uploadedAt: new Date()
      };

      // ৪. অর্ডারের files অ্যারেতে নতুন সিকিউর ফাইল পুশ করা
      const updatedOrder = await Order.findOneAndUpdate(
         { orderRef: orderId }, // _id এর বদলে orderRef দিয়ে খুঁজবে
         { $push: { files: secureFileData } },
         { new: true }
      );

      if (!updatedOrder) throw new Error("Order not found!");

      // UI আপডেট করার জন্য Next.js ক্যাশ ক্লিয়ার করা
      revalidatePath("/workspace");
      // আপনার ক্লায়েন্ট ম্যানেজমেন্ট সিস্টেমের পোর্টালে যদি অন্য রাউট থাকে, সেটাও রিভ্যালিডেট করতে পারেন
      // revalidatePath("/dashboard");

      return { success: true, message: "File saved securely to DB!" };
   } catch (error) {
      console.error("DB Save Error:", error);
      return { success: false, error: error.message };
   }
}

export async function deleteFileFromDatabase(orderId, driveId) {
   try {
      await dbConnect();

      // ডাটাবেস থেকে ফাইল রিমুভ করা (আপনার মডেলের ফিল্ডের নাম 'files' না হলে সেটি পরিবর্তন করে নিবেন)
      await Order.findOneAndUpdate(
         { orderRef: orderId }, // আপনার স্কিমায় যদি orderRef ব্যবহার করেন তবে { orderRef: orderId } দিবেন
         { $pull: { files: { driveId: driveId } } }, // driveId ম্যাচ করে অ্যারে থেকে ডিলিট
         { new: true }
      );

      return { success: true };
   } catch (error) {
      console.error("DB Delete Error:", error);
      return { success: false, error: "Failed to remove file from Database" };
   }
}

// ২. ফাইল ফেচ করার ফাংশন
export async function getOrderFiles(orderId) {
   try {
      // (ঐচ্ছিক) এখানেও সেশন চেক করতে পারেন যাতে লগইন ছাড়া কেউ ফাইল দেখতে না পারে
      const session = await auth();
      if (!session) throw new Error("Unauthorized");

      await dbConnect();

      // orderRef দিয়ে ফাইল খোঁজা (যেহেতু সেভ করার সময় orderRef ব্যবহার করেছেন)
      const order = await Order.findOne({ orderRef: orderId }).select("files");

      if (!order) {
         return { success: false, error: "Order not found" };
      }

      // Next.js Server Action থেকে ডাটা পাঠানোর আগে প্লেইন অবজেক্ট করে নেওয়া ভালো
      return {
         success: true,
         files: JSON.parse(JSON.stringify(order.files || []))
      };
   } catch (error) {
      return { success: false, error: error.message };
   }
}
