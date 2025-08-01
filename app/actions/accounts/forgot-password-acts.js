"use server";

import dbConnect from "@/config/db";
import User from "@/models/User";
import { dispatchOTP } from "@/utils/forgot-password-mail";
import { createResetToken } from "@/utils/token-utils";
import bcrypt from "bcryptjs";
import crypto from "crypto";

// export async function requestOTP(formData) {
//    await dbConnect();

//    const email = formData.get("email");

//    const user = await User.findOne({ email });
//    if (!user) {
//       return { error: "No account found with that email." };
//    }

//    // const token = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6-char OTP
//    // const expiry = Date.now() + 1000 * 60 * 10; // 10 mins

//    const { token, hashedToken, expires } = createResetToken();

//    user.resetToken = hashedToken;
//    user.resetTokenExpires = expires;
//    await user.save();

//    await dispatchOTP(email, token);

//    //  return { success: true, message: "Reset code sent to your email." };
//    return { success: true, email };
// }

export async function transmitOTP(inputs) {
   await dbConnect();

   // Determine if inputs is FormData or email string
   let email;

   if (inputs instanceof FormData) {
      email = inputs.get("email");
   } else if (typeof inputs === "string") {
      email = inputs;
   } else {
      return { error: "Invalid inputs provided" };
   }

   // Find user
   const user = await User.findOne({ email });
   if (!user) {
      return { error: "No account found with that email." };
   }

   // Generate and save token
   const { token, hashedToken, expires } = createResetToken();

   user.resetToken = hashedToken;
   user.resetTokenExpires = expires;
   await user.save();

   // Dispatch OTP from server
   await dispatchOTP(email, user.name, token);

   return { success: true, email };
}

export async function acceptOTP(email, token) {
   await dbConnect();

   //  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

   //   const user = await User.findOne({
   //   email,
   //   resetToken: hashedToken,
   //   resetTokenExpires: { $gt: Date.now() }
   // });

   // if (!user) {
   //   return { error: "Invalid or expired verification code." };
   // }

   const user = await User.findOne({ email });

   const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

   if (
      !user ||
      user.resetToken !== hashedToken ||
      user.resetTokenExpires < Date.now()
   ) {
      return { error: "Invalid or expired code" };
   }

   return { success: true };
}

export async function updatePassword(email, newPassword) {
   await dbConnect();

   const user = await User.findOne({ email });
   if (!user) return { error: "User not found" };

   // Hash password
   const salt = await bcrypt.genSalt(10);
   const hashedPassword = await bcrypt.hash(newPassword, salt);

   //  const hashed = await bcrypt.hash(newPassword, 12);
   user.password = hashedPassword;
   user.resetToken = undefined;
   user.resetTokenExpires = undefined;

   await user.save();
   return { success: true, message: "Password updated successfully" };
}

// export async function resendOTP(email) {
//    await dbConnect();

//    //  const email = formData.get("email");

//    const user = await User.findOne({ email });
//    if (!user) {
//       return { error: "No account found with that email." };
//    }

//    // const token = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6-char OTP
//    // const expiry = Date.now() + 1000 * 60 * 10; // 10 mins

//    const { token, hashedToken, expires } = createResetToken();

//    user.resetToken = hashedToken;
//    user.resetTokenExpires = expires;
//    await user.save();

//    await dispatchOTP(email, token);

//    //  return { success: true, message: "Reset code sent to your email." };
//    return { success: true };
// }
