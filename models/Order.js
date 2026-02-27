import mongoose from "mongoose";

// ফাইলের জন্য সাব-স্কিমা
const fileSchema = new mongoose.Schema({
   driveId: { type: String, required: true },
   name: { type: String, required: true },
   type: { type: String, required: true },
   size: { type: String, required: true },
   uploadedBy: { type: String, enum: ["Client", "Developer"], required: true },
   url: { type: String, required: true }, // 👈 দেখার জন্য (webViewLink)
   downloadUrl: { type: String, required: true }, // 👈 সরাসরি ডাউনলোডের জন্য (webContentLink)
   uploadDate: { type: Date, default: Date.now }
});

// আপনার মূল Order স্কিমা
const orderSchema = new mongoose.Schema(
   {
      // ... আপনার আগের ফিল্ডগুলো (যেমন: clientName, service, status, price ইত্যাদি) ...

      // 🔴 NEW: ফাইলের অ্যারে
      files: [fileSchema]
   },
   { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
