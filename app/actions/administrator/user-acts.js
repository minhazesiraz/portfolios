"use server";

import { auth } from "@/auth";
import dbConnect from "@/config/db";
import User from "@/models/User";
import { Redis } from "@upstash/redis";
import { revalidatePath } from "next/cache";

export async function updateUserRole(formData) {
   const session = await auth();

   if (!session || session.user.role !== "admin") {
      return {
         success: false,
         message: "Unauthorized access.",
         user: null
      };
   }

   const userId = formData.get("_id");
   const newRole = formData.get("role");

   if (!userId || !newRole) {
      return {
         success: false,
         message: "User ID and Role are required.",
         user: null
      };
   }

   const allowedRoles = ["admin", "editor"];
   if (!allowedRoles.includes(newRole)) {
      return {
         success: false,
         message: "Invalid role provided.",
         user: null
      };
   }

   try {
      await dbConnect();

      const updatedUser = await User.findByIdAndUpdate(
         userId,
         { role: newRole },
         { new: true, runValidators: true }
      ).lean();

      if (!updatedUser) {
         return {
            success: false,
            message: "User not found.",
            user: null
         };
      }

      revalidatePath("/dashboard/users");
      revalidatePath(`/dashboard/users/${userId}`);

      return {
         success: true,
         message: `User ${updatedUser.name}'s role updated to ${updatedUser.role}.`,
         user: {
            ...updatedUser,
            _id: updatedUser._id.toString()
         }
      };
   } catch (error) {
      console.error("Error updating user role:", error);
      return {
         success: false,
         message: "Failed to update user role.",
         user: null
      };
   }
}

// export async function updateUserAvatar(userId, newAvatarUrl) {
//    await dbConnect();
//    try {
//       // Update the user's avatar in MongoDB
//       await User.findByIdAndUpdate(userId, { avatar: newAvatarUrl });

//       // Tell Next.js to purge the cache for the profile page so the new image shows
//       revalidatePath("/workspaces/profile");

//       return { success: true };
//    } catch (error) {
//       console.error("Error updating avatar:", error);
//       return { success: false, error: "Database update failed" };
//    }
// }

export async function updateUserAvatar(userId, newAvatarUrl) {
   await dbConnect();

   try {
      // 1. Log the incoming data to your terminal so you can verify it
      console.log("Attempting to update avatar for User ID:", userId);
      console.log("New Image URL:", newAvatarUrl);

      // 2. Perform the update.
      // We update both 'avatar' and 'picture' (or 'image') depending on your schema setup.
      const updatedUser = await User.findByIdAndUpdate(
         userId,
         {
            avatar: newAvatarUrl,
            picture: newAvatarUrl, // NextAuth usually uses 'picture' or 'image'
            image: newAvatarUrl
         },
         { new: true, runValidators: true } // Ensure it returns the new document
      ).lean();

      // 3. Check if the database actually found and updated the user
      if (!updatedUser) {
         console.error("❌ Mongoose Error: No user found with ID:", userId);
         return { success: false, error: "User not found in database" };
      }

      console.log("✅ Successfully updated avatar in MongoDB!");

      // 4. Purge the cache so the UI refreshes
      revalidatePath("/workspaces/profile");

      return { success: true };
   } catch (error) {
      console.error("❌ Error updating avatar in MongoDB:", error);
      return { success: false, error: "Database update failed" };
   }
}

// export async function updateUserPersonalsInfo(userId, formData) {
//    await dbConnect();

//    try {
//       // Extract the updated fields from the form data
//       const name = formData.get("name");
//       const website = formData.get("website");

//       if (!name) {
//          return { success: false, message: "Name is required." };
//       }

//       // Update the user in the database
//       const updatedUser = await User.findByIdAndUpdate(
//          userId,
//          { name, website },
//          { new: true, runValidators: true }
//       ).lean();

//       if (!updatedUser) {
//          return { success: false, message: "User not found." };
//       }

//       // Refresh the page cache to show the new data instantly
//       revalidatePath("/workspaces/profile");

//       return {
//          success: true,
//          message: "Your profile has been updated successfully."
//       };
//    } catch (error) {
//       console.error("Error updating personal info:", error);
//       return { success: false, message: "Failed to update profile." };
//    }
// }

// 🔹 রেট লিমিটিংয়ের জন্য Upstash Redis কানেকশন
const redis = new Redis({
   url: process.env.UPSTASH_REDIS_REST_URL,
   token: process.env.UPSTASH_REDIS_REST_TOKEN
});

export async function updateUserPersonalsInfo(userId, formData) {
   // ==========================================
   // 🛑 ১. ডাটাবেসে যাওয়ার আগেই রেট লিমিট চেক করা
   // ==========================================
   const redisKey = `rate_limit:profile_update:${userId}`;
   const ttl = await redis.ttl(redisKey); // চেক করবে আর কত সময় বাকি আছে

   if (ttl > 0) {
      // সেকেন্ডকে ঘণ্টায় রূপান্তর করা হচ্ছে
      const hoursLeft = Math.ceil(ttl / 3600);
      return {
         success: false,
         message: `You can only update your details once every 72 hours. Please try again in ${hoursLeft} hours.`
      };
   }
   // ==========================================

   await dbConnect();

   try {
      // Extract the updated fields from the form data
      const name = formData.get("name");
      const website = formData.get("website");

      if (!name) {
         return { success: false, message: "Name is required." };
      }

      // Update the user in the database
      const updatedUser = await User.findByIdAndUpdate(
         userId,
         { name, website },
         { new: true, runValidators: true }
      ).lean();

      if (!updatedUser) {
         return { success: false, message: "User not found." };
      }

      // ==========================================
      // ✅ ২. আপডেট সফল হলে রেট লিমিট সেট করা (৭২ ঘণ্টা)
      // ==========================================
      // ৭২ ঘণ্টা = 72 * 60 * 60 = 259200 সেকেন্ড
      await redis.set(redisKey, "locked", { ex: 259200 });
      // ==========================================

      // Refresh the page cache to show the new data instantly
      revalidatePath("/workspaces/subscribers?tabs=personals");

      return {
         success: true,
         message: "Your profile has been updated successfully."
      };
   } catch (error) {
      console.error("Error updating personal info:", error);
      return { success: false, message: "Failed to update profile." };
   }
}

// 🔴 NEW: ImgBB তে ছবি আপলোডের জন্য সার্ভার একশন
export async function uploadImageToImgBB(formData) {
   try {
      const IMGBB_API_KEY = ""; // (ভবিষ্যতে এটি .env ফাইলে রাখলে ভালো)

      const res = await fetch(
         `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
         {
            method: "POST",
            body: formData
         }
      );

      const data = await res.json();

      if (data.success) {
         return { success: true, url: data.data.url };
      } else {
         return { success: false, error: "Failed to upload to ImgBB" };
      }
   } catch (error) {
      console.error("ImgBB Upload Server Error:", error);
      return { success: false, error: "Server fetch error" };
   }
}
