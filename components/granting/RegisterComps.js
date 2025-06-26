"use client";

import OnlinePlatforms from "@/components/granting/OnlinePlatforms";
import Spinners from "@/components/Spinners";
import AccountCreated from "@/modals/AccountCreated";
import Link from "next/link";
import { useState } from "react";

export default function RegisterComps() {
   const [showPassword, setShowPassword] = useState(false);
   const [loading, setLoading] = useState(false);
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [showSuccess, setShowSuccess] = useState(false);

   const isLength = password.length >= 8;
   const lowerCase = /[a-z]/.test(password);
   const upperCase = /[A-Z]/.test(password);
   const number = /[0-9]/.test(password);

   //  const isDisable =
   // isLength && lowerCase && upperCase && number && name && email;

   const isDisabled = email && isLength && lowerCase && upperCase && number;

   return (
      <>
         {/* 🌐 Desktop Layout (md and above) */}
         <div className="hidden md:flex h-screen w-full bg-[url('/analytics.jpg')] bg-cover bg-center bg-fixed relative">
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 flex justify-between items-center w-full mx-auto max-w-5xl px-10">
               {/* Info Block */}
               <div className="w-2/5 text-white">
                  <h1 className="text-3xl font-bold">Minhaz E Siraz</h1>
                  <p className="mt-2 text-sm">
                     Data Analyst | Transforming Data into Actionable Insights |
                     Power BI · Excel · Python | Driving Business Growth with
                     Analytics
                  </p>
                  <a
                     href="/services"
                     className="mt-4 inline-block text-blue-400 underline hover:text-blue-600"
                  >
                     Explore More →
                  </a>
               </div>

               {/* Login Form */}
               <form className="w-full max-w-sm bg-white opacity-85 text-black rounded-lg shadow-lg p-6">
                  <h2 className="text-2xl font-semibold text-green-800 font-serif">
                     Create your account
                  </h2>
                  <h3 className="text-sm text-gray-500">
                     Join in seconds – It&apos;s fast and easy.
                  </h3>

                  <OnlinePlatforms name="Sign up" />

                  <div className="relative flex items-center my-6">
                     <div className="flex-grow border-t border-gray-300" />
                     <span className="px-3 text-sm text-gray-700">
                        Or continue with email
                     </span>
                     <div className="flex-grow border-t border-gray-300" />
                  </div>

                  <div className="flex space-x-4">
                     {/* First name */}
                     <div className="relative">
                        <input
                           id="id-f10"
                           type="text"
                           name="first-name"
                           placeholder="First name"
                           // value={state["id-l01"]}
                           className="peer relative h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                           // onChange={handleChange}
                        />
                        <label
                           htmlFor="id-f10"
                           className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                        >
                           First name
                        </label>
                     </div>
                     {/* Last name */}
                     <div className="relative">
                        <input
                           id="id-l10"
                           type="text"
                           name="last-name"
                           placeholder="Last name"
                           // value={state["id-l01"]}
                           className="peer relative h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                           // onChange={handleChange}
                        />
                        <label
                           htmlFor="id-l10"
                           className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                        >
                           Last name
                        </label>
                     </div>
                  </div>

                  {/* Email */}
                  <div className="relative my-6">
                     <input
                        id="desktop-email"
                        type="email"
                        placeholder="Your email"
                        className="peer h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none focus:border-emerald-500"
                        onChange={(e) => setEmail(e.target.value)}
                     />
                     <label
                        htmlFor="desktop-email"
                        className="absolute left-2 -top-2 z-[1] px-2 text-xs text-slate-400 bg-white peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-500"
                     >
                        Work email address
                     </label>
                  </div>

                  {/* Password */}
                  {/* <div className="relative my-6">
                     <input
                        id="desktop-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Your password"
                        className="peer h-12 w-full rounded border border-gray-300 px-4 pr-12 text-slate-500 placeholder-transparent outline-none focus:border-emerald-500"
                        onChange={(e) => setPassword(e.target.value)}
                     />
                     <label
                        htmlFor="desktop-password"
                        className="absolute left-2 -top-2 z-[1] px-2 text-xs text-slate-400 bg-white peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-500"
                     >
                        Password
                     </label>
                     <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-3 right-4 cursor-pointer text-gray-400"
                     >
                        {showPassword ? "Hide" : "Show"}
                     </span>
                  </div> */}

                  <div className="relative mt-6 mb-2">
                     <input
                        id="id-p10"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="your password"
                        className="peer relative h-12 w-full rounded border border-gray-300 px-4 pr-12 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        onChange={(e) => setPassword(e.target.value)}
                     />
                     <label
                        htmlFor="id-p10"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Create a password
                     </label>
                     {showPassword ? (
                        <svg
                           onClick={() => setShowPassword(!showPassword)}
                           xmlns="http://www.w3.org/2000/svg"
                           className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-slate-400 peer-disabled:cursor-not-allowed"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           aria-labelledby="title-8 description-8"
                           role="graphics-symbol"
                        >
                           <title id="title-8">Check mark icon</title>
                           <desc id="description-8">Icon description here</desc>
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                           />
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                           />
                        </svg>
                     ) : (
                        <svg
                           onClick={() => setShowPassword(!showPassword)}
                           xmlns="http://www.w3.org/2000/svg"
                           className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-slate-400 peer-disabled:cursor-not-allowed"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           aria-labelledby="title-8d description-8d"
                           role="graphics-symbol"
                        >
                           <title id="title-8">Check mark icon</title>
                           <desc id="description-8">Icon description here</desc>
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                           />
                        </svg>
                     )}
                     <div className="mt-2 text-sm space-y-1">
                        <small
                           className={`flex items-center space-x-2 ${
                              isLength ? "text-blue-600" : "text-gray-500"
                           }`}
                        >
                           <span>{isLength ? "✓" : "✗"}</span>
                           <span>
                              Password is required to be at least 8 characters
                              long
                           </span>
                        </small>
                        <small
                           className={`flex items-center space-x-2 ${
                              lowerCase && upperCase && number
                                 ? "text-blue-600"
                                 : "text-gray-500"
                           }`}
                        >
                           <span>
                              {lowerCase && upperCase && number ? "✓" : "✗"}
                           </span>
                           <span>
                              Use at least one lowercase, one uppercase, and one
                              number
                           </span>
                        </small>
                     </div>
                  </div>
                  {/* Privacy Policy and Terms of Service */}
                  <div className="text-justify text-xs text-gray-500 pt-2">
                     By continuing, you agree to our{" "}
                     <Link
                        href="/terms-of-service"
                        className="text-blue-500 hover:text-blue-600"
                     >
                        Terms of Service
                     </Link>{" "}
                     and acknowledge our{" "}
                     <Link
                        href="/privacy-policy"
                        className="text-blue-500 hover:text-blue-600"
                     >
                        Privacy Policy
                     </Link>
                     .
                  </div>

                  {/* <div className="flex justify-end text-blue-600 mb-4">
                     <Link href="/accounts/forgot-password">
                        Forgot Password?
                     </Link>
                  </div> */}

                  {/* <button
                     type="submit"
                     disabled={isDisabled || loading}
                     className={`w-full py-2 rounded font-semibold transition-all duration-300 ${
                        isDisabled || loading
                           ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                           : "bg-green-700 text-white hover:bg-green-800"
                     }`}
                  >
                     {loading ? (
                        <span className="flex items-center justify-center gap-2">
                           Logging in <Spinners />
                        </span>
                     ) : (
                        "Log in"
                     )}
                  </button> */}

                  {/* Submit */}
                  <div className="mt-6">
                     <button
                        type="submit"
                        disabled={!isDisabled || loading}
                        className={`w-full py-2 rounded font-semibold transition-all duration-300 ${
                           !isDisabled || loading
                              ? "bg-gradient-to-r from-gray-200 to-gray-400 text-gray-500 cursor-not-allowed"
                              : "text-white bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 cursor-pointer"
                        }`}
                     >
                        {loading ? (
                           <span className="flex items-center justify-center gap-2">
                              Signing in <Spinners />
                           </span>
                        ) : (
                           "Sign up"
                        )}
                     </button>
                  </div>

                  <div className="mt-4 text-sm text-center text-gray-600">
                     Already have an account?{" "}
                     <Link
                        href="/register"
                        className="text-blue-600 hover:underline"
                     >
                        Log in here
                     </Link>
                  </div>
               </form>
            </div>
         </div>

         {/* 📱 Mobile Layout (below md) */}
         <div className="md:hidden flex items-center justify-center h-screen w-full bg-white text-black p-2">
            <div className="w-full max-w-md p-2 flex flex-col items-center justify-around h-screen">
               <form className="w-full max-w-sm">
                  <h2 className="text-2xl font-semibold text-green-800 font-serif">
                     Create your account
                  </h2>
                  <h3 className="text-sm text-gray-500">
                     Join in seconds – It&apos;s fast and easy.
                  </h3>

                  <OnlinePlatforms name="Sign up" />

                  <div className="relative flex items-center my-6">
                     <div className="flex-grow border-t border-gray-300" />
                     <span className="px-3 text-sm text-gray-500">
                        Or continue with email
                     </span>
                     <div className="flex-grow border-t border-gray-300" />
                  </div>

                  {/* <input
                  type="email"
                  placeholder="Your email"
                  className="w-full mb-4 px-4 py-2 border border-gray-300 rounded outline-none"
                  onChange={(e) => setEmail(e.target.value)}
               />
               <div className="relative mb-4">
                  <input
                     type={showPassword ? "text" : "password"}
                     placeholder="Your password"
                     className="w-full px-4 py-2 border border-gray-300 rounded pr-12 outline-none"
                     onChange={(e) => setPassword(e.target.value)}
                  />
                  <span
                     onClick={() => setShowPassword(!showPassword)}
                     className="absolute top-2 right-4 text-sm text-gray-500 cursor-pointer"
                  >
                     {showPassword ? "Hide" : "Show"}
                  </span>
               </div> */}
                  {/* First name and Last name */}
                  <div className="flex space-x-4">
                     {/* First name */}
                     <div className="relative">
                        <input
                           id="id-f10"
                           type="text"
                           name="first-name"
                           placeholder="First name"
                           // value={state["id-l01"]}
                           className="peer relative h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                           // onChange={handleChange}
                        />
                        <label
                           htmlFor="id-f10"
                           className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                        >
                           First name
                        </label>
                     </div>
                     {/* Last name */}
                     <div className="relative">
                        <input
                           id="id-l10"
                           type="text"
                           name="last-name"
                           placeholder="Last name"
                           // value={state["id-l01"]}
                           className="peer relative h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                           // onChange={handleChange}
                        />
                        <label
                           htmlFor="id-l10"
                           className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                        >
                           Last name
                        </label>
                     </div>
                  </div>
                  {/* Email address */}
                  <div className="relative my-6">
                     <input
                        id="id-e10"
                        type="email"
                        name="email"
                        placeholder="Your email"
                        className="peer relative h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        onChange={(e) => setEmail(e.target.value)}
                     />
                     <label
                        htmlFor="id-e10"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Email address
                     </label>
                     <small className="absolute flex w-full justify-between px-4 py-1 text-xs text-slate-400 transition peer-invalid:text-pink-500">
                        <span>We recommend using your work email</span>
                     </small>
                  </div>

                  {/* Password */}
                  <div className="relative mb-4 mt-8">
                     <input
                        id="id-p10"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="your password"
                        className="peer relative h-12 w-full rounded border border-gray-300 px-4 pr-12 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        onChange={(e) => setPassword(e.target.value)}
                     />
                     <label
                        htmlFor="id-p10"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Create a password
                     </label>
                     {showPassword ? (
                        <svg
                           onClick={() => setShowPassword(!showPassword)}
                           xmlns="http://www.w3.org/2000/svg"
                           className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-slate-400 peer-disabled:cursor-not-allowed"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           aria-labelledby="title-8 description-8"
                           role="graphics-symbol"
                        >
                           <title id="title-8">Check mark icon</title>
                           <desc id="description-8">Icon description here</desc>
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                           />
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                           />
                        </svg>
                     ) : (
                        <svg
                           onClick={() => setShowPassword(!showPassword)}
                           xmlns="http://www.w3.org/2000/svg"
                           className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-slate-400 peer-disabled:cursor-not-allowed"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           aria-labelledby="title-8d description-8d"
                           role="graphics-symbol"
                        >
                           <title id="title-8">Check mark icon</title>
                           <desc id="description-8">Icon description here</desc>
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                           />
                        </svg>
                     )}
                     <div className="mt-2 text-sm space-y-1">
                        <small
                           className={`flex items-center space-x-2 ${
                              isLength ? "text-blue-600" : "text-gray-500"
                           }`}
                        >
                           <span>{isLength ? "✓" : "✗"}</span>
                           <span>
                              Password is required to be at least 8 characters
                              long
                           </span>
                        </small>
                        <small
                           className={`flex items-center space-x-2 ${
                              lowerCase && upperCase && number
                                 ? "text-blue-600"
                                 : "text-gray-500"
                           }`}
                        >
                           <span>
                              {lowerCase && upperCase && number ? "✓" : "✗"}
                           </span>
                           <span>
                              Use at least one lowercase, one uppercase, and one
                              number
                           </span>
                        </small>
                     </div>
                  </div>
                  {/* Privacy Policy and Terms of Service */}
                  <div className="text-justify text-xs text-gray-500 pb-4">
                     By continuing, you agree to our{" "}
                     <Link
                        href="/terms-of-service"
                        className="text-blue-500 hover:text-blue-600"
                     >
                        Terms of Service
                     </Link>{" "}
                     and acknowledge our{" "}
                     <Link
                        href="/privacy-policy"
                        className="text-blue-500 hover:text-blue-600"
                     >
                        Privacy Policy
                     </Link>
                     .
                  </div>

                  {/* <div className="flex justify-end text-blue-600 mb-4">
                     <Link href="/accounts/forgot-password">
                        Forgot Password?
                     </Link>
                  </div> */}

                  <button
                     type="submit"
                     disabled={!isDisabled || loading}
                     className={`w-full py-2 rounded font-semibold transition-all duration-300 ${
                        !isDisabled || loading
                           ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                           : "bg-green-700 text-white hover:bg-green-800 cursor-pointer"
                     }`}
                  >
                     {loading ? "Signing up..." : "Sign up"}
                  </button>
               </form>
               {/* <div className="mt-4 text-center text-sm">
                  Don&apos;t have an account?{" "}
                  <Link
                     href="/register"
                     className="text-blue-600 hover:underline"
                  >
                     Register here
                  </Link>
               </div> */}

               {/* Create an account? */}
               <button className="w-full text-center mt-4 text-sm text-blue-600 hover:underline border border-blue-600 rounded px-4 py-2">
                  <Link
                     href="/login"
                     //  className="mt-4 text-sm text-blue-600 hover:underline border border-blue-600 rounded px-4 py-2"
                  >
                     Existing account? Access it here
                  </Link>
               </button>
            </div>
         </div>
         {/* Modals */}
         <AccountCreated
            isOpen={showSuccess}
            onClose={() => setShowSuccess(false)}
            title="Account Created"
            message="You're all set! Just check your email to verify your account, then you’re good to go."
         />
      </>
   );
}
