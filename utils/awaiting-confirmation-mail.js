const nodemailer = require("nodemailer");

/**
 * Sends a verification email with a link and a code
 * Used during registration or email confirmation flow
 *
 * @param {string} email - Recipient's email address
 * @param {string} verificationToken - Token used in verification URL
 * @param {string} verificationCode - 6-digit code for manual entry
 */
export async function sendVerificationEmail(
   email,
   verificationToken,
   verificationCode
) {
   const baseUrl = process.env.NEXT_PUBLIC_URL;

   const verificationUrl = `${baseUrl}/accounts/awaiting-confirmation?verificationToken=${verificationToken}`;

   const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
         user: process.env.EMAIL_USER,
         pass: process.env.EMAIL_PASS
      }
   });

   await transporter.sendMail({
      from: '"Minhaz E Siraz" <noreply@minhazesiraz.com>',
      to: email,
      subject: "Verify your email address",
      html: `
         <h2>Welcome!</h2>
         <p>Click the button below to verify your email:</p>
         <a href="${verificationUrl}" style="padding: 10px 20px; background-color: #007bff; color: #fff; text-decoration: none;">Verify Email</a>
         <p>Or enter this code in the app:</p>
         <h3>${verificationCode}</h3>
         <p>This link and code will expire in 15 minutes.</p>
      `
   });
}
