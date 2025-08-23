// import { getPostsBySlug } from "@/app/queries/blogs-qrs";
import Mdx from "@/components/blogs/Mdx";
import ShareComps from "@/components/blogs/share-comps";
import Image from "next/image";
import Link from "next/link";

// export async function generateMetadata({ params }) {
//    const { slug } = await params;

//    const posts = await getPostsBySlug(slug);

//    if (!posts) {
//       return {
//          titles: "Blog not found",
//          descriptions: "This blog does not exist or is no longer published."
//       };
//    }

//    const titles = posts.titles;
//    const descriptions = posts.descriptions.slice(0, 150);
//    const images = posts.thumbnail || "https://picsum.photos/id/1081/800/600";
//    const url = `${process.env.NEXT_PUBLIC_URL}/blogs/${slug}`;

//    return {
//       title: titles,
//       description: descriptions,
//       openGraph: {
//          title: titles,
//          description: descriptions,
//          type: "article",
//          url,
//          images: [
//             {
//                url: images,
//                width: 1200,
//                height: 630,
//                alt: titles
//             }
//          ]
//       },
//       twitter: {
//          card: "summary_large_image",
//          title: titles,
//          description: descriptions,
//          images: [images]
//       }
//    };
// }

const CardOfSlugComps = ({ posts, relevant_blogs, slug }) => {
   console.log("CardOfSlugComps posts:", posts);
   return (
      <section>
         <div className="container px-6 py-16 lg:py-20 mx-auto">
            <div className="lg:flex lg:-mx-6">
               <div className="lg:w-3/4 lg:px-6">
                  {/* Share */}
                  {/* <div className="relative">
                     <Image
                        className="object-cover object-center w-full h-80 xl:h-[28rem] rounded-xl"
                        src="https://images.unsplash.com/photo-1624996379697-f01d168b1a52?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                        alt="Laptop with UI design"
                        width={1470}
                        height={448} // Approximately 28rem in pixels (1rem = 16px, 28*16 = 448)
                     />
                     <div className="absolute left-0 bottom-0">
                        <ShareComps />
                     </div>
                  </div> */}
                  <div className="relative">
                     <Image
                        className="object-cover object-center w-full h-80 xl:h-[28rem] rounded-xl"
                        // src="https://images.unsplash.com/photo-1624996379697-f01d168b1a52?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                        src={posts.thumbnail}
                        alt="Laptop with UI design"
                        width={1470}
                        height={448} // Approximately 28rem in pixels (1rem = 16px, 28*16 = 448)
                     />

                     {/* ShareComps inside image container, bottom-left corner */}
                     <div className="absolute bottom-4 left-4 z-10">
                        <ShareComps posts={posts} slug={slug} />
                     </div>
                  </div>

                  <div>
                     {/* <p className="mt-6 text-sm text-blue-500 uppercase">
                        Want to know
                     </p> */}

                     <h1 className="max-w-lg mt-4 text-2xl font-semibold leading-tight text-gray-800 dark:text-white">
                        {/* What do you want to know about UI */}
                        {posts.titles}
                     </h1>

                     {/* <p className="mt-6">{posts.descriptions}</p> */}
                     <div className="mt-6">
                        <Mdx source={posts.content} />
                     </div>

                     <div className="flex items-center mt-6">
                        <Image
                           className="object-cover object-center w-10 h-10 rounded-full"
                           src="https://images.unsplash.com/photo-1531590878845-12627191e687?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80"
                           alt="Amelia Anderson profile picture"
                           width={40}
                           height={40}
                        />

                        <div className="mx-4">
                           <h1 className="text-sm text-gray-700 dark:text-gray-200">
                              {/* Amelia. Anderson */}
                              {posts.author.name}
                           </h1>
                           <p className="text-sm text-gray-500 dark:text-gray-400">
                              Lead Developer
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="mt-8 lg:w-1/4 lg:mt-0 lg:px-6">
                  {relevant_blogs.map((posts, i) => (
                     <div key={i} className="mb-6">
                        <h3 className="text-blue-500 capitalize">
                           {posts.titles}
                        </h3>

                        <Link
                           href={`${posts.slug}`}
                           className="block mt-2 font-medium text-gray-700 hover:underline hover:text-gray-500 dark:text-gray-400"
                        >
                           {posts.descriptions.slice(0, 50)}...
                        </Link>

                        {/* ✅ hr will not render after last item */}
                        {i !== relevant_blogs.length - 1 && (
                           <hr className="my-6 border-gray-200 dark:border-gray-700" />
                        )}
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
};

export default CardOfSlugComps;
