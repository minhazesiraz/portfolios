import dbConnect from "@/config/db";
import Service from "@/models/Service";

export async function getServicesBySlug(slug) {
   await dbConnect();

   //  { slug, published: true }
   const services = await Service.findOne({ slug })
      // .populate("author", "name email picture")
      .lean();

   console.log(services);

   if (!services) return null;

   return {
      // _id: services._id,
      _id: services._id.toString(),
      heading: services.heading,
      // slug: services.slug,
      shortDesc: services.shortDesc,
      longDesc: services.longDesc,
      // tags: services.tags,
      // published: services.published,
      // thumbnail: services.thumbnail,
      picture: services.picture
      // author: {
      //    name: services.author.name || "Unnamed",
      //    email: services.author.email || "minhazesiraz@gmail.com",
      //    picture: services.author.picture || null
      // }
      // createdAt: services.createdAt.toISOString(),
      // updatedAt: services.updatedAt.toISOString()
   };
}
