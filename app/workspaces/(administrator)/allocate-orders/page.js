import { getServices } from "@/app/queries/services-qrs";
import { getSubscribers } from "@/app/queries/user-qrs";
import AllocateOrders from "@/components/administrator/allocate-orders/allocate-orders";

export default async function Page() {
   const users = await getSubscribers();
   const servicesResponse = await getServices();
   const services = servicesResponse.success ? servicesResponse.services : [];
   //  console.log("Fetched subscribers in allocate orders page:", users);
   //  console.log("Fetched services in allocate orders page:", services);

   return <AllocateOrders users={users} services={services} />;
}
