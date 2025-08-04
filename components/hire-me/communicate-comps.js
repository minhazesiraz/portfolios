"use client";

import { sendMessage } from "@/app/actions/hire-me/send-message-acts";
import MessageSuccess from "@/modals/MessageSuccess";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import Spinners from "../Spinners";

export default function CommunicateComps() {
   const [loading, setLoading] = useState();
   const captchaRef = useRef(null);
   const [message, setMessage] = useState("");
   const [firstName, setFirstName] = useState("");
   const [lastName, setLastName] = useState("");
   const [email, setEmail] = useState("");
   const [subject, setSubject] = useState("");
   const [showSuccess, setShowSuccess] = useState(false);
   const [captchaToken, setCaptchaToken] = useState(null);

   const name = firstName + " " + lastName;

   const isDisable = name && email && subject && message;

   const onSubmit = async (e) => {
      e.preventDefault();

      setLoading(true);

      const formData = new FormData(e.target);
      const userData = Object.fromEntries(formData.entries());

      //  const userData = {
      //    name: e.target.name.value,
      //    company: e.target.company.value,
      //    email: e.target.email.value,
      //    isAccepted: e.target.isAccepted.value,
      //  };

      const token = captchaRef.current.getValue();
      captchaRef.current.reset();

      // formData.append("captchaToken", token);
      formData.append("captchaToken", captchaToken);

      const response = await sendMessage(formData);
      // setLoading(true);

      if (response.success) {
         setShowSuccess(true);
         setFirstName("");
         setLastName("");
         setEmail("");
         setSubject("");
         setMessage("");
         //  setLoading(false);
      } else {
         //  setLoading(false);
         console.error("Error sending message:", response.error);
      }
      setLoading(false);

      console.log(userData);
   };

   return (
      <>
         <form onSubmit={onSubmit} className="space-y-4">
            {/* <h2 className="text-2xl font-bold">Send a message</h2> */}
            {/* First name - Last name */}
            <div className="flex gap-6">
               <div className="relative w-full">
                  <input
                     id="id-l01"
                     type="text"
                     name="firstName"
                     placeholder="first name"
                     value={firstName}
                     className="peer relative h-12 w-full rounded border border-gray-200 dark:border-gray-600 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                     onChange={(e) => setFirstName(e.target.value)}
                  />
                  <label
                     htmlFor="id-l01"
                     className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                  >
                     Your first name
                  </label>
               </div>
               <div className="relative w-full">
                  <input
                     id="id-l02"
                     type="text"
                     name="lastName"
                     placeholder="last name"
                     value={lastName}
                     className="peer relative h-12 w-full rounded border border-gray-200 dark:border-gray-600 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                     onChange={(e) => setLastName(e.target.value)}
                  />
                  <label
                     htmlFor="id-l02"
                     className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                  >
                     Your last name
                  </label>
               </div>
            </div>
            {/* Your email */}
            <div className="relative my-6">
               <input
                  id="id-l09"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="peer relative h-12 w-full rounded border border-gray-200 dark:border-gray-600 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
               />
               <label
                  htmlFor="id-l09"
                  className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
               >
                  Your email address
               </label>
            </div>
            {/* Your subject */}
            <div className="relative my-6">
               <input
                  id="id-s01"
                  type="text"
                  name="subject"
                  placeholder="your name"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="peer relative h-12 w-full rounded border border-gray-200 dark:border-gray-600 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
               />
               <label
                  htmlFor="id-s01"
                  className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
               >
                  How can I assist you?
               </label>
            </div>
            {/* textarea */}
            <div className="relative mt-6 mb-12 lg:my-6">
               <textarea
                  id="id-l03"
                  type="text"
                  name="message"
                  rows="3"
                  placeholder="Write your message"
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="peer relative w-full rounded border border-gray-200 dark:border-gray-600 p-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
               ></textarea>
               <label
                  htmlFor="id-l03"
                  className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-700 dark:text-gray-200 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white dark:before:bg-gray-950 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
               >
                  Your goals or ideas
               </label>
               <small className="absolute flex w-full justify-between px-4 text-xs text-slate-400 transition peer-invalid:text-pink-500">
                  <span>
                     Briefly describe your goals, requirements, and preferred
                     timeline.
                  </span>
                  <span className="text-slate-500">
                     {" "}
                     {message.length}/500 characters{" "}
                  </span>
               </small>
            </div>
            {/* ReCAPTCHA */}
            <ReCAPTCHA
               sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
               ref={captchaRef}
               onChange={(token) => setCaptchaToken(token)}
               onExpired={() => setCaptchaToken(null)}
            />
            {/* Submit */}
            <button
               type="submit"
               aria-busy={loading}
               aria-disabled={loading || !isDisable || !captchaToken}
               disabled={loading || !isDisable || !captchaToken}
               className={`w-full rounded px-4 py-2 text-sm text-white font-extrabold tracking-widest border border-blue-600 bg-blue-600 cursor-pointer ${
                  loading || !isDisable || !captchaToken
                     ? "cursor-not-allowed"
                     : ""
               }`}
            >
               {/* {loading ? "SENDING..." : "SEND MESSAGE"} */}
               {loading ? (
                  <span className="flex items-center justify-center gap-2">
                     SENDING <Spinners />
                  </span>
               ) : (
                  "SEND MESSAGE"
               )}
            </button>
         </form>
         <MessageSuccess
            isOpen={showSuccess}
            onClose={() => setShowSuccess(false)}
            title="Your request has been submitted."
            message="Thanks for reaching out! IU+2019ll get back to you soon."
         />
      </>
   );
}
