// // import mongoose from "mongoose";

// // // ফাইলের জন্য সাব-স্কিমা
// // const fileSchema = new mongoose.Schema({
// //    driveId: { type: String, required: true },
// //    name: { type: String, required: true },
// //    type: { type: String, required: true },
// //    size: { type: String, required: true },
// //    uploadedBy: { type: String, enum: ["Client", "Developer"], required: true },
// //    url: { type: String, required: true }, // 👈 দেখার জন্য (webViewLink)
// //    downloadUrl: { type: String, required: true }, // 👈 সরাসরি ডাউনলোডের জন্য (webContentLink)
// //    uploadDate: { type: Date, default: Date.now }
// // });

// // // আপনার মূল Order স্কিমা
// // const orderSchema = new mongoose.Schema(
// //    {
// //       // ... আপনার আগের ফিল্ডগুলো (যেমন: clientName, service, status, price ইত্যাদি) ...

// //       // 🔴 NEW: ফাইলের অ্যারে
// //       files: [fileSchema]
// //    },
// //    { timestamps: true }
// // );

// // export default mongoose.models.Order || mongoose.model("Order", orderSchema);

// import mongoose from "mongoose";

// const fileSchema = new mongoose.Schema({
//    driveId: { type: String, required: true },
//    name: { type: String, required: true },
//    type: { type: String, required: true }, // e.g., 'image', 'pdf', 'zip'
//    size: { type: String }, // e.g., '2.5 MB'
//    uploadedBy: { type: String, enum: ["Client", "Developer"], required: true },
//    url: { type: String, required: true }, // View Link
//    downloadUrl: { type: String, required: true },
//    uploadedAt: { type: Date, default: Date.now }
// });

// const milestoneSchema = new mongoose.Schema({
//    title: { type: String, required: true },
//    desc: { type: String },
//    status: {
//       type: String,
//       enum: ["Completed", "Active", "Pending"],
//       default: "Pending"
//    },
//    date: { type: String } // Can be a specific date or 'Present', 'Upcoming'
// });

// const billingSchema = new mongoose.Schema({
//    invoiceId: { type: String, required: true }, // e.g., "INV-2026-001"
//    totalAmount: { type: Number, required: true },
//    paidAmount: { type: Number, default: 0 },
//    dueAmount: { type: Number, required: true },
//    status: {
//       type: String,
//       enum: ["Paid", "Partial", "Unpaid", "Pending Verification"],
//       default: "Unpaid"
//    },
//    lastPaymentDate: { type: Date },
//    dueDate: { type: Date }
// });

// // 🔴 নতুন Ticket স্কিমা
// const ticketSchema = new mongoose.Schema(
//    {
//       ticketId: { type: String, required: true }, // e.g., "TKT-1029"
//       subject: { type: String, required: true },
//       description: { type: String }, // টিকেটের বিস্তারিত মেসেজ
//       priority: {
//          type: String,
//          enum: ["Low", "Medium", "High", "Urgent"],
//          default: "Medium"
//       },
//       status: {
//          type: String,
//          enum: ["Open", "In Progress", "Resolved", "Closed"],
//          default: "Open"
//       }
//    },
//    { timestamps: true } // এটি অটোমেটিক createdAt (date) এবং updatedAt (lastUpdated) তৈরি করবে
// );

// // --- Main Order Schema ---
// const orderSchema = new mongoose.Schema(
//    {
//       orderRef: { type: String, required: true, unique: true },
//       clientId: {
//          type: mongoose.Schema.Types.ObjectId,
//          ref: "User",
//          required: true
//       },

//       service: {
//          heading: { type: String, required: true },
//          shortDesc: { type: String, required: true },
//          picture: { type: String },
//          liveLink: { type: String }
//       },

//       status: {
//          type: String,
//          enum: ["Pending", "In Progress", "Completed", "Cancelled"],
//          default: "Pending"
//       },
//       orderDate: { type: Date, default: Date.now },
//       estimatedDelivery: { type: Date },
//       hasReviewed: { type: Boolean, default: false },

//       // 🔴 Embedded Data (All Tabs)
//       milestones: [milestoneSchema],
//       files: [fileSchema],
//       billing: billingSchema,
//       tickets: [ticketSchema] // 👈 টিকেট যুক্ত করা হলো
//    },
//    { timestamps: true }
// );

// const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
// export default Order;

import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
   driveId: { type: String, required: true },
   name: { type: String, required: true },
   type: { type: String, required: true },
   size: { type: String },
   uploadedBy: { type: String, enum: ["Client", "Developer"], required: true },
   url: { type: String, required: true },
   downloadUrl: { type: String, required: true },
   uploadedAt: { type: Date, default: Date.now }
});

const milestoneSchema = new mongoose.Schema({
   title: { type: String, required: true },
   desc: { type: String },
   status: {
      type: String,
      enum: ["Completed", "Active", "Pending", "In Progress"],
      default: "Pending"
   },
   date: { type: String }
});

// const billingSchema = new mongoose.Schema({
//    invoiceId: { type: String, required: true },
//    totalAmount: { type: Number, required: true },
//    paidAmount: { type: Number, default: 0 },
//    dueAmount: { type: Number, required: true },
//    status: {
//       type: String,
//       enum: ["Paid", "Partial", "Unpaid", "Pending Verification"],
//       default: "Unpaid"
//    },
//    lastPaymentDate: { type: Date },
//    dueDate: { type: Date }
// });

// const paymentSchema = new mongoose.Schema({
//    transactionId: { type: String, required: true }, // যেমন: bKash TrxID বা Bank Ref
//    amount: { type: Number, required: true },
//    method: { type: String, required: true }, // bKash, Stripe, Bank
//    status: {
//       type: String,
//       enum: ["Pending", "Approved", "Rejected"],
//       default: "Pending"
//    },
//    submittedBy: { type: String, enum: ["Client", "Admin"], required: true },
//    date: { type: Date, default: Date.now },
//    note: { type: String } // ক্লায়েন্টের কোনো মেসেজ থাকলে
// });

// ১. প্রথমে পেমেন্ট ট্রানজেকশনের স্কিমা তৈরি করুন (সাব-স্কিমা)
const paymentTransactionSchema = new mongoose.Schema({
   transactionId: { type: String, required: true },
   amount: { type: Number, required: true },
   method: { type: String, required: true },
   status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
   },
   submittedBy: { type: String, enum: ["Client", "Admin"], required: true },
   date: { type: Date, default: Date.now },
   note: { type: String }
});

// ২. এবার মেইন বিলিং স্কিমা, যার ভেতরে ট্রানজেকশনগুলো থাকবে
const billingSchema = new mongoose.Schema({
   invoiceId: { type: String, required: true },
   totalAmount: { type: Number, required: true },
   paidAmount: { type: Number, default: 0 },
   dueAmount: { type: Number, required: true },
   status: {
      type: String,
      enum: ["Paid", "Partial", "Unpaid", "Pending Verification"],
      default: "Unpaid"
   },
   lastPaymentDate: { type: Date },
   dueDate: { type: Date },

   // 🔴 COMBINED: পেমেন্ট হিস্ট্রি এখন বিলিংয়ের অংশ
   transactions: [paymentTransactionSchema]
});

const ticketSchema = new mongoose.Schema(
   {
      ticketId: { type: String, required: true },
      subject: { type: String, required: true },
      description: { type: String },
      priority: {
         type: String,
         enum: ["Low", "Medium", "High", "Urgent"],
         default: "Medium"
      },
      status: {
         type: String,
         enum: ["Open", "In Progress", "Resolved", "Closed"],
         default: "Open"
      }
   },
   { timestamps: true }
);

const orderSchema = new mongoose.Schema(
   {
      orderRef: { type: String, required: true, unique: true },
      clientId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true
      }, // ⚠️ খেয়াল রাখবেন এটি ObjectId

      service: {
         heading: { type: String, required: true },
         shortDesc: { type: String, required: true },
         picture: { type: String },
         liveLink: { type: String },
         filesLink: { type: String }
      },

      status: {
         type: String,
         enum: ["Pending", "In Progress", "Completed", "Cancelled"],
         default: "Pending"
      },

      // 🔴 NEW: UI এর জন্য প্রয়োজনীয় ফিল্ডগুলো
      progress: { type: Number, default: 0, min: 0, max: 100 }, // প্রগ্রেস বারের জন্য (0 - 100)
      priority: {
         type: String,
         enum: ["Low", "Normal", "High", "Urgent"],
         default: "Normal"
      },
      revisions: {
         allowed: { type: Number, default: 3 }, // কয়বার রিভিশন পাবে
         used: { type: Number, default: 0 } // কয়বার রিভিশন নিয়েছে
      },

      orderDate: { type: Date, default: Date.now },
      estimatedDelivery: { type: Date },
      hasReviewed: { type: Boolean, default: false },

      // Embedded Arrays
      milestones: [milestoneSchema],
      files: [fileSchema],
      billing: billingSchema,
      // payments: [paymentSchema], // 🔴 নতুন পেমেন্ট অ্যারে
      tickets: [ticketSchema]
   },
   { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
export default Order;
