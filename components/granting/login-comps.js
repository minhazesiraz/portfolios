"use client";

import { credentialsLogin } from "@/app/actions/granting/login-acts";
import OnlinePlatforms from "@/components/granting/OnlinePlatforms";
import Spinners from "@/components/Spinners";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginComps() {
   const [showPassword, setShowPassword] = useState(false);
   const [loading, setLoading] = useState(false);
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState(null);
   const router = useRouter();

   const isDisabled = !email || password.length < 8;

   const onSubmit = async (e) => {
      e.preventDefault();
      setLoading(true); // Start loading when the form is submitted
      setError(null); // Clear any previous errors on new submission

      try {
         const formData = new FormData(e.target);
         /* const userData = Object.fromEntries(formData.entries());
            const { email, password } = userData; */
         const response = await credentialsLogin(formData);

         if (response?.error) {
            // console.error("Login failed:", response.error);
            setError(response.error);
         } else {
            //  console.log("Login successful");
            router.push("/");
         }
      } catch (error) {
         //  console.error("An unexpected error occurred:", error);
         setError("An unexpected error occurred. Please try again.");
      } finally {
         setLoading(false); // Always stop loading, regardless of success or failure
      }
   };

   return (
      <>
         {/* Desktop Layout (md and above) */}
         <div className="hidden md:flex min-h-screen w-full bg-[url('/analytics.jpg')] bg-cover bg-center bg-fixed relative">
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
                  <Link
                     href="/services"
                     className="mt-4 inline-block text-blue-400 underline hover:text-blue-600"
                  >
                     Explore More →
                  </Link>
               </div>

               {/* Login Form */}
               <form
                  onSubmit={onSubmit}
                  // className="w-full max-w-sm bg-white opacity-85 text-black rounded-lg shadow-lg p-6"
                  className="w-full max-w-sm bg-white/30 backdrop-blur-sm text-white rounded-lg shadow-lg p-6"
               >
                  <h2 className="text-2xl font-semibold mb-4 text-white font-serif">
                     Log in to your account
                  </h2>

                  <OnlinePlatforms name="Log in" />

                  <div className="relative flex items-center my-6">
                     <div className="flex-grow border-t border-gray-400" />
                     <span className="px-3 text-sm text-gray-200">
                        Or with email and password
                     </span>
                     <div className="flex-grow border-t border-gray-300" />
                  </div>

                  {/* Email */}
                  <div className="relative my-6">
                     <input
                        id="email-desktop"
                        type="email"
                        name="email"
                        placeholder="Your email"
                        className="peer h-12 w-full rounded border border-gray-400 bg-transparent px-4 text-white placeholder-transparent outline-none focus:border-emerald-500"
                        // onChange={(e) => setEmail(e.target.value)}
                        onChange={(e) => {
                           setEmail(e.target.value);
                           setError(null);
                        }}
                     />
                     <label
                        htmlFor="email-desktop"
                        className="absolute left-2 -top-4 z-[1] px-2 text-xs text-gray-300 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-xs peer-focus:text-emerald-500"
                     >
                        Email address
                     </label>
                  </div>

                  <div className="relative mt-6 mb-2">
                     <input
                        id="password-desktop"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="your password"
                        className="peer relative h-12 w-full rounded border border-gray-400 bg-transparent px-4 pr-12 text-white placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        // onChange={(e) => setPassword(e.target.value)}
                        onChange={(e) => {
                           setPassword(e.target.value);
                           setError(null);
                        }}
                     />
                     <label
                        htmlFor="password-desktop"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-gray-300 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-gray-900/10 before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Password
                     </label>
                     {showPassword ? (
                        <svg
                           onClick={() => setShowPassword(!showPassword)}
                           xmlns="http://www.w3.org/2000/svg"
                           className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-gray-400 peer-disabled:cursor-not-allowed"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           aria-labelledby="title-8 description-8"
                           role="graphics-symbol"
                        >
                           <title id="title-8">Hide password icon</title>
                           <desc id="description-8">Icon to hide password</desc>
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
                           className="absolute top-3 right-4 h-6 w-6 cursor-pointer stroke-gray-400 peer-disabled:cursor-not-allowed"
                           fill="none"
                           viewBox="0 0 24 24"
                           stroke="currentColor"
                           strokeWidth="1.5"
                           aria-labelledby="title-8d description-8d"
                           role="graphics-symbol"
                        >
                           <title id="title-8d">Show password icon</title>
                           <desc id="description-8d">
                              Icon to show password
                           </desc>
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                           />
                        </svg>
                     )}
                  </div>

                  <div className="flex justify-end text-blue-400 hover:text-blue-300 mb-4">
                     <Link href="/accounts/forgot-password">
                        Forgot Password?
                     </Link>
                  </div>

                  {/* Error Message Display */}
                  {error && (
                     <div className="text-red-400 text-sm text-center mb-4">
                        {error}
                     </div>
                  )}

                  {/* Submit */}
                  <div className="mt-2">
                     <button
                        type="submit"
                        disabled={isDisabled || loading}
                        className={`w-full py-2 rounded font-semibold transition-all duration-300 ${
                           isDisabled || loading
                              ? "bg-gray-400/50 text-gray-300 cursor-not-allowed"
                              : "text-white bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 cursor-pointer"
                        }`}
                     >
                        {loading ? (
                           <span className="flex items-center justify-center gap-2">
                              Logging in <Spinners />
                           </span>
                        ) : (
                           "Log in"
                        )}
                     </button>
                  </div>

                  <div className="mt-4 text-sm text-center text-gray-300">
                     Don&apos;t have an account?{" "}
                     <Link
                        href="/register"
                        className="text-blue-400 hover:underline"
                     >
                        Register here
                     </Link>
                  </div>
               </form>
            </div>
         </div>

         {/* 📱 Mobile Layout (below md) */}
         <div className="md:hidden flex items-center justify-center min-h-screen w-full bg-white text-black p-2">
            <div className="w-full max-w-md p-2 flex flex-col items-center justify-around min-h-screen">
               <form onSubmit={onSubmit} className="w-full max-w-sm">
                  <h2 className="text-2xl font-semibold mb-4 text-green-800 font-serif">
                     Log in to your account
                  </h2>

                  <OnlinePlatforms name="Log in" />

                  <div className="relative flex items-center my-6">
                     <div className="flex-grow border-t border-gray-300" />
                     <span className="px-3 text-sm text-gray-500">
                        Or with email and password
                     </span>
                     <div className="flex-grow border-t border-gray-300" />
                  </div>

                  {/* Email address */}
                  <div className="relative my-6">
                     <input
                        id="email-mobile"
                        type="email"
                        name="email"
                        placeholder="Your email"
                        className="peer relative h-12 w-full rounded border border-gray-300 px-4 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        // onChange={(e) => setEmail(e.target.value)}
                        onChange={(e) => {
                           setEmail(e.target.value);
                           setError(null); // Clear error on email change
                        }}
                     />
                     <label
                        htmlFor="email-mobile"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Email address
                     </label>
                  </div>

                  {/* Password */}
                  <div className="relative mt-6 mb-2">
                     <input
                        id="password-mobile"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="your password"
                        className="peer relative h-12 w-full rounded border border-gray-300 px-4 pr-12 text-slate-500 placeholder-transparent outline-none transition-all autofill:bg-white invalid:border-pink-500 invalid:text-pink-500 focus:border-emerald-500 focus:outline-none invalid:focus:border-pink-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                        // onChange={(e) => setPassword(e.target.value)}
                        onChange={(e) => {
                           setPassword(e.target.value);
                           setError(null); // Clear error on password change
                        }}
                     />
                     <label
                        htmlFor="password-mobile"
                        className="absolute left-2 -top-2 z-[1] cursor-text px-2 text-xs text-slate-400 transition-all before:absolute before:top-0 before:left-0 before:z-[-1] before:block before:h-full before:w-full before:bg-white before:transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-autofill:-top-2 peer-required:after:text-pink-500 peer-required:after:content-['\00a0*'] peer-invalid:text-pink-500 peer-focus:-top-2 peer-focus:cursor-default peer-focus:text-xs peer-focus:text-emerald-500 peer-invalid:peer-focus:text-pink-500 peer-disabled:cursor-not-allowed peer-disabled:text-slate-400 peer-disabled:before:bg-transparent"
                     >
                        Password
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
                           <title id="title-8">Hide password icon</title>
                           <desc id="description-8">Icon to hide password</desc>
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
                           <title id="title-8d">Show password icon</title>
                           <desc id="description-8d">
                              Icon to show password
                           </desc>
                           <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                           />
                        </svg>
                     )}
                  </div>

                  <div className="flex justify-end text-blue-600 mb-4">
                     <Link href="/accounts/forgot-password">
                        Forgot Password?
                     </Link>
                  </div>

                  {/* Error Message Display */}
                  {error && (
                     <div className="text-red-600 text-sm text-center mb-4">
                        {error}
                     </div>
                  )}

                  <button
                     type="submit"
                     disabled={isDisabled || loading}
                     className={`w-full py-2 rounded font-semibold transition-all duration-300 ${
                        isDisabled || loading
                           ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                           : "bg-blue-700 text-white hover:bg-blue-800"
                     }`}
                  >
                     {/* {loading ? "Logging in..." : "Log in"} */}
                     {loading ? (
                        <span className="flex items-center justify-center gap-2">
                           Logging in <Spinners />
                        </span>
                     ) : (
                        "Log in"
                     )}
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
                     href="/register"
                     //  className="mt-4 text-sm text-blue-600 hover:underline border border-blue-600 rounded px-4 py-2"
                  >
                     Create an account?
                  </Link>
               </button>
            </div>
         </div>
      </>
   );
}
