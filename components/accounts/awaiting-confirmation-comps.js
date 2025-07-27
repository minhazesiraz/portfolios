"use client";

import {
   againIsProveLinks,
   verifyEmailByCode,
   verifyEmailByToken
} from "@/app/actions/accounts/awaiting-confirmation-acts";
import { signOut } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, useTransition } from "react";

function AwaitingConfirmationComps() {
   const searchParams = useSearchParams();
   const verificationToken = searchParams.get("verificationToken");
   const emailQuery = searchParams.get("email");

   const [email, setEmail] = useState(emailQuery || "");
   const [verificationCode, setCode] = useState("");
   const [message, setMessage] = useState("");
   const [isPending, startTransition] = useTransition();

   useEffect(() => {
      if (!verificationToken) return;
      startTransition(async () => {
         const res = await verifyEmailByToken(verificationToken);
         console.log("awaiting-confirmation: token", res);
         setMessage(res.message || res.error);
         if (res?.success) {
            await signOut({ redirect: true, callbackUrl: "/login" });
         }
      });
   }, [verificationToken]);

   const handleCodeVerify = () => {
      if (!email || !verificationCode) {
         setMessage("Please fill both fields.");
         return;
      }

      startTransition(async () => {
         const res = await verifyEmailByCode(email, verificationCode);
         console.log("awaiting-confirmation: code", res);
         setMessage(res.message || res.error);
         if (res?.success) {
            await signOut({ callbackUrl: "/login" });
         }
      });
   };

   const resendingProvingLinks = async () => {
      const response = await againIsProveLinks(email);
   };

   return (
      <>
         <div className="max-w-md mx-auto mt-10 p-6 border rounded text-center">
            <h1 className="text-2xl mb-4">Verify Your Email</h1>

            {!verificationToken && (
               <>
                  <input
                     type="email"
                     placeholder="Your email"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     className="mb-3 w-full px-4 py-2 border rounded"
                  />
                  <input
                     type="text"
                     placeholder="Verification code"
                     value={verificationCode}
                     onChange={(e) => setCode(e.target.value)}
                     className="mb-3 w-full px-4 py-2 border rounded"
                  />
                  <button
                     onClick={handleCodeVerify}
                     className="bg-blue-600 text-white px-4 py-2 rounded w-full"
                     disabled={isPending}
                  >
                     {isPending ? "Verifying..." : "Verify Code"}
                  </button>
                  <button onClick={resendingProvingLinks}>Resend</button>
               </>
            )}

            {message && <p className="mt-4 text-sm text-gray-700">{message}</p>}
         </div>
      </>
   );
}

export default function AwaitingConfirmation() {
   return (
      <Suspense fallback={<p>Loading...</p>}>
         <AwaitingConfirmationComps />
      </Suspense>
   );
}
