import { getStats } from "@/app/queries/charts-qrs";
import DesignateWithPieCharts from "./designate-with-pie-charts";

export default async function ChartsComps() {
   const stats = await getStats();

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
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-xs p-3">
                                 {/* 1/6 */}
                                 Total Users <br /> {stats.users.total}
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-xs p-3">
                                 {/* 2/6 */}
                                 Verified Users <br />
                                 {stats.users.verifiedUsers}
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-xs p-3">
                                 {/* 3/6 */}
                                 Unverified Users <br />
                                 {stats.users.unverifiedUsers}
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-xs p-3">
                                 {/* 4/6 */}
                                 Total Blogs <br /> {stats.blogs.total}
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-xs p-3">
                                 {/* 5/6 */}
                                 Published Blogs <br />{" "}
                                 {stats.blogs.totalPublished}
                              </div>
                              <div className="col-span-4 lg:col-span-2 bg-slate-800 rounded-xs p-3">
                                 {/* 6/6 */}
                                 Drafts Blogs <br /> {stats.blogs.totalDrafts}
                              </div>
                           </div>
                        </div>
                        {/* Column 1/3 */}
                        <div className="container px-6 m-auto">
                           <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                              <div className="col-span-4">
                                 {/* Column 1/3 */}
                                 <DesignateWithPieCharts stats={stats} />
                              </div>
                              <div className="col-span-4">Column 2/3</div>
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
