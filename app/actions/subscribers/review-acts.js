"use server";

import dbConnect from "@/config/db";
// import dbConnect from "@/lib/db";
import Order from "@/models/Order"; // আপনার Order মডেলের পাথ
import Testimonial from "@/models/Testimonial"; // আপনার Testimonial মডেলের পাথ
import { revalidatePath } from "next/cache";

export async function submitReviewAction(orderId, reviewData) {
   try {
      await dbConnect();

      // ১. Testimonial কালেকশনে নতুন রিভিউ সেভ করা
      const newTestimonial = new Testimonial({
         orderRef: reviewData.orderRef,
         clientId: reviewData.clientId,
         name: reviewData.name,
         designation: reviewData.designation,
         company: reviewData.company,
         message: reviewData.message,
         avatar: reviewData.avatar,
         rating: reviewData.rating
      });

      await newTestimonial.save();

      // ২. Order কালেকশনে hasReviewed স্ট্যাটাস true করে দেওয়া
      const updatedOrder = await Order.findByIdAndUpdate(
         orderId,
         { $set: { hasReviewed: true } },
         { new: true }
      );

      if (!updatedOrder) {
         return { success: false, error: "Order not found." };
      }

      // UI রিফ্রেশ
      revalidatePath("/workspaces/subscribers");
      return {
         success: true,
         message: "Thank you! Your review has been published."
      };
   } catch (error) {
      console.error("Error submitting review:", error);
      return { success: false, error: "Failed to submit review." };
   }
}
