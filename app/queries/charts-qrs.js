import dbConnect from "@/config/db";
import Blog from "@/models/Blog";
import User from "@/models/User";

/* =========================================================
   1. User Statistics
   ========================================================= */

/**
 * Fetches total number of users.
 * @returns {Promise<number>} Total number of users.
 */
export async function getTotalUsers() {
   await dbConnect();
   try {
      const totalUsers = await User.countDocuments({});
      return totalUsers;
   } catch (error) {
      console.error("Error fetching total users:", error);
      throw new Error("Failed to fetch total users.");
   }
}

/**
 * Fetches the count of verified and unverified users.
 * @returns {Promise<{verifiedUsers: number, unverifiedUsers: number}>} User verification counts.
 */
export async function getUserVerificationCounts() {
   await dbConnect();
   try {
      const counts = await User.aggregate([
         {
            $group: {
               _id: "$isVerified",
               count: { $sum: 1 }
            }
         }
      ]);

      const verifiedUsers = counts.find((c) => c._id === true)?.count || 0;
      const unverifiedUsers = counts.find((c) => c._id === false)?.count || 0;

      return { verifiedUsers, unverifiedUsers };
   } catch (error) {
      console.error("Error fetching user verification counts:", error);
      throw new Error("Failed to fetch user verification counts.");
   }
}

/**
 * Fetches the count of users by their role (admin, editor, subscriber).
 * @returns {Promise<{[role: string]: number}>} User counts by role.
 */
export async function getUserRoleCounts() {
   await dbConnect();
   try {
      const roleCounts = await User.aggregate([
         {
            $group: {
               _id: "$role",
               count: { $sum: 1 }
            }
         },
         {
            $project: {
               _id: 0,
               role: "$_id",
               count: 1
            }
         }
      ]);

      // Transform array of objects into a more accessible object (e.g., {admin: 5, editor: 10})
      const result = {};
      roleCounts.forEach((item) => {
         result[item.role] = item.count;
      });

      // Ensure all roles are present, even if count is 0
      const allRoles = ["admin", "editor", "subscriber"];
      allRoles.forEach((role) => {
         if (!(role in result)) {
            result[role] = 0;
         }
      });

      return result;
   } catch (error) {
      console.error("Error fetching user role counts:", error);
      throw new Error("Failed to fetch user role counts.");
   }
}

/* =========================================================
   2. Blog Statistics
   ========================================================= */

/**
 * Fetches the total number of blogs.
 * @returns {Promise<number>} Total number of blogs.
 */
export async function getTotalBlogs() {
   await dbConnect();
   try {
      const totalBlogs = await Blog.countDocuments({});
      return totalBlogs;
   } catch (error) {
      console.error("Error fetching total blogs:", error);
      throw new Error("Failed to fetch total blogs.");
   }
}

/**
 * Fetches the count of published and draft blogs.
 * @returns {Promise<{totalPublished: number, totalDrafts: number}>} Blog status counts.
 */
export async function getBlogStatusCounts() {
   await dbConnect();
   try {
      const counts = await Blog.aggregate([
         {
            $group: {
               _id: "$published",
               count: { $sum: 1 }
            }
         }
      ]);

      const totalPublished = counts.find((c) => c._id === true)?.count || 0;
      const totalDrafts = counts.find((c) => c._id === false)?.count || 0;

      return { totalPublished, totalDrafts };
   } catch (error) {
      console.error("Error fetching blog status counts:", error);
      throw new Error("Failed to fetch blog status counts.");
   }
}

/**
 * Fetches the count of blogs per author, ordered by blog count (descending).
 * Includes author's name and email.
 * @returns {Promise<Array<{authorId: string, authorName: string, authorEmail: string, blogCount: number}>>}
 */
export async function getAuthorBlogCounts() {
   await dbConnect();
   try {
      const authorBlogCounts = await Blog.aggregate([
         {
            $group: {
               _id: "$author",
               blogCount: { $sum: 1 }
            }
         },
         {
            $lookup: {
               from: "users", // Collection name for the User model (usually pluralized lowercase)
               localField: "_id",
               foreignField: "_id",
               as: "authorDetails"
            }
         },
         {
            $unwind: "$authorDetails"
         },
         {
            $project: {
               _id: 0,
               authorId: "$_id",
               authorName: "$authorDetails.name",
               authorEmail: "$authorDetails.email",
               blogCount: 1
            }
         },
         {
            $sort: { blogCount: -1 }
         }
      ]);
      return authorBlogCounts;
   } catch (error) {
      console.error("Error fetching author blog counts:", error);
      throw new Error("Failed to fetch author blog counts.");
   }
}

/**
 * Fetches the top N authors based on the count of their blogs.
 * @param {number} limit - The number of top authors to return (default: 10).
 * @returns {Promise<Array<{authorId: string, authorName: string, authorEmail: string, blogCount: number}>>}
 */
// export async function getTopAuthorsByBlogCount(limit = 10) {
//    await dbConnect();
//    try {
//       const topAuthors = await Blog.aggregate([
//          {
//             $group: {
//                _id: "$author",
//                blogCount: { $sum: 1 }
//             }
//          },
//          {
//             $lookup: {
//                from: "users", // Collection name for the User model (usually pluralized lowercase)
//                localField: "_id",
//                foreignField: "_id",
//                as: "authorDetails"
//             }
//          },
//          {
//             $unwind: "$authorDetails"
//          },
//          {
//             $project: {
//                _id: 0,
//                authorId: "$_id",
//                authorName: "$authorDetails.name",
//                authorEmail: "$authorDetails.email",
//                blogCount: 1
//             }
//          },
//          {
//             $sort: { blogCount: -1 }
//          },
//          {
//             $limit: limit
//          }
//       ]);
//       return topAuthors;
//    } catch (error) {
//       console.error(
//          `Error fetching top ${limit} authors by blog count:`,
//          error
//       );
//       throw new Error(`Failed to fetch top ${limit} authors by blog count.`);
//    }
// }

/**
 * Fetches the top N authors based on the count of their blogs.
 * @param {number} limit - The number of top authors to return (default: 10).
 * @returns {Promise<Array<{authorId: string, authorName: string, authorEmail: string, blogCount: number}>>}
 */
export async function getTopAuthorsByBlogCount(limit = 10) {
   await dbConnect();
   try {
      const topAuthors = await Blog.aggregate([
         {
            $group: {
               _id: "$author",
               blogCount: { $sum: 1 }
            }
         },
         {
            $lookup: {
               from: "users", // Collection name for the User model
               localField: "_id",
               foreignField: "_id",
               as: "authorDetails"
            }
         },
         {
            $unwind: "$authorDetails"
         },
         {
            $project: {
               _id: 0,
               // Convert ObjectId to string here
               authorId: { $toString: "$_id" }, // Convert ObjectId to string
               authorName: "$authorDetails.name",
               authorEmail: "$authorDetails.email",
               blogCount: 1
            }
         },
         {
            $sort: { blogCount: -1 }
         },
         {
            $limit: limit
         }
      ]); // Removed .lean()

      return topAuthors;
   } catch (error) {
      console.error(
         `Error fetching top ${limit} authors by blog count:`,
         error
      );
      throw new Error(`Failed to fetch top ${limit} authors by blog count.`);
   }
}

/**
 * Fetches the count of draft and published blogs for each author.
 * Includes author's name and email.
 * @returns {Promise<Array<{authorId: string, authorName: string, authorEmail: string, draftCount: number, publishedCount: number}>>}
 */
export async function getAuthorBlogStatusCounts() {
   await dbConnect();
   try {
      const authorBlogStatusCounts = await Blog.aggregate([
         {
            $group: {
               _id: {
                  author: "$author",
                  published: "$published"
               },
               count: { $sum: 1 }
            }
         },
         {
            $group: {
               _id: "$_id.author",
               draftCount: {
                  $sum: {
                     $cond: [{ $eq: ["$_id.published", false] }, "$count", 0]
                  }
               },
               publishedCount: {
                  $sum: {
                     $cond: [{ $eq: ["$_id.published", true] }, "$count", 0]
                  }
               },
               totalBlogCount: { $sum: "$count" } // Optional: total for each author
            }
         },
         {
            $lookup: {
               from: "users", // Collection name for the User model
               localField: "_id",
               foreignField: "_id",
               as: "authorDetails"
            }
         },
         {
            $unwind: "$authorDetails"
         },
         {
            $project: {
               _id: 0,
               authorId: { $toString: "$_id" }, // Convert ObjectId to string
               authorName: "$authorDetails.name",
               authorEmail: "$authorDetails.email",
               draftCount: 1,
               publishedCount: 1,
               totalBlogCount: 1 // Include if needed
            }
         },
         {
            $sort: { totalBlogCount: -1 } // Sort by total blog count for easy review
         }
      ]);

      return authorBlogStatusCounts;
   } catch (error) {
      console.error("Error fetching author blog status counts:", error);
      throw new Error("Failed to fetch author blog status counts.");
   }
}

/**
 * Fetches the number of blogs created per month for a given year.
 * @param {number} year - The year to query (defaults to current year).
 * @returns {Promise<Array<{month: number, monthName: string, count: number}>>} Monthly blog counts.
 */
export async function getMonthlyBlogCounts(year = new Date().getFullYear()) {
   await dbConnect();
   try {
      const monthlyCounts = await Blog.aggregate([
         {
            $match: {
               createdAt: {
                  $gte: new Date(year, 0, 1),
                  $lt: new Date(year + 1, 0, 1)
               }
            }
         },
         {
            $group: {
               _id: {
                  month: { $month: "$createdAt" }
               },
               count: { $sum: 1 }
            }
         },
         {
            $project: {
               _id: 0,
               month: "$_id.month",
               count: 1
            }
         },
         {
            $sort: { month: 1 } // Sort by month number
         }
      ]);

      // Map month numbers to names for better readability in charts
      const monthNames = [
         "January",
         "February",
         "March",
         "April",
         "May",
         "June",
         "July",
         "August",
         "September",
         "October",
         "November",
         "December"
      ];

      const result = Array.from({ length: 12 }, (_, i) => ({
         month: i + 1,
         monthName: monthNames[i],
         count: 0
      }));

      monthlyCounts.forEach((item) => {
         const index = item.month - 1;
         if (result[index]) {
            result[index].count = item.count;
         }
      });

      return result;
   } catch (error) {
      console.error(`Error fetching monthly blog counts for ${year}:`, error);
      throw new Error(`Failed to fetch monthly blog counts for ${year}.`);
   }
}

/* =========================================================
   3. Combined Statistics
   ========================================================= */

/**
 * Fetches a comprehensive set of dashboard statistics in a single call.
 * @param {number} topAuthorsLimit - Limit for top authors (default: 5).
 * @param {number} monthlyBlogYear - Year for monthly blog counts (default: current year).
 * @returns {Promise<Object>} An object containing various dashboard data.
 */
export async function getStats(
   topAuthorsLimit = 5,
   monthlyBlogYear = new Date().getFullYear()
) {
   await dbConnect();
   try {
      const [
         totalUsers,
         userVerificationCounts,
         userRoleCounts,
         totalBlogs,
         blogStatusCounts,
         authorBlogCounts,
         topAuthors,
         monthlyBlogCounts,
         authorBlogStatusCounts
      ] = await Promise.all([
         getTotalUsers(),
         getUserVerificationCounts(),
         getUserRoleCounts(),
         getTotalBlogs(),
         getBlogStatusCounts(),
         getAuthorBlogCounts(),
         getTopAuthorsByBlogCount(topAuthorsLimit),
         getMonthlyBlogCounts(monthlyBlogYear),
         getAuthorBlogStatusCounts()
      ]);

      return {
         users: {
            total: totalUsers,
            ...userVerificationCounts,
            roles: userRoleCounts
         },
         blogs: {
            total: totalBlogs,
            ...blogStatusCounts,
            authorCounts: authorBlogCounts, // All author counts
            topAuthors: topAuthors, // Top N authors
            monthlyCounts: monthlyBlogCounts,
            authorStatusCounts: authorBlogStatusCounts
         }
         // Add more combined stats here if needed
      };
   } catch (error) {
      console.error("Error fetching dashboard statistics:", error);
      throw new Error("Failed to fetch dashboard statistics.");
   }
}
