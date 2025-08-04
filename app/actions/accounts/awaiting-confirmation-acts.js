// src/app/actions/accounts/awaiting-confirmation-acts.js
"use server";

import dbConnect from "@/config/db";
import User from "@/models/User";
import { sendVerificationEmail } from "@/utils/awaiting-confirmation-mail";
import {
   createVerificationCode,
   createVerificationToken,
   createVerificationTokenExpires
} from "@/utils/token-utils";
import { revalidatePath } from "next/cache";

export async function verifyEmailByToken(verificationToken) {
   await dbConnect();

   if (!verificationToken) return { error: "Missing token" };

   const user = await User.findOne({
      verificationToken,
      verificationTokenExpires: { $gt: Date.now() }
   });

   if (!user) return { error: "Invalid or expired token" };

   user.isVerified = true;
   user.verificationToken = undefined;
   user.verificationTokenExpires = undefined;
   user.verificationCode = undefined;
   await user.save();

   revalidatePath("/login");

   return { success: true, message: "Email verified successfully!" };
}

export async function verifyEmailByCode(email, verificationCode) {
   await dbConnect();

   if (!email || !verificationCode) return { error: "Missing email or code" };

   const user = await User.findOne({
      email,
      verificationCode,
      verificationTokenExpires: { $gt: Date.now() }
   });

   if (!user) return { error: "Invalid or expired code" };

   user.isVerified = true;
   user.verificationCode = undefined;
   user.verificationToken = undefined;
   user.verificationTokenExpires = undefined;
   await user.save();

   revalidatePath("/login");
   return { success: true, message: "Email verified successfully!" };
}

export async function againIsProveLinks(email) {
   try {
      await dbConnect();

      const verificationToken = createVerificationToken();
      const verificationTokenExpires = createVerificationTokenExpires();
      const verificationCode = createVerificationCode();

      const user = await User.findOneAndUpdate(
         { email },
         {
            $set: {
               verificationCode,
               verificationToken,
               verificationTokenExpires
            }
         },
         { new: true }
      );

      if (!user) {
         return { success: false, error: "User not found." };
      }

      const name = user.name;

      await sendVerificationEmail(
         email,
         verificationToken,
         verificationCode,
         name
      );

      return { success: true, message: "Verification email sent!" };
   } catch (err) {
      console.error("Resend error:", err);
      return { success: false, error: "Failed to resend verification email." };
   }
}
