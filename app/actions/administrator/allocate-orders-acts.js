// app/actions/orderActions.js
"use server";

import { htmlTemplatesWithPaymentReminder } from "@/components/html-templates/payment-reminder-mail-template";
import dbConnect from "@/config/db"; // আপনার ডাটাবেস কানেকশনের পাথ দিন
import Order from "@/models/Order"; // মাস্টার Order স্কিমার পাথ দিন
import { revalidatePath } from "next/cache";
import nodemailer from "nodemailer";

export async function createOrder(orderData) {
   try {
      await dbConnect();

      // ১. চেক করা যে এই Order ID আগে থেকে আছে কিনা (ডুপ্লিকেট এড়াতে)
      const existingOrder = await Order.findOne({
         orderRef: orderData.orderRef
      });
      if (existingOrder) {
         return {
            success: false,
            error: "Order ID already exists. Please regenerate."
         };
      }

      // ২. ইনভয়েস আইডি জেনারেট করা (যেমন: INV-20260302-1234)
      const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const randomPart = Math.floor(1000 + Math.random() * 9000);
      const generatedInvoiceId = `DOC-${datePart}-${randomPart}`;

      // ৩. ডাটাবেসে সেভ করার জন্য নতুন অর্ডার অবজেক্ট তৈরি করা
      const newOrder = new Order({
         orderRef: orderData.orderRef,
         clientId: orderData.clientId,
         service: {
            heading: orderData.service.heading,
            shortDesc: orderData.service.shortDesc,
            picture: orderData.service.picture,
            liveLink: orderData.service.liveLink
         },
         status: orderData.status,
         estimatedDelivery: orderData.estimatedDelivery
            ? new Date(orderData.estimatedDelivery)
            : undefined,

         // বিলিং ফিল্ডগুলো সেট করা
         billing: {
            invoiceId: generatedInvoiceId,
            totalAmount: orderData.billing.totalAmount,
            paidAmount: orderData.billing.paidAmount,
            dueAmount: orderData.billing.dueAmount,
            status: orderData.billing.status,
            // যদি অ্যাডভান্স পেমেন্ট করে থাকে, তাহলে আজকের ডেট সেভ হবে
            lastPaymentDate:
               orderData.billing.paidAmount > 0 ? new Date() : undefined
         },

         hasReviewed: false,
         milestones: [],
         files: [],
         tickets: []
      });

      // ৪. ডাটাবেসে সেভ করা
      await newOrder.save();

      // ৫. ক্যাশ ক্লিয়ার করা (যাতে ক্লায়েন্ট পোর্টালে সাথে সাথে নতুন অর্ডার দেখায়)
      revalidatePath("/workspaces/subscribers"); // ক্লায়েন্ট ড্যাশবোর্ডের পাথ
      revalidatePath("/workplaces/allocate-orders"); // অ্যাডমিন প্যানেলের পাথ (যদি থাকে)

      return { success: true, message: "Order successfully assigned!" };
   } catch (error) {
      console.error("Error creating order:", error);
      return {
         success: false,
         error: error.message || "Failed to create order. Please try again."
      };
   }
}

export async function updateOrderOverview(orderId, formData) {
   try {
      await dbConnect();

      // ফর্ম থেকে ডাটাগুলো এক্সট্রাক্ট করা
      const heading = formData.get("heading");
      const shortDesc = formData.get("shortDesc");
      const liveLink = formData.get("liveLink");
      const status = formData.get("status");

      // ডাটাবেসে অর্ডার আপডেট করা
      const updatedOrder = await Order.findOneAndUpdate(
         { orderRef: orderId },
         {
            $set: {
               "service.heading": heading,
               "service.shortDesc": shortDesc,
               "service.liveLink": liveLink,
               status: status
            }
         },
         { new: true }
      );

      if (!updatedOrder) {
         return { success: false, error: "Order not found in database." };
      }

      // ক্যাশ ক্লিয়ার করা যাতে ফ্রন্টএন্ডে সাথে সাথে আপডেট ডাটা দেখায়
      revalidatePath(`/workspaces/orders/${orderId}`);
      revalidatePath(`/workspaces/orders`);

      return {
         success: true,
         message: "Project Overview updated successfully!"
      };
   } catch (error) {
      console.error("Error updating order overview:", error);
      return { success: false, error: "Failed to update order details." };
   }
}

// app/actions/orderActions.js
// ১. মাইলস্টোন অ্যাড করার ফাংশন
export async function addMilestone(orderId, formData) {
   try {
      await dbConnect();

      const newMilestone = {
         title: formData.get("title"),
         desc: formData.get("desc") || "", // 🔴 desc ফিল্ড যোগ করা হলো
         date: formData.get("date") || "TBD",
         status: formData.get("status") || "Pending"
      };

      await Order.findOneAndUpdate(
         { orderRef: orderId }, // যদি আপনি id দিয়ে খুঁজেন তাহলে { _id: orderId } দিবেন
         { $push: { milestones: newMilestone } },
         { new: true }
      );

      // ⚠️ revalidatePath-এ অতিরিক্ত স্ল্যাশ (//) ছিল, সেটি ঠিক করা হয়েছে
      revalidatePath(`/workspaces/orders/${orderId}`);
      return { success: true, message: "Milestone added successfully!" };
   } catch (error) {
      console.error("Error adding milestone:", error);
      return { success: false, error: "Failed to add milestone." };
   }
}

// ২. মাইলস্টোন ডিলিট করার ফাংশন
export async function deleteMilestone(orderId, milestoneId) {
   try {
      await dbConnect();

      // ⚠️ orderId কী ধরনের তা খেয়াল রাখবেন (_id নাকি orderRef)
      const updatedOrder = await Order.findOneAndUpdate(
         { orderRef: orderId },
         { $pull: { milestones: { _id: milestoneId } } },
         { new: true }
      );

      if (!updatedOrder) {
         return { success: false, error: "Order not found." };
      }

      revalidatePath(`/workspaces/orders/${orderId}`);
      return { success: true, message: "Milestone deleted!" };
   } catch (error) {
      console.error("Error deleting milestone:", error);
      return { success: false, error: "Failed to delete milestone." };
   }
}

// ৩. মাইলস্টোন এডিট/আপডেট করার ফাংশন
export async function updateMilestone(orderId, milestoneId, formData) {
   try {
      await dbConnect();

      const title = formData.get("title");
      const desc = formData.get("desc") || ""; // 🔴 desc ফিল্ড যোগ করা হলো
      const date = formData.get("date");
      const status = formData.get("status");

      // ডাটাবেসে নির্দিষ্ট মাইলস্টোনটি খুঁজে আপডেট করা
      const updatedOrder = await Order.findOneAndUpdate(
         { orderRef: orderId, "milestones._id": milestoneId },
         {
            $set: {
               "milestones.$.title": title,
               "milestones.$.desc": desc, // 🔴 desc ফিল্ড আপডেট করা হচ্ছে
               "milestones.$.date": date,
               "milestones.$.status": status
            }
         },
         { new: true }
      );

      if (!updatedOrder) {
         return {
            success: false,
            error: "Milestone not found or Update failed."
         };
      }

      revalidatePath(`/workspaces/orders/${orderId}`);
      return { success: true, message: "Milestone updated successfully!" };
   } catch (error) {
      console.error("Error updating milestone:", error);
      return { success: false, error: "Failed to update milestone." };
   }
}

// ১. নতুন মাইলস্টোন অ্যাড করার ফাংশন
// export async function addMilestone(orderId, formData) {
//    try {
//       await dbConnect();

//       const newMilestone = {
//          title: formData.get("title"),
//          date: formData.get("date") || "TBD",
//          status: formData.get("status") || "Pending"
//       };

//       await Order.findOneAndUpdate(
//          { orderRef: orderId },
//          { $push: { milestones: newMilestone } }, // অ্যারেতে নতুন ডাটা পুশ করা হচ্ছে
//          { new: true }
//       );

//       revalidatePath(`/workspaces//orders/${orderId}`);
//       return { success: true, message: "Milestone added successfully!" };
//    } catch (error) {
//       console.error("Error adding milestone:", error);
//       return { success: false, error: "Failed to add milestone." };
//    }
// }

// // ২. মাইলস্টোন ডিলিট করার ফাংশন
// export async function deleteMilestone(orderId, milestoneId) {
//    try {
//       await dbConnect();

//       await Order.findOneAndUpdate(
//          { orderRef: orderId },
//          { $pull: { milestones: { _id: milestoneId } } }, // অ্যারে থেকে নির্দিষ্ট আইডি রিমুভ করা
//          { new: true }
//       );

//       revalidatePath(`/workspaces/orders/${orderId}`);
//       return { success: true, message: "Milestone deleted!" };
//    } catch (error) {
//       console.error("Error deleting milestone:", error);
//       return { success: false, error: "Failed to delete milestone." };
//    }
// }

// // ৩. মাইলস্টোন এডিট/আপডেট করার ফাংশন
// export async function updateMilestone(orderId, milestoneId, formData) {
//    try {
//       await dbConnect();

//       const title = formData.get("title");
//       const date = formData.get("date");
//       const status = formData.get("status");

//       // ডাটাবেসে নির্দিষ্ট মাইলস্টোনটি খুঁজে আপডেট করা
//       const updatedOrder = await Order.findOneAndUpdate(
//          { orderRef: orderId, "milestones._id": milestoneId },
//          {
//             $set: {
//                "milestones.$.title": title,
//                "milestones.$.date": date,
//                "milestones.$.status": status
//             }
//          },
//          { new: true }
//       );

//       if (!updatedOrder) {
//          return { success: false, error: "Milestone not found." };
//       }

//       revalidatePath(`/workspaces/orders/${orderId}`);
//       return { success: true, message: "Milestone updated successfully!" };
//    } catch (error) {
//       console.error("Error updating milestone:", error);
//       return { success: false, error: "Failed to update milestone." };
//    }
// }

// app/actions/orderActions.js

// ৪. নতুন টিকেট অ্যাড করার ফাংশন
export async function addTicket(orderId, formData) {
   try {
      await dbConnect();

      // অটোমেটিক একটি টিকেট আইডি জেনারেট করা (যেমন: CASE-5829)
      const generatedTicketId = `CASE-${Math.floor(1000 + Math.random() * 9000)}`;

      const newTicket = {
         ticketId: generatedTicketId,
         subject: formData.get("subject"),
         description: formData.get("description") || "",
         priority: formData.get("priority") || "Medium",
         status: "Open" // ডিফল্ট স্ট্যাটাস
      };

      await Order.findOneAndUpdate(
         { orderRef: orderId },
         { $push: { tickets: newTicket } },
         { new: true }
      );

      return { success: true, message: "Ticket created successfully!" };
   } catch (error) {
      console.error("Error creating ticket:", error);
      return { success: false, error: "Failed to create ticket." };
   }
}

// ৫. টিকেট আপডেট/এডিট করার ফাংশন
export async function updateTicket(orderId, ticketId, formData) {
   try {
      await dbConnect();

      const subject = formData.get("subject");
      const priority = formData.get("priority");
      const status = formData.get("status");

      await Order.findOneAndUpdate(
         { orderRef: orderId, "tickets.ticketId": ticketId }, // ticketId দিয়ে ফাইন্ড করা
         {
            $set: {
               "tickets.$.subject": subject,
               "tickets.$.priority": priority,
               "tickets.$.status": status
            }
         },
         { new: true }
      );

      return { success: true, message: "Ticket updated successfully!" };
   } catch (error) {
      console.error("Error updating ticket:", error);
      return { success: false, error: "Failed to update ticket." };
   }
}

// ৬. টিকেট ডিলিট করার ফাংশন
export async function deleteTicket(orderId, ticketId) {
   try {
      await dbConnect();

      await Order.findOneAndUpdate(
         { orderRef: orderId },
         { $pull: { tickets: { ticketId: ticketId } } },
         { new: true }
      );

      return { success: true, message: "Ticket deleted successfully!" };
   } catch (error) {
      console.error("Error deleting ticket:", error);
      return { success: false, error: "Failed to delete ticket." };
   }
}

// app/actions/orderActions.js

export async function saveUploadedFile(orderId, fileData) {
   try {
      await dbConnect();

      // অর্ডারের files অ্যারেতে ফাইল পুশ করা
      await Order.findOneAndUpdate(
         { orderRef: orderId },
         { $push: { files: fileData } },
         { new: true }
      );

      // ক্যাশ ক্লিয়ার করা
      revalidatePath(`/workspaces/admin/orders/${orderId}`);

      return { success: true, message: "File saved successfully!" };
   } catch (error) {
      console.error("DB Save Error:", error);
      return { success: false, error: "Failed to save file to DB." };
   }
}

// ফাইল ডিলিট করার অ্যাকশন (আগেরটি থাকলে স্কিপ করতে পারেন)
export async function deleteFileRecord(orderId, fileId) {
   try {
      await dbConnect();
      await Order.findOneAndUpdate(
         { orderRef: orderId },
         { $pull: { files: { _id: fileId } } },
         { new: true }
      );
      revalidatePath(`/workspaces/admin/orders/${orderId}`);
      return { success: true };
   } catch (error) {
      return { success: false, error: "Failed to delete file." };
   }
}

// app/actions/orderActions.js
// ১০. সরাসরি পেমেন্ট যুক্ত করা (অ্যাডমিন দ্বারা)
export async function addDirectPayment(orderId, formData) {
   try {
      await dbConnect();

      const amount = Number(formData.get("amount"));
      const newPayment = {
         transactionId:
            formData.get("transactionId") ||
            `MANUAL-${Math.floor(Math.random() * 10000)}`,
         amount: amount,
         method: formData.get("method"),
         status: "Approved",
         submittedBy: "Admin",
         note: formData.get("note") || "Direct payment logged by admin"
      };

      // 🔴 ডাটাবেস থেকে অর্ডার নিয়ে এসে লজিক অ্যাপ্লাই করা
      const order = await Order.findOne({ orderRef: orderId });
      if (!order) return { success: false, error: "Order not found" };

      order.billing.paidAmount += amount;
      order.billing.dueAmount -= amount;
      order.billing.lastPaymentDate = new Date();

      // 🔴 Auto Status Check
      if (order.billing.dueAmount <= 0) {
         order.billing.dueAmount = 0; // মাইনাস ফিগার এড়াতে
         order.billing.status = "Paid";
      } else {
         order.billing.status = "Partial";
      }

      order.billing.transactions.push(newPayment);
      await order.save();

      revalidatePath(`/workspaces/orders/${orderId}`);
      return { success: true, message: "Payment added successfully!" };
   } catch (error) {
      console.error("Error adding direct payment:", error);
      return { success: false, error: "Failed to add payment." };
   }
}

// ১১. ক্লায়েন্টের পেমেন্ট Approve বা Reject করা
export async function updatePaymentStatus(
   orderId,
   paymentId,
   actionType,
   amount
) {
   try {
      await dbConnect();
      const order = await Order.findOne({ orderRef: orderId });
      if (!order) return { success: false, error: "Order not found" };

      const transaction = order.billing.transactions.id(paymentId);
      if (!transaction)
         return { success: false, error: "Transaction not found" };

      // if (actionType === "Approve") {
      //    transaction.status = "Approved";
      //    order.billing.paidAmount += amount;
      //    order.billing.dueAmount -= amount;
      //    order.billing.lastPaymentDate = new Date();

      //    // 🔴 Auto Status Check
      //    if (order.billing.dueAmount <= 0) {
      //       order.billing.dueAmount = 0;
      //       order.billing.status = "Paid";
      //    } else {
      //       order.billing.status = "Partial";
      //    }
      // } else if (actionType === "Reject") {
      //    transaction.status = "Rejected";
      // }

      if (actionType === "Approve") {
         transaction.status = "Approved";
         // 🔴 সেফটি: transaction.amount ব্যবহার করা ভালো, যাতে ভুল অ্যামাউন্ট যোগ না হয়
         order.billing.paidAmount += transaction.amount;
         order.billing.dueAmount -= transaction.amount;
         order.billing.lastPaymentDate = new Date();

         // 🔴 Auto Status Check (Approve)
         if (order.billing.dueAmount <= 0) {
            order.billing.dueAmount = 0; // মাইনাস ফিগার এড়াতে
            order.billing.status = "Paid";
         } else {
            order.billing.status = "Partial";
         }
      } else if (actionType === "Reject") {
         transaction.status = "Rejected";

         // 🔴 Smart Status Revert (Reject)
         // রিজেক্ট করার পর সিস্টেম চেক করবে তার আগের হিস্ট্রি কেমন ছিল
         if (order.billing.paidAmount === 0) {
            order.billing.status = "Unpaid"; // আগে কোনো পেমেন্ট না থাকলে
         } else if (order.billing.paidAmount < order.billing.totalAmount) {
            order.billing.status = "Partial"; // আগে কিছু টাকা দেওয়া থাকলে
         } else {
            order.billing.status = "Paid"; // (খুব রেয়ার কেস) যদি ফুল পেইড থাকে
         }
      }

      await order.save();
      revalidatePath(`/workspaces/admin/orders/${orderId}`);
      return { success: true, message: `Payment ${actionType}d successfully!` };
   } catch (error) {
      console.error(`Error updating payment status:`, error);
      return { success: false, error: "Failed to update payment status." };
   }
}

// ১০. সরাসরি পেমেন্ট যুক্ত করা (অ্যাডমিন দ্বারা)
// export async function addDirectPayment(orderId, formData) {
//    try {
//       await dbConnect();

//       const amount = Number(formData.get("amount"));
//       const newPayment = {
//          transactionId:
//             formData.get("transactionId") ||
//             `MANUAL-${Math.floor(Math.random() * 10000)}`,
//          amount: amount,
//          method: formData.get("method"),
//          status: "Approved", // অ্যাডমিন দিচ্ছে তাই সরাসরি Approved
//          submittedBy: "Admin",
//          note: formData.get("note") || "Direct payment logged by admin"
//       };

//       // 🔴 বিলিং ট্রানজেকশন অ্যারেতে পুশ করা এবং মেইন বিলিং আপডেট করা
//       await Order.findOneAndUpdate(
//          { orderRef: orderId },
//          {
//             $push: { "billing.transactions": newPayment },
//             $inc: {
//                "billing.paidAmount": amount,
//                "billing.dueAmount": -amount
//             },
//             $set: { "billing.lastPaymentDate": new Date() } // অপশনাল
//          },
//          { new: true }
//       );

//       revalidatePath(`/workspaces/admin/orders/${orderId}`);
//       return { success: true, message: "Payment added successfully!" };
//    } catch (error) {
//       console.error("Error adding direct payment:", error);
//       return { success: false, error: "Failed to add payment." };
//    }
// }

// // ১১. ক্লায়েন্টের পেমেন্ট Approve বা Reject করা
// export async function updatePaymentStatus(
//    orderId,
//    paymentId,
//    actionType,
//    amount
// ) {
//    try {
//       await dbConnect();

//       if (actionType === "Approve") {
//          // স্ট্যাটাস Approved করা এবং বিলিং আপডেট করা
//          await Order.findOneAndUpdate(
//             { orderRef: orderId, "billing.transactions._id": paymentId }, // 🔴 Updated path
//             {
//                $set: {
//                   "billing.transactions.$.status": "Approved",
//                   "billing.lastPaymentDate": new Date()
//                }, // 🔴 Updated path
//                $inc: {
//                   "billing.paidAmount": amount,
//                   "billing.dueAmount": -amount
//                }
//             }
//          );
//       } else if (actionType === "Reject") {
//          // শুধু স্ট্যাটাস Rejected করা, বিলিং চেঞ্জ হবে না
//          await Order.findOneAndUpdate(
//             { orderRef: orderId, "billing.transactions._id": paymentId }, // 🔴 Updated path
//             { $set: { "billing.transactions.$.status": "Rejected" } } // 🔴 Updated path
//          );
//       }

//       revalidatePath(`/workspaces/admin/orders/${orderId}`);
//       return { success: true, message: `Payment ${actionType}d successfully!` };
//    } catch (error) {
//       console.error(`Error updating payment status to ${actionType}:`, error);
//       return { success: false, error: "Failed to update payment status." };
//    }
// }

// app/actions/orderActions.js

// ১২. অর্ডারের Meta Info (Priority, Delivery, Revisions) আপডেট করা
export async function updateOrderMeta(orderId, formData) {
   try {
      await dbConnect();

      const priority = formData.get("priority");
      const estimatedDelivery = formData.get("estimatedDelivery");
      const revisionsAllowed = Number(formData.get("revisionsAllowed"));
      const revisionsUsed = Number(formData.get("revisionsUsed"));

      // 🔴 ডাটাবেসে আপডেট করা
      await Order.findOneAndUpdate(
         { orderRef: orderId },
         {
            $set: {
               priority: priority,
               // যদি ডেট ফাঁকা থাকে, তাহলে null বসাবে, নাহলে Date অবজেক্ট তৈরি করবে
               estimatedDelivery: estimatedDelivery
                  ? new Date(estimatedDelivery)
                  : null,
               "revisions.allowed": revisionsAllowed,
               "revisions.used": revisionsUsed
            }
         },
         { new: true }
      );

      revalidatePath(`/workspaces/admin/orders/${orderId}`);
      return {
         success: true,
         message: "Order meta info updated successfully!"
      };
   } catch (error) {
      console.error("Error updating order meta:", error);
      return { success: false, error: "Failed to update meta info." };
   }
}

export async function sendPaymentReminder(orderId, email) {
   try {
      await dbConnect();

      // 1. Fetch the necessary order details from the database
      // const order = await Order.findOne({ _id: orderId }); // Or use orderRef depending on your schema
      const order = await Order.findOne({ orderRef: orderId });

      if (!order) {
         return { success: false, error: "Order not found" };
      }

      // Extract required data
      const name = order.customer?.name || "Valued Client";
      const serviceName = order.service || "Custom Service";
      // Ensure dueAmount is a number. Adjust path based on your schema (billing.due vs billing.dueAmount)
      const dueAmount = Number(
         order.billing?.due || order.billing?.dueAmount || 0
      );

      // Generate the payment link where the client should go
      // Example: https://yourwebsite.com/client-portal/orders/ORD-123/pay
      const paymentLink = `${process.env.NEXT_PUBLIC_BASE_URL}/client-portal/orders/${order._id}/pay`;

      // 2. Set up Nodemailer
      const transporter = nodemailer.createTransport({
         service: "gmail",
         auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
         }
      });

      // 3. Generate HTML body
      const htmlBody = htmlTemplatesWithPaymentReminder({
         name,
         orderId: order._id,
         serviceName,
         dueAmount,
         paymentLink
      });

      // 4. Send the email
      await transporter.sendMail({
         from: `"Minhaz E Siraz" <${process.env.EMAIL_USER}>`,
         to: email,
         subject: `Action Required: Pending Payment for ${order._id}`,
         html: htmlBody
      });

      console.log(`Payment reminder sent to ${email} for order ${order._id}`);
      return { success: true, message: "Reminder sent successfully" };
   } catch (error) {
      console.error("Error sending payment reminder:", error);
      return { success: false, error: "Failed to send reminder email" };
   }
}

// 🔴 ফাইলের একদম উপরে এই ইম্পোর্টটি যুক্ত করতে ভুলবেন না:
import { htmlTemplatesWithReviewReminder } from "@/components/html-templates/review-reminder-mail-template";

// ... আপনার আগের sendPaymentReminder ফাংশন ...

// --- রিভিউ রিমাইন্ডার পাঠানোর ফাংশন ---
export async function sendReviewReminder(orderId, email) {
   try {
      await dbConnect();

      // 🔴 আপনার ডাটাবেস স্কিমা অনুযায়ী orderRef দিয়ে খুঁজছি
      const order = await Order.findOne({ orderRef: orderId });

      if (!order) {
         return { success: false, error: "Order not found in database" };
      }

      // ডাটা এক্সট্র্যাক্ট করা
      const name = order.customer?.name || "Valued Client";
      const serviceName = order.service || "Custom Service";

      // ক্লায়েন্ট পোর্টালে রিভিউ দেওয়ার লিংক তৈরি
      const reviewLink = `${process.env.NEXT_PUBLIC_BASE_URL}/client-portal/orders/${order.orderRef}`;

      // Nodemailer সেটআপ
      const transporter = nodemailer.createTransport({
         service: "gmail",
         auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
         }
      });

      // HTML বডি জেনারেট করা
      const htmlBody = htmlTemplatesWithReviewReminder({
         name,
         orderId: order.orderRef,
         serviceName,
         reviewLink
      });

      // ইমেইল সেন্ড করা
      await transporter.sendMail({
         from: `"Minhaz E Siraz" <${process.env.EMAIL_USER}>`,
         to: email,
         subject: "We'd love your feedback on your recent project! ⭐",
         html: htmlBody
      });

      console.log(
         `Review reminder sent to ${email} for order ${order.orderRef}`
      );
      return { success: true, message: "Review reminder sent successfully" };
   } catch (error) {
      console.error("Error sending review reminder:", error);
      return { success: false, error: "Failed to send review email" };
   }
}
