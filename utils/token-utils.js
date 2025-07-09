import crypto from "crypto";

/**
 * Generates a random 20-byte verification token (hex string)
 * Used as `verificationToken` in User schema
 */
export function createVerificationToken() {
   return crypto.randomBytes(20).toString("hex");
}

/**
 * Returns a Date 24 hours from now
 * Used as `verificationTokenExpires` in User schema
 */
export function createVerificationTokenExpires() {
   return new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
}

/**
 * Creates a random 6-digit numeric string
 * Used as `verificationCode` in User schema
 */
export function createVerificationCode() {
   return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Creates a reset token for password reset flow
 * Returns:
 * - `resetToken`: plain text token to email user
 * - `hashedToken`: stored in DB as `resetToken`
 * - `resetTokenExpires`: expiration Date
 */
// export function createResetToken() {
//    const resetToken = crypto.randomBytes(32).toString("hex");
//    const hashedToken = crypto
//       .createHash("sha256")
//       .update(resetToken)
//       .digest("hex");

//    const resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

//    return {
//       resetToken,
//       hashedToken,
//       resetTokenExpires
//    };
// }

// forgot-password-acts.js
export function createResetToken() {
   const token = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6-char OTP
   const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

   const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

   return {
      token,
      hashedToken,
      expires
   };
}

/**
 * Generates a refresh token and expiration date
 * Returns:
 * - `refreshToken`: token string
 * - `refreshTokenExpires`: expiration Date
 */
export function createRefreshToken() {
   const refreshToken = crypto.randomBytes(32).toString("hex");
   const refreshTokenExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

   return { refreshToken, refreshTokenExpires };
}
