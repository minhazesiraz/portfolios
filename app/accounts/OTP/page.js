import OTPComps from "@/app/components/accounts/OTP-comps";
import Link from "next/link";
import { Suspense } from "react";

export default function OTPPage() {
   return (
      <section className="container mx-auto w-96 px-6">
         <Suspense
            fallback={<div className="text-center py-4">Loading...</div>}
         >
            <OTPComps />
         </Suspense>
         <div className="mt-4 text-center">
            <Link href="/login" className="text-blue-500 hover:underline">
               Log in to a different account
            </Link>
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
