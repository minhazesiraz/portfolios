// src/app/accounts/awaiting-confirmation/AwaitingConfirmationComps.jsx
"use client";

import {
   againIsProveLinks,
   verifyEmailByCode,
   verifyEmailByToken
} from "@/app/actions/accounts/awaiting-confirmation-acts";
import { signOut } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { FaEnvelopeOpenText } from "react-icons/fa";

export default function AwaitingConfirmationComps() {
   const searchParams = useSearchParams();
   const verificationToken = searchParams.get("verificationToken");
   const emailQuery = searchParams.get("email");

   const [email, setEmail] = useState(emailQuery || "");
   const [message, setMessage] = useState("");
   const [isPending, startTransition] = useTransition();
   const [code, setCode] = useState(["", "", "", "", "", ""]);
   const [timer, setTimer] = useState(60);
   const [resendLoading, setResendLoading] = useState(false);

   const inputRefs = useRef([]);

   useEffect(() => {
      if (timer <= 0) return;
      const interval = setInterval(() => {
         setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
   }, [timer]);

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

   const handleCodeChange = (value, index) => {
      if (value && !/^[a-zA-Z0-9]?$/.test(value)) {
         return;
      }

      const newCode = [...code];
      newCode[index] = value.toUpperCase();
      setCode(newCode);

      if (value && index < 5 && inputRefs.current[index + 1]) {
         inputRefs.current[index + 1].focus();
      }
   };

   const handleKeyDown = (e, index) => {
      if (e.key === "Backspace" && !code[index] && index > 0) {
         inputRefs.current[index - 1].focus();
      }
   };

   const handlePaste = (e) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData("text/plain").slice(0, 6);
      const newCode = pastedData.split("").slice(0, 6);
      setCode(newCode);
   };

   const handleVerify = useCallback(
      (fullCode) => {
         if (!email) {
            setMessage("Email not found. Please provide an email address.");
            return;
         }

         startTransition(async () => {
            const res = await verifyEmailByCode(email, fullCode);
            console.log("awaiting-confirmation: code", res);
            setMessage(res.message || res.error);
            if (res?.success) {
               await signOut({ callbackUrl: "/login" });
            }
         });
      },
      [email, startTransition, setMessage]
   );

   useEffect(() => {
      const fullCode = code.join("");
      if (fullCode.length === 6) {
         handleVerify(fullCode);
      }
   }, [code, handleVerify]);

   const resendingProvingLinks = async () => {
      setResendLoading(true);
      if (!email) {
         setMessage("Email not found. Please provide an email address.");
         setResendLoading(false);
         return;
      }

      const response = await againIsProveLinks(email);
      if (response?.success) {
         setMessage("A new code was sent to your email.");
         setCode(["", "", "", "", "", ""]);
         setTimer(60);
      } else {
         setMessage(response?.error || "Failed to resend code.");
      }
      setResendLoading(false);
   };

   return (
      <>
         <div className="max-w-md mx-auto mt-10 p-6 rounded text-start">
            <FaEnvelopeOpenText className="text-5xl mb-3" />
            <h2 className="text-xl font-extrabold">Verify your identity</h2>
            <p className="mb-4">
               A one-time code has been sent to{" "}
               <span className="text-blue-500 dark:text-blue-400">{email}</span>
               . Please enter it.
            </p>

            {!verificationToken && (
               <>
                  <div className="relative my-6">
                     <input
                        id="email-input"
                        type="email"
                        name="email"
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="peer relative h-12 w-full rounded border border-gray-200 dark:border-gray-600 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                     />
                     <label
                        htmlFor="email-input"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Your email address
                     </label>
                  </div>

                  <div className="flex justify-between gap-2 mb-4">
                     {code.map((char, i) => (
                        <input
                           key={i}
                           ref={(el) => (inputRefs.current[i] = el)}
                           id={`code-${i}`}
                           type="text"
                           inputMode="numeric"
                           maxLength={1}
                           value={char}
                           onChange={(e) => handleCodeChange(e.target.value, i)}
                           onKeyDown={(e) => handleKeyDown(e, i)}
                           onPaste={(e) => handlePaste(e)}
                           className="block w-14 h-14 rounded-md text-center text-xl placeholder-gray-400/70 dark:placeholder-gray-500 border border-gray-200 bg-white px-5 py-2.5 text-gray-700 focus:border focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:focus:border-blue-400"
                           autoFocus={i === 0}
                        />
                     ))}
                  </div>

                  <div className="text-sm text-center text-gray-500 dark:text-gray-400">
                     {timer > 0 ? (
                        <span>
                           Didn’t get it? Resend in <strong>{timer}s</strong>
                        </span>
                     ) : (
                        <button
                           type="button"
                           onClick={resendingProvingLinks}
                           disabled={resendLoading}
                           className="px-6 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80 cursor-pointer w-full"
                        >
                           {resendLoading
                              ? "Sending..."
                              : "Didn’t get it? Tap here"}
                        </button>
                     )}
                  </div>
               </>
            )}

            {message && (
               <p className="mt-4 text-center text-sm text-gray-700 dark:text-gray-300">
                  {message}
               </p>
            )}
         </div>
      </>
   );
}
