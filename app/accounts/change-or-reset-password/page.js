import ChangeOrResetPasswordComps from "@/app/components/accounts/change-or-reset-password-comps";
import { Suspense } from "react";

export default function OTPPage() {
   return (
      <>
         <section className="container mx-auto w-96 px-6">
            {/* <ChangeOrResetPasswordComps /> */}
            <Suspense fallback={<p className="text-center py-4">Loading...</p>}>
               <ChangeOrResetPasswordComps />
            </Suspense>
            {/* <div>
               <Link href="/login">Log in to a different account</Link>
            </div> */}
         </section>
      </>
   );
}
