import Link from "next/link";
import { FaTelegramPlane, FaTwitter } from "react-icons/fa";
import { FaDiscord, FaSnapchat } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { TfiFacebook, TfiLinkedin } from "react-icons/tfi";

export default function FootersComps() {
   const viaLinks = [
      {
         logos: <TfiLinkedin />,
         href: "https://www.linkedin.com/in/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <TfiFacebook />,
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaTwitter />,
         href: "https://x.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaTelegramPlane />,
         href: "https://t.me/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaDiscord />,
         href: "https://discord.com/users/1257056234323054663",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaSnapchat />,
         href: "https://stackoverflow.com/users/30918821/minhaz-e-siraz",
         aria_label: "Stack Overflow"
      },
      {
         logos: <FiGithub />,
         href: "https://github.com/minhazesiraz",
         aria_label: "GitHub Profile"
      }
   ];

   return (
      <>
         <footer className="flex justify-center px-4 text-gray-800 border-t border-white/30 dark:border-gray-900/30 bg-white/30 dark:text-white dark:bg-gray-900/30 backdrop-blur-md shadow-[0_-1px_3px_0_rgba(0,0,0,0.1)]">
            <div className="container px-6 py-6">
               <h1 className="text-lg font-bold text-center lg:text-2xl">
                  Join 31,000+ others and never miss <br /> out on new tips,
                  tutorials, and more.
               </h1>

               <form className="flex flex-col justify-center mx-auto mt-6 space-y-3 md:space-y-0 md:flex-row">
                  <label htmlFor="email" className="sr-only">
                     Email address
                  </label>
                  <input
                     id="email"
                     type="email"
                     placeholder="Email Address"
                     className="px-4 py-2 text-gray-700 bg-white border rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-opacity-40 focus:ring-blue-300"
                  />
                  <button
                     type="submit"
                     className="w-full px-6 py-2.5 text-sm font-medium tracking-wider text-white transition-colors duration-300 transform md:w-auto md:mx-4 focus:outline-none bg-gray-800 rounded-lg hover:bg-gray-700 focus:ring focus:ring-gray-300 focus:ring-opacity-80"
                  >
                     Subscribe
                  </button>
               </form>

               <hr className="h-px bg-gray-200 border-none my-7 dark:bg-gray-700" />

               <div className="flex flex-col items-center justify-between md:flex-row">
                  <Link href="/">Minhaz E Siraz</Link>

                  <div className="flex mt-4 md:m-0">
                     <div className="-mx-2 flex gap-0.5">
                        {viaLinks.map(({ logos, href, aria_label }, i) => (
                           <Link
                              key={i}
                              href={href}
                              className="px-2 text-sm text-gray-600 transition-colors duration-300 dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 hover:underline"
                           >
                              {logos}
                           </Link>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </footer>
      </>
   );
}
