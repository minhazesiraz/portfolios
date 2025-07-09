import OTPComps from "@/app/components/accounts/OTP-comps";
import Link from "next/link";

export default function OTPPage() {
   return (
      <>
         <section className="container mx-auto w-96 px-6">
            <OTPComps />
            <div>
               <Link href="/login">Log in to a different account</Link>
            </div>
         </section>
      </>
   );
}
