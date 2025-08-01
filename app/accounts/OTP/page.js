import OTPComps from "@/components/accounts/OTP-comps";
import Link from "next/link";
import { Suspense } from "react";
import { FaExclamationCircle } from "react-icons/fa";

export default function OTPPage() {
   return (
      <section className="container mx-auto w-96 h-screen px-6">
         <div className="flex flex-col h-screen justify-around">
            <div className="flex items-center gap-3 text-sm text-blue-500 dark:text-blue-400">
               <FaExclamationCircle />
               <h3>For your protection, please verify your identity.</h3>
            </div>
            <Suspense
               fallback={<div className="text-center py-4">Loading...</div>}
            >
               <OTPComps />
            </Suspense>
            <div className="text-start border-t w-full border-gray-400 dark:border-gray-700 flex flex-col gap-2.5">
               <Link
                  href="#"
                  className="text-blue-500 dark:text-blue-400 hover:text-blue-600 hover:dark:text-blue-500 font-semibold cursor-not-allowed mt-2.5"
               >
                  Use another method to receive the code
               </Link>
               <Link
                  href="/login"
                  className="text-blue-500 dark:text-blue-400 hover:text-blue-600 hover:dark:text-blue-500 font-semibold"
               >
                  Log in to a different account
               </Link>
            </div>
         </div>
      </section>
   );
}

// import OTPComps from "@/app/components/accounts/OTP-comps";
// import Link from "next/link";

// export default function OTPPage() {
//    return (
//       <>
//          <section className="container mx-auto w-96 px-6">
//             <OTPComps />
//             <div>
//                <Link href="/login">Log in to a different account</Link>
//             </div>
//          </section>
//       </>
//    );
// }
