import Image from "next/image";
import Link from "next/link";
import { FaTelegramPlane, FaTwitter } from "react-icons/fa";
import { FaDiscord, FaSnapchat } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { SiMailboxdotorg } from "react-icons/si";
import { TfiFacebook, TfiHeadphoneAlt, TfiLinkedin } from "react-icons/tfi";

export default function Inform() {
   const viaLinks = [
      {
         logos: <TfiLinkedin />,
         href: "https://www.linkedin.com/in/minhazesiraz/",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <TfiFacebook />,
         href: "https://www.linkedin.com/in/minhazesiraz/",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaTwitter />,
         href: "https://www.linkedin.com/in/minhazesiraz/",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaTelegramPlane />,
         href: "https://www.linkedin.com/in/minhazesiraz/",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaDiscord />,
         href: "https://www.linkedin.com/in/minhazesiraz/",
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
      // {
      //    logos: <FaOrcid />,
      //    href: "https://orcid.org/0009-0006-9883-3714",
      //    aria_label: "ORCID"
      // },
      // {
      //    logos: <FaDev />,
      //    href: "https://dev.to/minhazesiraz",
      //    aria_label: "Dev.to"
      // }
      // {
      //    logos: <FaTwitter />,
      //    href: "https://twitter.com/minhazesiraz",
      //    aria_label: "Twitter Profile"
      // },
      // {
      //    logos: <FaFacebook />,
      //    href: "https://www.facebook.com/minhazesiraz",
      //    aria_label: "Facebook Profile"
      // }
   ];

   return (
      <>
         <div className="space-y-4 text-center lg:text-left items-center lg:items-start flex flex-col">
            <div
               // className="relative w-full h-52 overflow-hidden rounded"
               className="relative w-full h-52 aspect-video overflow-hidden rounded-lg shadow-md"
            >
               <Image
                  src="/contactdetails.jpg"
                  alt="Contact details"
                  fill
                  className="object-cover"
               />

               {/* Overlay */}
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  {/* <h2 className="text-white text-xl font-semibold">
                     Explore More
                  </h2> */}
               </div>
            </div>

            <h2 className="text-2xl font-bold">Minhaz E Siraz</h2>
            <p className="text-gray-500 dark:text-gray-400">
               Lorem ipsum dolor sit amet consectetur adipisicing elit.
               Voluptatum velit eveniet assumenda error ab saepe porro, aliquid
               reiciendis iure aut.
            </p>

            <div className="space-y-2">
               <div className="flex justify-center lg:justify-start items-center gap-2">
                  <span className="font-semibold">
                     <TfiHeadphoneAlt />
                  </span>
                  <a href="tel:+8801736111145" className="hover:underline">
                     +880 1736 111 145
                  </a>
               </div>
               <div className="flex justify-center lg:justify-start items-center gap-2">
                  <span className="font-semibold">
                     <SiMailboxdotorg />
                  </span>
                  <a
                     href="mailto:minhazesiraz@gmail.com"
                     className="hover:underline"
                  >
                     minhazesiraz@gmail.com
                  </a>
               </div>
               {/* <div className="flex justify-center lg:justify-start items-center gap-2">
                  <span className="font-semibold">
                     <FaHome />
                  </span>
                  Based in Bangladesh · Available Worldwide
               </div> */}
            </div>
            <div>
               <h2 className="pb-3">Connect With Me</h2>
               <div className="flex justify-center lg:justify-start items-center gap-4 mb-6">
                  {viaLinks.map(({ logos, href, aria_label }, i) => (
                     <Link
                        key={i}
                        href={href}
                        aria-label={aria_label}
                        target="_blank"
                        className="text-white bg-gray-800 hover:scale-125 duration-150 rounded p-1 lg:p-2"
                     >
                        {logos}
                     </Link>
                  ))}
               </div>
            </div>
         </div>
      </>
   );
}
