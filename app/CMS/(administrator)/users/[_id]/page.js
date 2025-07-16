import { updateUserRole } from "@/app/actions/administrator/user-acts";
import { getSpecificUser } from "@/app/queries/user-qrs";
import { convertsAMongoDoc } from "@/utils/converts-a-mongodb-doc";
import Image from "next/image";
import { notFound } from "next/navigation";

const allowedRoles = ["admin", "editor"];

export default async function UserDetailPage({ params }) {
   const { _id } = await params;
   const userData = await getSpecificUser(_id);
   //  console.log("detail page:", user);

   if (!userData) notFound();

   const user = convertsAMongoDoc(userData); // Convert _id, date fields etc.

   return (
      <section className="container px-4 py-8 mx-auto">
         <h1 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
            Manage User: {user.name}
         </h1>

         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <div className="flex items-center mb-4">
               <Image
                  src={
                     user.picture ||
                     "https://placehold.co/60x60/cccccc/ffffff?text=NA"
                  }
                  alt={`${user.name}'s avatar`}
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
               />
               <div>
                  <p className="text-gray-800 dark:text-gray-200 text-lg font-medium">
                     {user.name}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                     {user.email}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                     Current Role:{" "}
                     <span className="font-semibold text-blue-500 capitalize">
                        {user.role}
                     </span>
                  </p>
               </div>
            </div>

            {/* FORM to update user role */}
            <form action={updateUserRole} className="space-y-4">
               <input
                  type="hidden"
                  name="_id"
                  value={user._id}
                  //  value={user._id.toString()}
               />

               <div>
                  <label
                     htmlFor="role"
                     className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                  >
                     Change Role to:
                  </label>
                  <select
                     id="role"
                     name="role"
                     defaultValue={user.role}
                     className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200"
                  >
                     {allowedRoles.map((roleOption) => (
                        <option key={roleOption} value={roleOption}>
                           {roleOption.charAt(0).toUpperCase() +
                              roleOption.slice(1)}
                        </option>
                     ))}
                  </select>
               </div>

               <button
                  type="submit"
                  className="px-6 py-2 leading-5 text-white transition-colors duration-200 transform bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:bg-blue-600"
               >
                  Update Role
               </button>
            </form>
         </div>
      </section>
   );
}

export async function generateMetadata({ params }) {
   const { _id } = await params;
   const user = await getSpecificUser(_id);
   if (!user) return { title: "User Not Found" };
   return { title: `${user.name} | Minhaz E Siraz` };
}
