// import { updateUserRole } from "@/app/actions/administrator/user-acts";
// import { getSpecificUser } from "@/app/queries/user-qrs";
// import { convertsAMongoDoc } from "@/utils/converts-a-mongodb-doc";
// import Image from "next/image";
// import { notFound } from "next/navigation";

// const acceptLabels = ["admin", "editor", "subscriber"];

// export default async function UserDetailPage({ params }) {
//    const { _id } = await params;
//    const userData = await getSpecificUser(_id);
//    //  console.log("detail page:", user);

//    if (!userData) notFound();

//    const user = convertsAMongoDoc(userData); // Convert _id, date fields etc.

//    return (
//       <section className="container px-6 md:pt-3 md:pb-3 pt-14 mx-auto">
//          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
//             {user.name}
//          </h1>

//          <div className="rounded-xs shadow">
//             <div className="flex items-center mb-4 bg-white dark:bg-gray-800 py-1.5 rounded-xs">
//                <Image
//                   src={user.picture || "https://i.ibb.co/4pDNDk1/avatar.png"}
//                   alt={`${user.name}'s avatar`}
//                   width={60}
//                   height={60}
//                   className="rounded-full mr-4"
//                />
//                <div>
//                   <p className="text-gray-800 dark:text-gray-200 text-lg font-medium">
//                      {user.name}
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">
//                      {user.email}
//                   </p>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">
//                      Labels:{" "}
//                      <span className="font-semibold text-blue-500 capitalize">
//                         {user.role}
//                      </span>
//                   </p>
//                </div>
//             </div>

//             {/* FORM to update user role */}
//             <form action={updateUserRole} className="space-y-4">
//                <input
//                   type="hidden"
//                   name="_id"
//                   value={user._id}
//                   //  value={user._id.toString()}
//                />

//                <div>
//                   <label
//                      htmlFor="role"
//                      className="block text-sm font-medium text-gray-700 dark:text-gray-200"
//                   >
//                      Labels As:
//                   </label>
//                   <select
//                      id="role"
//                      name="role"
//                      defaultValue={user.role}
//                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 border rounded-xs"
//                   >
//                      {acceptLabels.map((labels) => (
//                         <option key={labels} value={labels}>
//                            {labels.charAt(0).toUpperCase() + labels.slice(1)}
//                         </option>
//                      ))}
//                   </select>
//                </div>

//                <button
//                   type="submit"
//                   className="px-6 py-2 leading-5 text-white transition-colors duration-200 transform bg-blue-500 hover:bg-blue-600 focus:outline-none focus:bg-blue-600 cursor-pointer w-full rounded-xs"
//                >
//                   UPDATE LABELS
//                </button>
//             </form>
//          </div>
//       </section>
//    );
// }

// export async function generateMetadata({ params }) {
//    const { _id } = await params;
//    const user = await getSpecificUser(_id);
//    if (!user) return { title: "User Not Found" };
//    return { title: `${user.name} | Minhaz E Siraz` };
// }

import { updateUserRole } from "@/app/actions/administrator/user-acts";
import { getSpecificUser } from "@/app/queries/user-qrs";
import { convertsAMongoDoc } from "@/utils/converts-a-mongodb-doc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const acceptLabels = ["admin", "editor", "subscriber"];

export default async function UserDetailPage({ params }) {
   const { _id } = await params;
   const userData = await getSpecificUser(_id);

   if (!userData) notFound();

   const user = convertsAMongoDoc(userData);

   // Format the date if it exists
   const joinedDate = user.createdAt
      ? new Date(user.createdAt).toLocaleDateString(undefined, {
           year: "numeric",
           month: "long",
           day: "numeric"
        })
      : "Unknown";

   return (
      <section className="container px-4 sm:px-6 py-10 mx-auto max-w-5xl animate-in fade-in duration-300">
         {/* Page Header with Back Button */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Customer Profile
               </h1>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Manage user roles and view account details.
               </p>
            </div>
            <Link
               href="/workspaces/users"
               className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
               &larr; Back to all users
            </Link>
         </div>

         <div className="grid md:grid-cols-12 gap-6">
            {/* ========================================== */}
            {/* LEFT COLUMN: USER INFO                     */}
            {/* ========================================== */}
            <div className="md:col-span-8 space-y-6">
               {/* 1. Identity Card */}
               <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md shadow-sm p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Avatar keeps rounded-full as it's a standard for profile pictures */}
                  <div className="flex-shrink-0 relative w-24 h-24 rounded-full border-4 border-white/60 dark:border-gray-700 shadow-md overflow-hidden">
                     <Image
                        src={
                           user.picture ||
                           user.avatar ||
                           "https://i.ibb.co/4pDNDk1/avatar.png"
                        }
                        alt={`${user.name}'s avatar`}
                        fill
                        className="object-cover"
                     />
                  </div>
                  <div className="text-center sm:text-left flex-grow w-full">
                     <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-4 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                           {user.name}
                        </h2>
                        <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded-md border border-blue-200 dark:border-blue-800/50 capitalize w-max mx-auto sm:mx-0">
                           {user.role}
                        </span>
                     </div>
                     <p className="text-gray-600 dark:text-gray-300 mb-5">
                        {user.email}
                     </p>

                     <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700/50 text-sm">
                        <div>
                           <p className="text-gray-500 dark:text-gray-400 font-medium">
                              User ID
                           </p>
                           <p className="text-gray-900 dark:text-white font-mono text-xs mt-1 bg-gray-100 dark:bg-gray-800/50 px-2 py-1 rounded-md inline-block">
                              {user._id}
                           </p>
                        </div>
                        <div>
                           <p className="text-gray-500 dark:text-gray-400 font-medium">
                              Member Since
                           </p>
                           <p className="text-gray-900 dark:text-white mt-1">
                              {joinedDate}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* 2. Extended Contact & Additional Info */}
               <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700/50 pb-2">
                     Contact & Additional Info
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-y-5 gap-x-6 text-sm">
                     <div>
                        <p className="text-gray-500 dark:text-gray-400 mb-1">
                           Status
                        </p>
                        <p className="font-medium text-green-600 dark:text-green-400 flex items-center gap-1.5">
                           <span className="w-2 h-2 rounded-full bg-green-500"></span>{" "}
                           Active
                        </p>
                     </div>
                     <div>
                        <p className="text-gray-500 dark:text-gray-400 mb-1">
                           Email Verification
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                           {user.isVerified ? "Verified ✅" : "Unverified ⚠️"}
                        </p>
                     </div>
                     <div>
                        <p className="text-gray-500 dark:text-gray-400 mb-1">
                           Phone Number
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                           {user.phone || "Not provided"}
                        </p>
                     </div>
                     <div>
                        <p className="text-gray-500 dark:text-gray-400 mb-1">
                           Location / Country
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                           {user.location || "Not provided"}
                        </p>
                     </div>
                     <div>
                        <p className="text-gray-500 dark:text-gray-400 mb-1">
                           Company
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                           {user.company || "Not provided"}
                        </p>
                     </div>
                     <div>
                        <p className="text-gray-500 dark:text-gray-400 mb-1">
                           Total Orders
                        </p>
                        <p className="font-medium text-blue-600 dark:text-blue-400">
                           {user.totalOrders || "0"} Orders
                        </p>
                     </div>
                     {user.website && (
                        <div className="sm:col-span-2">
                           <p className="text-gray-500 dark:text-gray-400 mb-1">
                              Website
                           </p>
                           <a
                              href={user.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-blue-600 hover:underline"
                           >
                              {user.website}
                           </a>
                        </div>
                     )}
                  </div>
               </div>
            </div>

            {/* ========================================== */}
            {/* RIGHT COLUMN: ACTIONS                      */}
            {/* ========================================== */}
            <div className="md:col-span-4 space-y-6">
               {/* 1. Quick Actions (Link to Orders) */}
               <div className="bg-blue-50/50 dark:bg-blue-900/10 backdrop-blur-md border border-blue-200/50 dark:border-blue-800/30 rounded-md shadow-sm p-6">
                  <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-2">
                     Quick Actions
                  </h3>
                  <p className="text-sm text-blue-800/70 dark:text-blue-200/70 mb-5">
                     Assign a new project or record a payment for this user.
                  </p>

                  <Link
                     href="/workspaces/admin/orders"
                     className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-md font-medium transition-all shadow-md active:scale-95"
                  >
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-5 h-5"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           d="M12 4.5v15m7.5-7.5h-15"
                        />
                     </svg>
                     Assign New Order
                  </Link>
               </div>

               {/* 2. Role Management Form */}
               <div className="bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-gray-600/50 rounded-md shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700/50 pb-2">
                     Danger Zone: Role
                  </h3>

                  <form action={updateUserRole} className="space-y-5">
                     <input type="hidden" name="_id" value={user._id} />

                     <div>
                        <label
                           htmlFor="role"
                           className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
                        >
                           Change Access Level
                        </label>
                        <select
                           id="role"
                           name="role"
                           defaultValue={user.role}
                           className="w-full px-4 py-2.5 bg-white/60 dark:bg-black/40 backdrop-blur-sm border border-white/50 dark:border-gray-600/50 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-gray-100"
                        >
                           {acceptLabels.map((label) => (
                              <option key={label} value={label}>
                                 {label.charAt(0).toUpperCase() +
                                    label.slice(1)}
                              </option>
                           ))}
                        </select>
                        <p className="text-xs text-red-500/80 mt-2">
                           Warning: Changing a role grants or revokes CMS
                           access.
                        </p>
                     </div>

                     <button
                        type="submit"
                        className="w-full bg-gray-800 dark:bg-gray-200 hover:bg-gray-900 dark:hover:bg-white text-white dark:text-gray-900 py-2.5 rounded-md font-medium transition-all shadow-sm active:scale-95 border border-transparent"
                     >
                        Update Role
                     </button>
                  </form>
               </div>
            </div>
         </div>
      </section>
   );
}
