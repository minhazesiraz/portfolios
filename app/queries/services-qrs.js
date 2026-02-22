import dbConnect from "@/config/db";
import Service from "@/models/Service";

export async function getServicesBySlug(slug) {
   await dbConnect();

   //  { slug, published: true }
   const services = await Service.findOne({ slug })
      // .populate("author", "name email picture")
      .lean();

   //  console.log(services);

   if (!services) return null;

   return {
      // _id: services._id,
      _id: services._id.toString(),
      heading: services.heading,
      subHeading: services.subHeading,
      // slug: services.slug,
      shortDesc: services.shortDesc,
      longDesc: services.longDesc,
      // tags: services.tags,
      // published: services.published,
      // thumbnail: services.thumbnail,
      icons: services.icons,
      picture: services.picture,
      features: services.features || []
      // author: {
      //    name: services.author.name || "Unnamed",
      //    email: services.author.email || "minhazesiraz@gmail.com",
      //    picture: services.author.picture || null
      // }
      // createdAt: services.createdAt.toISOString(),
      // updatedAt: services.updatedAt.toISOString()
   };
}

export async function getOthersServices(slug) {
   await dbConnect();

   const services = await Service.find({
      slug: { $ne: slug } // ❗ exclude current slug
   })
      .select("heading slug shortDesc icons picture")
      .lean();

   return services.map((service) => ({
      _id: service._id.toString(),
      heading: service.heading,
      // subHeading: service.subHeading,
      slug: service.slug,
      shortDesc: service.shortDesc,
      icons: service.icons,
      picture: service.picture
      // features: service.features || []
   }));
}
