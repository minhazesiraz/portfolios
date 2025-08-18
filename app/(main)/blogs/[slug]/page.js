import {
   getPostsBySlug,
   getRelevantBlogsByTags
} from "@/app/queries/blogs-qrs";
import CardOfSlugComps from "@/components/blogs/card-of-slug-comps";
import { notFound } from "next/navigation";

// export async function generateMetadata({ params }) {
//    //  const slug = params?.slug;

//    const { slug } = await params;

//    const blog = await getPostsBySlug(slug);

//    if (!blog) {
//       return {
//          title: "Blog not found",
//          description: "This blog does not exist or is no longer published."
//       };
//    }

//    const title = blog.title;
//    const description = blog.content.slice(0, 160);
//    const image = blog.thumbnail || "https://picsum.photos/id/1081/800/600";
//    const url = `https://qcet-cafe-pro.vercel.app/blogs/${slug}`;

//    return {
//       title,
//       description,
//       openGraph: {
//          title,
//          description,
//          type: "article",
//          url,
//          images: [
//             {
//                url: image,
//                width: 1200,
//                height: 630,
//                alt: title
//             }
//          ]
//       },
//       twitter: {
//          card: "summary_large_image",
//          title,
//          description,
//          images: [image]
//       }
//    };
// }

{
   /* <div className="mt-4">
   <Link
      href={`https://www.facebook.com/sharer/sharer.php?u=https://qcet-cafe-pro.vercel.app/blogs/${blog?.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
   >
      Share on Facebook
   </Link>
</div>; */
}

export async function generateMetadata({ params }) {
   const { slug } = await params;

   const posts = await getPostsBySlug(slug);

   if (!posts) {
      return {
         title: "Blog not found",
         description: "This blog does not exist or is no longer published."
      };
   }

   const titles = posts.titles;
   const descriptions = posts.descriptions.slice(0, 150);
   const images = posts.thumbnail || "https://picsum.photos/id/1081/800/600";
   const url = `${process.env.NEXT_PUBLIC_URL}/blogs/${slug}`;
   const tags = posts.tags?.join(", ") || "";
   const author = posts.author?.name || "Minhaz E Siraz";

   return {
      title: titles,
      description: descriptions,
      authors: [{ name: author }],
      keywords: tags,
      robots: {
         index: true,
         follow: true
      },
      openGraph: {
         title: titles,
         description: descriptions,
         url,
         type: "article",
         images: [
            {
               url: images,
               width: 1200,
               height: 630,
               alt: titles
            }
         ],
         tags
      },
      twitter: {
         card: "summary_large_image",
         title: titles,
         description: descriptions,
         images: [images],
         url
      },
      alternates: {
         canonical: url
      }
   };
}

export default async function DetailsPage({ params }) {
   const { slug } = await params;

   const posts = await getPostsBySlug(slug);

   if (!posts) return notFound();

   const relatedBlogs = await getRelevantBlogsByTags({
      tags: posts.tags,
      excludeSlug: posts.slug,
      limit: 3
   });

   return (
      // <div className="max-w-3xl mx-auto px-4 py-12 lg:py-20 space-y-10">
      //    {/* Main Blog Content */}
      //    <div>
      //       <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      //       <p className="text-gray-500 text-sm mb-2">
      //          Published on: {new Date(blog.createdAt).toLocaleDateString()}
      //       </p>

      //       <div
      //          className="prose max-w-none"
      //          //  dangerouslySetInnerHTML={{ __html: blog.content }}
      //       />
      //    </div>

      //    {/* Related Blogs */}
      //    {relatedBlogs.length > 0 && (
      //       <div className="border-t pt-8">
      //          <h2 className="text-xl font-semibold mb-4">Related Blogs</h2>
      //          <ul className="space-y-4">
      //             {relatedBlogs.map((rel) => (
      //                <li key={rel._id}>
      //                   <Link
      //                      href={`/blogs/${rel.slug}`}
      //                      className="text-blue-600 hover:underline"
      //                   >
      //                      {rel.titles}
      //                   </Link>
      //                </li>
      //             ))}
      //          </ul>
      //       </div>
      //    )}
      // </div>
      <>
         <CardOfSlugComps
            posts={posts}
            relevant_blogs={relatedBlogs}
            slug={slug}
         />
      </>
   );
}
