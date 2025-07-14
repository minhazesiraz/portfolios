"use server";

import { auth } from "@/auth";
import dbConnect from "@/config/db";
import User from "@/models/User";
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
