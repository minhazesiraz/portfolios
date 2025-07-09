import ChangeOrResetPasswordComps from "@/app/components/accounts/change-or-reset-password-comps";

export default function OTPPage() {
   return (
      <>
         <section className="container mx-auto w-96 px-6">
            <ChangeOrResetPasswordComps />
            {/* <div>
               <Link href="/login">Log in to a different account</Link>
            </div> */}
         </section>
      </>
   );
}
