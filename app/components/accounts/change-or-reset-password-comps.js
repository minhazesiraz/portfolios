"use client";

import { updatePassword } from "@/app/actions/accounts/forgot-password-acts";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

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
            router.push("/login?reset=success");
         }
      });
   };

   return (
      <div className="max-w-md mx-auto py-10">
         <h2 className="text-xl font-bold mb-4">Step 3 of 3: Reset Password</h2>
         <p className="mb-4 text-gray-600">
            Enter your new password for {email}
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
                  className="mt-1 block w-full border px-3 py-2 rounded"
               />
            </div>

            <div>
               <label
                  htmlFor="confirm"
                  className="block text-sm font-medium text-gray-700"
               >
                  Confirm Password
               </label>
               <input
                  id="confirm"
                  name="confirm"
                  type="password"
                  value={form.confirm}
                  onChange={handleChange}
                  className="mt-1 block w-full border px-3 py-2 rounded"
               />
            </div>

            <button
               type="submit"
               disabled={pending}
               className="w-full bg-blue-600 text-white py-2 rounded"
            >
               {pending ? "Updating..." : "Update Password"}
            </button>

            {message && <p className="text-red-500 text-sm mt-2">{message}</p>}
         </form>
      </div>
   );
}
