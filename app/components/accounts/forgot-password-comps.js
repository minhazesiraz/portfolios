import { transmitOTP } from "@/app/actions/accounts/forgot-password-acts";
import { redirect } from "next/navigation";

export default function ForgotPasswordComps() {
   const handleSubmit = async (formData) => {
      "use server";

      const response = await transmitOTP(formData);

      if (response?.success) {
         redirect(`/accounts/OTP?email=${response.email}`);
      }

      return null; // or render error UI
   };

   return (
      <>
         <form action={handleSubmit}>
            <div className="relative my-6">
               <input
                  id="forgot-password"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  className="peer relative h-12 w-full rounded border border-gray-200 dark:border-gray-600 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
               />
               <label
                  htmlFor="forgot-password"
                  className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
               >
                  Your email address
               </label>
            </div>
            <button
               type="submit"
               //  disabled={loading}
               className="w-full rounded px-4 py-2 text-sm text-white font-extrabold tracking-widest border border-blue-600 bg-blue-600 cursor-pointer"
            >
               {/* {loading ? "SENDING..." : "SEND MESSAGE"} */}
               Continue
            </button>
         </form>
      </>
   );
}
