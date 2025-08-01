import { htmlTemplatesWithForgotPassword } from "@/components/html-templates/forgot-password-mail-templates";
import nodemailer from "nodemailer";

export async function dispatchOTP(email, name, token) {
   const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
         user: process.env.EMAIL_USER,
         pass: process.env.EMAIL_PASS
      }
   });

   const htmlBody = htmlTemplatesWithForgotPassword({ name, token });

   await transporter.sendMail({
      from: `"Minhaz E Siraz" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset Code Inside – Expires in 15 Minutes",
      html: htmlBody
   });

   console.log(`OTP sent to ${email}`);
}
