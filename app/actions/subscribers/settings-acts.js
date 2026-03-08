"use server";

import dbConnect from "@/config/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

// ============================================================================
// ১. ইমেইল নোটিফিকেশন সেটিংস অটো-সেভ করার ফাংশন
// ============================================================================
export async function updateNotificationSettings(userId, isEnabled) {
   try {
      await dbConnect();

      if (!userId) {
         return { success: false, error: "User ID is missing." };
      }

      // ইউজারের emailNotifications ফিল্ডটি ট্রু/ফলস দিয়ে আপডেট করা
      const updatedUser = await User.findByIdAndUpdate(
         userId,
         { $set: { emailNotifications: isEnabled } },
         { new: true } // আপডেট হওয়ার পর নতুন ডাটা রিটার্ন করবে
      );

      if (!updatedUser) {
         return { success: false, error: "User not found in database." };
      }

      // UI রিফ্রেশ করার জন্য (যাতে নতুন ডাটা ক্যাশ না ধরে রাখে)
      revalidatePath("/workspaces/subscribers");

      return { success: true };
   } catch (error) {
      console.error("Error updating notifications:", error);
      return {
         success: false,
         error: "Server error. Failed to update settings."
      };
   }
}

// ============================================================================
// ২. একাউন্ট ডিলিট রিকোয়েস্ট সাবমিট করার ফাংশন
// ============================================================================
export async function requestAccountDeletion(userId) {
   try {
      await dbConnect();

      if (!userId) {
         return { success: false, error: "User ID is missing." };
      }

      // ইউজারের deletionRequested ফিল্ডটি true করে দেওয়া
      const updatedUser = await User.findByIdAndUpdate(
         userId,
         { $set: { deletionRequested: true } },
         { new: true }
      );

      if (!updatedUser) {
         return { success: false, error: "User not found in database." };
      }

      // UI রিফ্রেশ করার জন্য
      revalidatePath("/workspaces/subscribers");

      return {
         success: true,
         message:
            "Account deletion request submitted. Our support team will contact you shortly."
      };
   } catch (error) {
      console.error("Error requesting deletion:", error);
      return {
         success: false,
         error: "Server error. Failed to submit deletion request."
      };
   }
}

// ফাইলের উপরে bcryptjs ইমপোর্ট করে নিন (যদি না থাকে)

// ============================================================================
// ৩. পাসওয়ার্ড আপডেট করার ফাংশন
// ============================================================================
export async function updatePassword(userId, newPassword) {
   try {
      await dbConnect();

      if (!userId || !newPassword) {
         return { success: false, error: "Missing required fields." };
      }

      // Hash password (আপনার রিকোয়ারমেন্ট অনুযায়ী)
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // ইউজারের পাসওয়ার্ড আপডেট করা
      await User.findByIdAndUpdate(
         userId,
         { $set: { password: hashedPassword } },
         { new: true }
      );

      return { success: true, message: "Password updated successfully!" };
   } catch (error) {
      console.error("Error updating password:", error);
      return { success: false, error: "Failed to update password." };
   }
}
