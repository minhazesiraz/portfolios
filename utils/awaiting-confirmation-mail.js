import { htmlTemplatesWithAwaitingConfirmation } from "@/components/html-templates/awaiting-confirmation-mail-templates";

const nodemailer = require("nodemailer");

/**
 * Sends a verification email with a link and a code
 * Used during registration or email confirmation flow
 *
 * @param {string} email - Recipient's email address
 * @param {string} verificationToken - Token used in verification URL
 * @param {string} verificationCode - 6-digit code for manual entry
 * @param {string} name - User's name for a personalized greeting
 */
export async function sendVerificationEmail(
   email,
   verificationToken,
   verificationCode,
   name
) {
   const baseUrl = process.env.NEXT_PUBLIC_URL;

   if (!baseUrl || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      throw new Error("Missing environment variables for email service.");
   }

   const verificationUrl = `${baseUrl}/accounts/awaiting-confirmation?verificationToken=${verificationToken}`;

   const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
         user: process.env.EMAIL_USER,
         pass: process.env.EMAIL_PASS
      }
   });

   const htmlBody = htmlTemplatesWithAwaitingConfirmation({
      name,
      token: verificationCode,
      verificationUrl,
      email
   });

   try {
      await transporter.sendMail({
         from: '"Minhaz E Siraz" <noreply@minhazesiraz.com>',
         to: email,
         subject: "Complete Your Sign-Up – Code Inside",
         html: htmlBody
      });
      console.log("Verification email sent successfully!");
   } catch (error) {
      console.error("Error sending verification email:", error);
      throw new Error("Failed to send verification email.");
   }
}
