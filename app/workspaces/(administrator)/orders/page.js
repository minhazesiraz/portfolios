import { getAllOrders } from "@/app/queries/orders-qrs";
import AllOrdersTracking from "@/components/administrator/orders/orders-comps";

export default async function Page() {
   const ordersResponse = await getAllOrders();
   const orders = ordersResponse.success ? ordersResponse.orders : [];
   //  console.log("Fetched Orders:", orders);

   return <AllOrdersTracking orders={orders} />;
}
