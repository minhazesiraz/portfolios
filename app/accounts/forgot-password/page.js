import ForgotPasswordComps from "@/app/components/accounts/forgot-password-comps";
import Link from "next/link";

export default function ForgotPasswordPage() {
   return (
      <>
         <section className="container mx-auto w-96 px-6">
            <div>
               <h1 className="text-xl font-extrabold">
                  Enter your email address
               </h1>
               <p>
                  To reset your password, please enter your email address your
                  may have used with Minhaz E Siraz
               </p>
            </div>
            <ForgotPasswordComps />
            <div>
               <Link href="/login">Return to Log in</Link>
            </div>
         </section>
      </>
   );
}
