import { getOrderById } from "@/app/queries/orders-qrs";
import SingleOrderManage from "@/components/administrator/orders/orders-tracking-comps";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
   // 🔴 FIX: params কে আগে await করে নিতে হবে
   const resolvedParams = await params;
   const _id = resolvedParams._id;

   // ডাটাবেস থেকে ডাটা ফেচ করা
   const response = await getOrderById(_id);

   // যদি ডাটাবেসে এই আইডির কোনো অর্ডার না থাকে, তবে 404 Not Found পেজে পাঠিয়ে দিবে
   if (!response.success || !response.order) {
      return notFound();
   }

   return <SingleOrderManage initialData={response.order} />;
}
