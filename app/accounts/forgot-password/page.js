import ForgotPasswordComps from "@/components/accounts/forgot-password-comps";
import Link from "next/link";
import { FaEnvelopeOpenText, FaExclamationCircle } from "react-icons/fa";

export default function ForgotPasswordPage() {
   return (
      <>
         <section className="container mx-auto w-96 px-6">
            <div className="flex flex-col items-start justify-around h-screen">
               <div className="flex items-center gap-3 text-sm text-blue-500 dark:text-blue-400">
                  <FaExclamationCircle />
                  <h3>For your protection, please verify your identity.</h3>
               </div>
               <div>
                  <div>
                     <FaEnvelopeOpenText className="text-5xl mb-3" />
                     <h1 className="text-xl font-extrabold">
                        Enter your email address
                     </h1>
                     <p>
                        To reset your password, please enter your email address
                        your may have used with Minhaz E Siraz
                     </p>
                  </div>
                  <ForgotPasswordComps />
               </div>
               <div className="border-t w-full border-gray-400 dark:border-gray-700 flex">
                  <Link
                     href="/login"
                     className="font-semibold text-blue-500 dark:text-blue-400 hover:text-blue-600 hover:dark:text-blue-500 mt-2.5"
                  >
                     Return to Log in
                  </Link>
               </div>
            </div>
         </section>
      </>
   );
}
