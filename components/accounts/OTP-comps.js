"use client";

import {
   acceptOTP,
   transmitOTP
} from "@/app/actions/accounts/forgot-password-acts";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { FaEnvelopeOpenText } from "react-icons/fa";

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
            const res = await acceptOTP(email, fullCode);
            setMessage(res.message || res.error);
            if (res?.success) {
               router.push(`/accounts/change-or-reset-password?email=${email}`);
            }
         });
      }
   };

   const handleResend = async () => {
      setResendLoading(true);
      const res = await transmitOTP(email);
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
         <FaEnvelopeOpenText className="text-5xl mb-3" />
         <h2 className="text-xl font-extrabold">Verify your identity</h2>
         <p className="mb-4">
            A one-time code has been sent to{" "}
            <span className="text-blue-500 dark:text-blue-400">{email}.</span>{" "}
            Please enter it.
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
                     //  className="w-12 h-12 text-center text-xl border border-gray-700 rounded uppercase focus:border-blue-400"
                     //  className="peer relative h-12 w-12 rounded-md border border-slate-200 px-4 text-sm text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                     className="block w-14 h-14 rounded-md text-xl placeholder-gray-400/70 dark:placeholder-gray-500 border border-gray-200 bg-white px-5 py-2.5 text-gray-700 focus:border focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:focus:border-blue-400"
                     autoFocus={i === 0}
                  />
               ))}
            </div>

            <div className="text-sm text-gray-500">
               {timer > 0 ? (
                  <span>
                     Almost there—resend in <strong>{timer}s</strong>
                  </span>
               ) : (
                  <button
                     type="button"
                     onClick={handleResend}
                     disabled={resendLoading}
                     //  className="text-blue-600 underline"
                     className="px-6 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80 cursor-pointer w-full"
                  >
                     {resendLoading ? "Sending..." : "Didn’t get it? Tap here"}
                  </button>
               )}
            </div>

            {message && <p className="text-red-500 text-sm">{message}</p>}
         </div>
      </div>
   );
}
