"use client";

import {
   confirmedOTP,
   resendOTP
} from "@/app/actions/accounts/forgot-password-acts";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

export default function OTPComps() {
   const [code, setCode] = useState(["", "", "", "", "", ""]);
   const [message, setMessage] = useState("");
   const [pending, startTransition] = useTransition();
   const [timer, setTimer] = useState(60);
   const [resendLoading, setResendLoading] = useState(false);

   const router = useRouter();
   const params = useSearchParams();
   const email = params.get("email");

   // Countdown timer
   useEffect(() => {
      if (timer <= 0) return;
      const interval = setInterval(() => {
         setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
   }, [timer]);

   const handleChange = (value, index) => {
      if (!/^[a-zA-Z0-9]?$/.test(value)) return;
      const newCode = [...code];
      newCode[index] = value.toUpperCase();
      setCode(newCode);

      if (value && index < 5) {
         document.getElementById(`code-${index + 1}`)?.focus();
      }

      if (newCode.every((char) => char !== "")) {
         const fullCode = newCode.join("");
         startTransition(async () => {
            const res = await confirmedOTP(email, fullCode);
            setMessage(res.message || res.error);
            if (res?.success) {
               router.push(`/accounts/change-or-reset-password?email=${email}`);
            }
         });
      }
   };

   const handleResend = async () => {
      setResendLoading(true);
      const res = await resendOTP(email);
      if (res?.success) {
         setMessage("A new code was sent to your email.");
         setCode(["", "", "", "", "", ""]);
         setTimer(60); // restart timer
      } else {
         setMessage(res?.error || "Failed to resend code.");
      }
      setResendLoading(false);
   };

   return (
      <div className="max-w-md mx-auto py-10">
         <h2 className="text-xl font-bold mb-4">
            Step 2 of 3: Verify your identity
         </h2>
         <p className="mb-4 text-gray-600">
            Enter the 6-character code sent to {email}
         </p>

         <div className="space-y-6">
            <div className="flex justify-between gap-2">
               {code.map((char, i) => (
                  <input
                     key={i}
                     id={`code-${i}`}
                     type="text"
                     inputMode="text"
                     maxLength={1}
                     value={char}
                     onChange={(e) => handleChange(e.target.value, i)}
                     className="w-12 h-12 text-center text-xl border rounded uppercase"
                     autoFocus={i === 0}
                  />
               ))}
            </div>

            <div className="text-sm text-gray-500">
               {timer > 0 ? (
                  <span>
                     Resend available in <strong>{timer}s</strong>
                  </span>
               ) : (
                  <button
                     type="button"
                     onClick={handleResend}
                     disabled={resendLoading}
                     className="text-blue-600 underline"
                  >
                     {resendLoading ? "Sending..." : "Resend Code"}
                  </button>
               )}
            </div>

            {message && <p className="text-red-500 text-sm">{message}</p>}
         </div>
      </div>
   );
}
