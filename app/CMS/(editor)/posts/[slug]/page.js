import { getPostsBySlug } from "@/app/queries/blogs-qrs";
import ManageArticleComps from "@/components/editor/manage-article-comps";

// Assuming your dbConnect utility is in a separate file, e.g., lib/dbConnect.js
// If not, you can define it directly here or import it from blog-actions.js
// async function connectDB() {
//    if (mongoose.connections[0].readyState) {
//       // Use existing database connection if available
//       return;
//    }
//    try {
//       await mongoose.connect(process.env.MONGODB_URI); // Replace with your MongoDB URI
//       console.log("MongoDB connected successfully.");
//    } catch (error) {
//       console.error("MongoDB connection error:", error);
//       throw new Error("Failed to connect to the database.");
//    }
// }

/**
 * Server-side function to get a single blog post by its slug.
 * This is the function you provided.
 * @param {string} slug The slug of the blog post to fetch.
 * @returns {Promise<object|null>} The blog post object or null if not found.
 */
// export async function getPostsBySlug(slug) {
//    await connectDB(); // Ensure database connection is established

//    const blog = await Blog.findOne({ slug, published: true })
//       .populate("author", "name email picture")
//       .lean(); // .lean() converts Mongoose document to a plain JavaScript object

//    console.log("Fetched blog for edit:", blog);

//    if (!blog) return null;

//    return {
//       _id: blog._id.toString(), // Convert ObjectId to string for client-side
//       titles: blog.titles,
//       slug: blog.slug,
//       descriptions: blog.descriptions,
//       tags: blog.tags,
//       thumbnail: blog.thumbnail,
//       published: blog.published, // Include published status for pre-filling checkbox
//       author: {
//          name: blog.author?.name || "Unnamed",
//          email: blog.author?.email || "minhazesiraz@gmail.com",
//          picture: blog.author?.picture || null
//       },
//       createdAt: blog.createdAt.toISOString(), // Convert Date to ISO string
//       updatedAt: blog.updatedAt.toISOString() // Convert Date to ISO string
//    };
// }

/**
 * The Next.js Page component for editing a blog post.
 * This is a Server Component, meaning data fetching happens on the server.
 * @param {object} props.params Contains route parameters, e.g., { slug: 'my-blog-post' }
 */
export default async function ManageArticlePage({ params }) {
   const { slug } = await params;

   let article = null;
   try {
      article = await getPostsBySlug(slug);
   } catch (error) {
      console.error("Failed to fetch blog post:", error);
   }

   // If the blog post is not found, display an error message
   if (!article) {
      return (
         <main className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
            <p className="text-xl text-red-500 dark:text-red-400">
               Article not found or not published.
            </p>
         </main>
      );
   }

   // Pass the fetched article data to the client component
   return (
      <main>
         <ManageArticleComps article={article} />
      </main>
   );
}
