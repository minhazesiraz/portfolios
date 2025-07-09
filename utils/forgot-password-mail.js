import nodemailer from "nodemailer";

export async function dispatchOTP(email, token) {
   const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
         user: process.env.EMAIL_USER,
         pass: process.env.EMAIL_PASS
      }
   });

   await transporter.sendMail({
      from: `"Minhaz E Siraz" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Password Reset Code",
      html: `
    <p>Use this code to reset your password:</p><h2>${token}</h2>
    <p>This link will expire in 15 minutes.</p>
    `
   });
}
