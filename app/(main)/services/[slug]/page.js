import { getServicesBySlug } from "@/app/queries/services-qrs";
import CardOfSlugComps from "@/components/services/card-of-slug-comps";
import { notFound } from "next/navigation"; // Keep notFound if you intend to use it

export default async function ServicesDetails({ params }) {
   const { slug } = await params; // No need for 'await' with params

   const services = await getServicesBySlug(slug);

   // You should definitely use notFound() here if the service isn't found
   if (!services) {
      console.log(`Service with slug: ${slug} not found.`);
      return notFound();
   }

   return (
      <>
         <div className="min-h-screen py-20">
            {" "}
            {/* Changed h-screen to min-h-screen for better content display */}
            <CardOfSlugComps services={services} />
         </div>
      </>
   );
}
