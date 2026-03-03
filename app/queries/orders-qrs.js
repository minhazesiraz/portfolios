"use server";

import dbConnect from "@/config/db";
import Order from "@/models/Order";

// import dbConnect from "@/lib/dbConnect";
// import Order from "@/models/Order";

// MongoDB থেকে নির্দিষ্ট অর্ডারের ফাইলগুলো ফেচ করার ফাংশন
export async function getOrderFiles(orderId) {
   try {
      await dbConnect();

      // orderRef দিয়ে অর্ডারটি খুঁজবে এবং শুধুমাত্র 'files' ফিল্ডটি নিয়ে আসবে
      const order = await Order.findOne({ orderRef: orderId })
         .select("files")
         .lean();

      if (!order) {
         return { success: false, error: "Order not found" };
      }

      // 🔴 Next.js Server Action থেকে ডাটা পাঠানোর সময় প্লেইন অবজেক্ট (Plain Object) করে পাঠাতে হয়
      const serializedFiles = JSON.parse(JSON.stringify(order.files));

      return { success: true, files: serializedFiles };
   } catch (error) {
      console.error("DB Fetch Error:", error);
      return { success: false, error: error.message };
   }
}

export async function getAllOrders() {
   try {
      await dbConnect();

      // ১. ডাটাবেস থেকে সব অর্ডার ফেচ করা এবং ক্লায়েন্টের ডাটা Populate করা
      const orders = await Order.find({})
         .populate({
            path: "clientId",
            select: "name email avatar picture" // ইউজারের যে ফিল্ডগুলো লাগবে (avatar না থাকলে picture)
         })
         .sort({ createdAt: -1 }) // নতুন অর্ডারগুলো উপরে দেখানোর জন্য
         .lean(); // প্লেইন জাভাস্ক্রিপ্ট অবজেক্ট হিসেবে পাওয়ার জন্য

      // ২. ফ্রন্টএন্ডের স্ট্রাকচার অনুযায়ী ডাটা ফরম্যাট করা
      const formattedOrders = orders.map((order) => {
         // কয়টি ওপেন টিকেট আছে তা ক্যালকুলেট করা
         const activeTicketsCount = order.tickets
            ? order.tickets.filter(
                 (t) => t.status === "Open" || t.status === "In Progress"
              ).length
            : 0;

         //  const totalMilestones = order.milestones?.length || 0;
         //  // console.log(totalMilestones);
         //  const completedMilestones =
         //     order.milestones?.filter((m) => m.status === "Completed").length ||
         //     0;

         //  // যদি কোনো মাইলস্টোন না থাকে, তবে প্রগ্রেস ০%, নাহলে ক্যালকুলেট করবে
         //  const calculatedProgress =
         //     totalMilestones === 0
         //        ? 0
         //        : Math.round((completedMilestones / totalMilestones) * 100);
         //  // console.log(completedMilestones);
         //  // console.log(calculatedProgress);

         return {
            _id: order.orderRef, // ফ্রন্টএন্ডে আমরা _id হিসেবে ORD-XXXXXX দেখাচ্ছি
            databaseId: order._id.toString(), // আসল MongoDB ObjectId (যদি পরে লাগে)
            date: order.orderDate
               ? new Date(order.orderDate).toISOString()
               : null,
            dueDate: order.estimatedDelivery
               ? new Date(order.estimatedDelivery).toISOString()
               : null,

            // ক্লায়েন্টের ইনফরমেশন
            customer: {
               name: order.clientId?.name || "Unknown Client",
               email: order.clientId?.email || "No Email",
               // ডাটাবেসে ইউজারের ছবির ফিল্ডের নাম avatar বা picture যাই হোক না কেন, সেটা নিবে। না থাকলে ডিফল্ট দেখাবে।
               avatar:
                  order.clientId?.avatar ||
                  order.clientId?.picture ||
                  `https://ui-avatars.com/api/?name=${order.clientId?.name || "Client"}&background=random`
            },

            service: order.service?.heading || "Custom Service",

            milestones: order.milestones || [],
            priority: order.priority || "Normal",

            // বিলিং ইনফরমেশন
            billing: {
               total: order.billing?.totalAmount || 0,
               paid: order.billing?.paidAmount || 0,
               due: order.billing?.dueAmount || 0
            },

            status: order.status || "Pending",
            // progress:
            //    order.progress !== undefined
            //       ? order.progress
            //       : order.status === "Completed"
            //         ? 100
            //         : 0,
            // progress: calculatedProgress, // অটোমেটিক প্রগ্রেস ক্যালকুলেশন
            activeTickets: activeTicketsCount,
            hasReviewed: order.hasReviewed || false
         };
      });

      return { success: true, orders: formattedOrders };
   } catch (error) {
      console.error("Error fetching all orders:", error);
      return { success: false, error: "Failed to fetch orders.", orders: [] };
   }
}

export async function getOrderById(orderId) {
   try {
      await dbConnect();

      // ১. ডাটাবেস থেকে নির্দিষ্ট orderRef (যেমন: PO-798234) দিয়ে ডাটা খোঁজা
      const order = await Order.findOne({ orderRef: orderId })
         .populate({
            path: "clientId",
            select: "name email avatar picture"
         })
         .lean();

      if (!order) {
         return { success: false, error: "Order not found" };
      }

      // ২. ফ্রন্টএন্ডের জন্য ডাটা সিরিয়ালাইজ (ফরম্যাট) করা
      const formattedOrder = {
         _id: order.orderRef,
         databaseId: order._id.toString(),

         service: {
            heading: order.service?.heading || "",
            shortDesc: order.service?.shortDesc || "",
            picture: order.service?.picture || "",
            liveLink: order.service?.liveLink || ""
         },

         customer: {
            name: order.clientId?.name || "Unknown Client",
            email: order.clientId?.email || "No Email",
            avatar:
               order.clientId?.avatar ||
               order.clientId?.picture ||
               `https://ui-avatars.com/api/?name=${order.clientId?.name || "Client"}&background=random`
         },

         status: order.status || "Pending",
         progress:
            order.progress !== undefined
               ? order.progress
               : order.status === "Completed"
                 ? 100
                 : 0,
         priority: order.priority || "Normal",

         revisions: {
            allowed: order.revisions?.allowed || 3,
            used: order.revisions?.used || 0
         },

         orderDate: order.orderDate
            ? new Date(order.orderDate).toISOString()
            : null,
         estimatedDelivery: order.estimatedDelivery
            ? new Date(order.estimatedDelivery).toISOString()
            : null,

         //  billing: {
         //     invoiceId: order.billing?.invoiceId || "",
         //     totalAmount: order.billing?.totalAmount || 0,
         //     paidAmount: order.billing?.paidAmount || 0,
         //     dueAmount: order.billing?.dueAmount || 0,
         //     status: order.billing?.status || "Unpaid"
         //  },
         billing: {
            invoiceId: order.billing?.invoiceId || "",
            totalAmount: order.billing?.totalAmount || 0,
            paidAmount: order.billing?.paidAmount || 0,
            dueAmount: order.billing?.dueAmount || 0,
            status: order.billing?.status || "Unpaid",

            // 🔴 নতুন যুক্ত করা লাইন: ট্রানজেকশনগুলো ফ্রন্টএন্ডে পাঠানো
            transactions: (order.billing?.transactions || []).map((t) => ({
               id: t._id.toString(),
               transactionId: t.transactionId,
               amount: t.amount,
               method: t.method,
               status: t.status,
               submittedBy: t.submittedBy,
               date: t.date ? new Date(t.date).toISOString() : null,
               note: t.note || ""
            }))
         },

         // Array গুলো ম্যাপ করে Date এবং _id ফিক্স করা
         milestones: (order.milestones || []).map((m) => ({
            // id: m._id.toString(),
            id: m._id?.toString() || Math.random().toString(36).substring(7), // _id না থাকলে র‍্যান্ডম আইডি নিবে
            title: m.title,
            status: m.status,
            date: m.date
         })),

         tickets: (order.tickets || []).map((t) => ({
            // id: t.ticketId,
            id: t.ticketId || t._id?.toString() || "",
            subject: t.subject,
            priority: t.priority,
            status: t.status
         })),

         files: order.files || []
      };

      return { success: true, order: formattedOrder };
   } catch (error) {
      console.error("Error fetching single order:", error);
      return { success: false, error: "Failed to fetch order details." };
   }
}
