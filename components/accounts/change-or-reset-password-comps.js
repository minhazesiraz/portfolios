"use client";

import { updatePassword } from "@/app/actions/accounts/forgot-password-acts";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { FaFingerprint } from "react-icons/fa";

export default function ChangeOrResetPasswordComps() {
   const [form, setForm] = useState({ password: "", confirm: "" });
   const [message, setMessage] = useState("");
   const [pending, startTransition] = useTransition();

   const router = useRouter();
   const params = useSearchParams();
   const email = params.get("email");

   const handleChange = (e) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      if (!form.password || !form.confirm) {
         return setMessage("Both fields are required.");
      }
      if (form.password !== form.confirm) {
         return setMessage("Passwords do not match.");
      }
      if (form.password.length < 6) {
         return setMessage("Password must be at least 6 characters.");
      }

      startTransition(async () => {
         const res = await updatePassword(email, form.password);
         setMessage(res.message || res.error);
         if (res?.success) {
            router.push("/login");
            // router.push("/login?reset=success");
         }
      });
   };

   return (
      <div className="max-w-md mx-auto py-10">
         <FaFingerprint className="text-5xl mb-3" />
         <h2 className="text-xl font-extrabold">Update your password</h2>
         <p className="mb-4">
            Enter your new password for{" "}
            <span className="text-blue-500 dark:text-blue-400">{email}</span>{" "}
            twice to confirm, then select Update password.
         </p>

         <form onSubmit={handleSubmit} className="space-y-5">
            <div>
               <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
               >
                  New Password
               </label>
               <input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="block  mt-2 w-full placeholder-gray-400/70 dark:placeholder-gray-500 rounded-md border border-gray-200 bg-white px-5 py-2 text-gray-700 focus:outline-none focus:border focus:border-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:focus:border-blue-400"
               />
            </div>

            <div>
               <label
                  htmlFor="confirm"
                  className="block text-sm font-medium text-gray-700"
               >
                  Repeat Password
               </label>
               <input
                  id="confirm"
                  name="confirm"
                  type="password"
                  value={form.confirm}
                  onChange={handleChange}
                  className="block  mt-2 w-full placeholder-gray-400/70 dark:placeholder-gray-500 rounded-md border border-gray-200 bg-white px-5 py-2 text-gray-700 focus:outline-none focus:border focus:border-blue-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:focus:border-blue-400"
               />
            </div>

            <div className="flex items-center">
               <input
                  type="checkbox"
                  id="myCheckbox"
                  // checked={isChecked}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-md focus:ring-blue-500"
               />
               <label
                  htmlFor="myCheckbox"
                  className="ml-2 text-sm font-medium text-blue-500 dark:text-blue-400 cursor-pointer"
               >
                  Sign out of all active logins
               </label>
            </div>

            <div className="flex items-end w-full justify-end">
               <button
                  type="submit"
                  disabled={pending}
                  className="w-[50%] bg-blue-600 text-white py-2 rounded-md cursor-pointer"
               >
                  {pending ? "Updating..." : "Update Password"}
               </button>
            </div>

            {message && <p className="text-red-500 text-sm mt-2">{message}</p>}
         </form>
      </div>
   );
}
