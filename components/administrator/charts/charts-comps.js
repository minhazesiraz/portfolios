import { getStats } from "@/app/queries/charts-qrs";
import { CgFormatSeparator } from "react-icons/cg";
import { FiUsers } from "react-icons/fi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { IoEllipseOutline } from "react-icons/io5";
import {
   MdOutlinePublishedWithChanges,
   MdOutlineUnpublished
} from "react-icons/md";
import { AuthorsBlogsWithBarCharts } from "./authors-blogs-with-bar-charts";
import AuthorsWithBarCharts from "./authors-with-bar-charts";
import BlogsWithLineCharts from "./blogs-with-line-charts";
import DesignateWithPieCharts from "./designate-with-pie-charts";

export default async function ChartsComps() {
   const stats = await getStats();
   //  console.log("Charts", stats);

   const { total, verifiedUsers, unverifiedUsers } = stats.users;
   const blogs = stats.blogs;
   const monthlyBlogsData = stats.blogs.monthlyCounts;
   const authorStatusData = stats.blogs.authorStatusCounts;

   return (
      <>
         <section>
            <div className="container px-6 m-auto md:pt-3 md:pb-3 pt-16">
               <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                  <div className="col-span-4 md:col-span-8 lg:col-span-12">
                     {/* Column 1/1 */}
                     <div>
                        {/* Column 1/6 */}
                        <div className="container px-6 m-auto">
                           <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12 text-xl text-center uppercase">
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-lg p-3 place-items-center">
                                 {/* 1/6 */}
                                 <FiUsers className="text-5xl text-blue-600 dark:text-blue-400" />
                                 <div className="text-center mt-2">
                                    <h3 className="text-lg font-medium text-white">
                                       Overall Users
                                    </h3>
                                    <p className="text-2xl font-bold mt-2">
                                       ({total})
                                    </p>
                                 </div>
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-lg p-3 place-items-center">
                                 {/* 2/6 */}
                                 <IoMdCheckmarkCircleOutline className="text-5xl text-blue-600 dark:text-blue-400" />
                                 <div className="text-center mt-2">
                                    <h3 className="text-lg font-medium text-white">
                                       Verified Users
                                    </h3>
                                    <p className="text-2xl font-bold mt-2">
                                       ({verifiedUsers})
                                    </p>
                                 </div>
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-lg p-3 place-items-center">
                                 {/* 3/6 */}
                                 <IoEllipseOutline className="text-5xl text-blue-600 dark:text-blue-400" />
                                 <div className="text-center mt-2">
                                    <h3 className="text-lg font-medium text-white">
                                       Unverified Users
                                    </h3>
                                    <p className="text-2xl font-bold mt-2">
                                       ({unverifiedUsers})
                                    </p>
                                 </div>
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-lg p-3 place-items-center">
                                 {/* 4/6 */}
                                 <CgFormatSeparator className="text-5xl text-blue-600 dark:text-blue-400" />
                                 <div className="text-center mt-2">
                                    <h3 className="text-lg font-medium text-white">
                                       Overall Blogs
                                    </h3>
                                    <p className="text-2xl font-bold mt-2">
                                       ({blogs.total})
                                    </p>
                                 </div>
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-lg p-3 place-items-center">
                                 {/* 5/6 */}
                                 <MdOutlinePublishedWithChanges className="text-5xl text-blue-600 dark:text-blue-400" />
                                 <div className="text-center mt-2">
                                    <h3 className="text-lg font-medium text-white">
                                       Published Blogs
                                    </h3>
                                    <p className="text-2xl font-bold mt-2">
                                       ({blogs.totalPublished})
                                    </p>
                                 </div>
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-lg p-3 place-items-center">
                                 {/* 6/6 */}
                                 <MdOutlineUnpublished className="text-5xl text-blue-600 dark:text-blue-400" />
                                 <div className="text-center mt-2">
                                    <h3 className="text-lg font-medium text-white">
                                       Draft Blogs
                                    </h3>
                                    <p className="text-2xl font-bold mt-2">
                                       ({blogs.totalDrafts})
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                        {/* Column 1/2 */}
                        <div className="container px-6 m-auto py-6">
                           <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                              <div className="col-span-4 lg:col-span-6">
                                 {/* Column 1/2 */}
                                 <AuthorsBlogsWithBarCharts
                                    authorStatusData={authorStatusData}
                                 />
                              </div>
                              <div className="col-span-4 lg:col-span-6">
                                 {/* Column 2/2 */}
                                 <BlogsWithLineCharts
                                    monthlyBlogsData={monthlyBlogsData}
                                 />
                              </div>
                           </div>
                        </div>
                        {/* Column 1/3 */}
                        <div className="container px-6 m-auto">
                           <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                              <div className="col-span-4">
                                 {/* Column 1/3 */}
                                 <DesignateWithPieCharts users={stats.users} />
                              </div>
                              <div className="col-span-4">
                                 {/* Column 2/3 */}
                                 <AuthorsWithBarCharts
                                    topAuthorsData={stats.blogs.topAuthors}
                                 />
                              </div>
                              <div className="col-span-4">Column 3/3</div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </>
   );
}
