import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
   {
      name: {
         type: String,
         required: true,
         trim: true
      },
      email: {
         type: String,
         required: [true, "Email is required"],
         unique: true,
         trim: true,
         lowercase: true,
         match: [/\S+@\S+\.\S+/, "Invalid email format"]
      },
      password: {
         type: String,
         minlength: 6,
         select: false // Exclude from query results by default
      },
      role: {
         type: String,
         enum: ["admin", "editor", "subscriber"],
         default: "subscriber"
      },
      picture: {
         type: String,
         default: "https://i.ibb.co/4pDNDk1/avatar.png"
      },
      avatar: {
         type: String,
         default: "https://i.ibb.co/4pDNDk1/avatar.png"
      },

      // 🔴 NEW: ক্লায়েন্টের ইনভয়েস এবং বিলিং ইনফরমেশনের জন্য
      billingInfo: {
         companyName: { type: String, default: "" },
         taxId: { type: String, default: "" },
         address: { type: String, default: "" }
      },
      deletionRequested: {
         type: Boolean,
         default: false
      },
      emailNotifications: {
         type: Boolean,
         default: true
      },

      // Verification fields
      isVerified: {
         type: Boolean,
         default: false
      },
      verificationToken: String,
      verificationTokenExpires: Date,
      verificationCode: String,

      // Password reset fields
      resetToken: String,
      resetTokenExpires: Date,

      // Refresh token fields
      refreshToken: String,
      refreshTokenExpires: Date
   },
   {
      timestamps: true // adds createdAt and updatedAt
   }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
