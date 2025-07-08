"use server";

import dbConnect from "@/config/db";
// import {
//    createVerificationCode,
//    createVerificationToken,
//    createVerificationTokenExpires
// } from "@/lib/token-expires";
import User from "@/models/User";
import { sendVerificationEmail } from "@/utils/awaiting-confirmation-mail";
// import { dispatchIsProveLinks } from "@/utils/e-mail/isprove-e-mail";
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

   revalidatePath("/login"); // optional, to ensure the login page re-renders

   // ✅ Redirect to sign-out route that clears cookies/session
   //  redirect("/api/auth/signout?callbackUrl=/login");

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

   revalidatePath("/accounts/logon");
   return { success: true, message: "Email verified successfully!" };
}

export async function againIsProveLinks(email) {
   try {
      await dbConnect();

      const verificationToken = createVerificationToken();
      const verificationTokenExpires = createVerificationTokenExpires();
      const verificationCode = createVerificationCode();

      // const code = Math.floor(100000 + Math.random() * 900000).toString();
      // const token = Math.random().toString(36).slice(2);
      // const expiry = Date.now() + 10 * 60 * 1000; // 10 min

      console.log("Updating user with email:", email);
      const user = await User.findOneAndUpdate(
         { email },
         {
            $set: {
               verificationCode,
               verificationToken,
               verificationTokenExpires
            }
         },
         // don't use upsert if you don't want to create a new user
         //  { upsert: true, new: true }
         { new: true }
      );

      if (!user) {
         return { success: false, message: "User not found" };
      }

      // Simulate sending email
      console.log(
         `📨 Send to ${email}: Code = ${verificationCode}, Token = ${verificationToken}`
      );

      await sendVerificationEmail(email, verificationToken, verificationCode);

      return { success: true, message: "Verification sent!" };
   } catch (err) {
      console.error("Resend error:", err);
      return { success: false, error: "Something went wrong" };
   }
}
