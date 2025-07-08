"use server";

import dbConnect from "@/config/db";
import User from "@/models/User";
import { sendVerificationEmail } from "@/utils/awaiting-confirmation-mail";
import {
   createVerificationCode,
   createVerificationToken,
   createVerificationTokenExpires
} from "@/utils/token-utils";
import bcrypt from "bcryptjs";

export async function register(formData) {
   const first_name = formData.get("first_name");
   const last_name = formData.get("last_name");
   const email = formData.get("email");
   const password = formData.get("password");

   // Basic validation
   if (!first_name || !last_name || !email || !password) {
      return { error: "All fields are required." };
   }

   const name = first_name + " " + last_name;

   await dbConnect();

   // Check if user already exists
   const existingUser = await User.findOne({ email });
   if (existingUser) {
      return { error: "User already exists." };
   }

   // Hash password
   const salt = await bcrypt.genSalt(10);
   const hashedPassword = await bcrypt.hash(password, salt);

   // Create verification token, code, and expiry
   const verificationToken = createVerificationToken();
   const verificationTokenExpires = createVerificationTokenExpires();
   const verificationCode = createVerificationCode();

   // Create user object
   const newUser = new User({
      name,
      email,
      password: hashedPassword,
      isVerified: false,
      verificationToken,
      verificationTokenExpires,
      verificationCode
   });

   // Save user
   await newUser.save();

   // Send verification email
   await sendVerificationEmail(email, verificationToken, verificationCode);

   return {
      success: true,
      message: "Account created successfully. Please verify your email."
   };
}
