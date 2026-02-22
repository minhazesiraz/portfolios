// import { getPostsBySlug } from "@/app/queries/blogs-qrs";
import Markdown_eXtended_Comps from "@/components/blogs/Markdown-eXtended-Comps";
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

const CardOfSlugComps = ({ posts, related_posts, slug }) => {
   console.log("CardOfSlugComps posts:", related_posts);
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
                        className="object-cover object-center w-full h-80 xl:h-[28rem] rounded-md"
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
                        <Markdown_eXtended_Comps source={posts.content} />
                     </div>

                     <div className="flex items-center mt-6">
                        <Image
                           className="object-cover object-center w-10 h-10 rounded-full"
                           //  src="https://images.unsplash.com/photo-1531590878845-12627191e687?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80"
                           src={
                              posts.author.picture ||
                              "https://images.unsplash.com/photo-1531590878845-12627191e687?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80"
                           }
                           alt="Amelia Anderson profile picture"
                           width={40}
                           height={40}
                        />

                        <div className="mx-4">
                           <h1 className="text-sm text-gray-700 dark:text-gray-200">
                              {/* Amelia. Anderson */}
                              {posts.author?.name || "Anonymous"}
                           </h1>
                           <p className="text-sm text-gray-500 dark:text-gray-400">
                              {posts.author.role === "admin"
                                 ? "MERN Dev"
                                 : posts.author.role === "editor"
                                   ? "Moderator"
                                   : "Anonymous"}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="mt-8 lg:w-1/4 lg:mt-0 lg:px-6">
                  <h3 className="text-2xl uppercase mb-6 font-bold tracking-wider">
                     Related posts
                  </h3>
                  {related_posts.map((posts, i) => (
                     <div key={i} className="mb-6">
                        <Image
                           src={posts.thumbnail}
                           alt={posts.titles}
                           width={400}
                           height={250}
                           className="w-full h-40 object-cover rounded-md mb-4"
                        />
                        <Link
                           href={`${posts.slug}`}
                           className="text-blue-500 capitalize hover:underline hover:text-blue-700 font-semibold"
                        >
                           {posts.titles}
                        </Link>

                        {/* <p className="block mt-2 text-gray-700 dark:text-gray-400">
                           {posts.descriptions.slice(0, 100)}...
                        </p> */}
                        <div>
                           <div className="flex items-center gap-1.5 mt-4">
                              {/* <Image
                                 className="object-cover object-center w-8 h-8 rounded-full"
                                 //  src="https://images.unsplash.com/photo-1531590878845-12627191e687?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80"
                                 src={
                                    posts.author.picture ||
                                    "https://images.unsplash.com/photo-1531590878845-12627191e687?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80"
                                 }
                                 alt="Amelia Anderson profile picture"
                                 width={32}
                                 height={32}
                              /> */}

                              <h1 className="text-sm text-gray-700 dark:text-gray-200">
                                 {/* Amelia. Anderson */}
                                 By {posts.author?.name || "Anonymous"} (
                                 {posts.author?.role === "admin"
                                    ? "MERN Dev"
                                    : posts.author?.role === "editor"
                                      ? "Moderator"
                                      : "Anonymous"}
                                 )
                              </h1>
                              <span> • </span>
                              <span>
                                 {posts?.createdAt
                                    ? new Date(
                                         posts?.createdAt
                                      ).toLocaleDateString("en-GB", {
                                         year: "2-digit",
                                         month: "2-digit",
                                         day: "2-digit",
                                         //  weekday: "short",
                                         hour: "2-digit",
                                         minute: "2-digit"
                                      })
                                    : "N/A"}
                              </span>
                              {/* <p className="text-sm text-gray-500 dark:text-gray-400">
                                 {posts.author.role === "admin"
                                    ? "MERN Dev"
                                    : posts.author.role === "editor"
                                    ? "Moderator"
                                    : "Anonymous"}
                              </p> */}
                           </div>
                        </div>

                        {/* ✅ hr will not render after last item */}
                        {i !== related_posts.length - 1 && (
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
