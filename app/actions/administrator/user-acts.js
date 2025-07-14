// app/actions/user-actions.js
"use server";

import { auth } from "@/auth"; // Assuming you have auth configured
import dbConnect from "@/config/db";
import User from "@/models/User";
import { revalidatePath } from "next/cache";

/**
 * Updates a user's role in the database.
 * @param {FormData} formData - The form data containing userId and newRole.
 */
export async function updateUserRole(formData) {
   // Authorization check (crucial for admin actions)
   const session = await auth();
   if (!session || session.user.role !== "admin") {
      return { success: false, message: "Unauthorized access." };
   }

   const userId = formData.get("userId");
   const newRole = formData.get("role");

   if (!userId || !newRole) {
      return { success: false, message: "User ID and Role are required." };
   }

   const allowedRoles = ["admin", "editor", "user"];
   if (!allowedRoles.includes(newRole)) {
      return { success: false, message: "Invalid role provided." };
   }

   try {
      await dbConnect();

      const updatedUser = await User.findByIdAndUpdate(
         userId,
         { role: newRole },
         { new: true, runValidators: true }
      );

      if (!updatedUser) {
         return { success: false, message: "User not found." };
      }

      revalidatePath("/dashboard/admin/users");
      revalidatePath(`/dashboard/admin/users/${userId}`); // Revalidate the specific user detail page
      // revalidatePath is important for the UI to reflect changes

      return {
         success: true,
         message: `User ${updatedUser.name}'s role updated to ${updatedUser.role}.`
      };
   } catch (error) {
      console.error("Error updating user role:", error);
      if (error.name === "ValidationError") {
         return {
            success: false,
            message: `Validation Error: ${error.message}`
         };
      }
      return { success: false, message: "Failed to update user role." };
   }
}

// ... (keep your existing deleteUser and toggleUserBlockStatus actions if any)
