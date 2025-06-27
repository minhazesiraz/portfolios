import Image from "next/image";
import Link from "next/link";
import {
   FaEnvelope,
   FaFacebook,
   FaFacebookMessenger,
   FaGithub,
   FaPhoneAlt,
   FaTwitter
} from "react-icons/fa";
import { RxLinkedinLogo } from "react-icons/rx";
import { SiMailboxdotorg } from "react-icons/si";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { TiSocialLinkedinCircular } from "react-icons/ti";

export default function ContactDetails() {
   const contactDetails = [
      {
         symbol: <TiSocialLinkedinCircular />,
         title: "Bangladesh",
         href: null,
         helper: "Based in Bangladesh — Available Worldwide"
      },
      {
         symbol: <FaPhoneAlt />,
         title: "+8801736111145",
         href: "tel:+8801736111145",
         helper: "Reach me directly or via WhatsApp"
      },
      {
         symbol: <FaEnvelope />,
         title: "minhazesiraz@gmail.com",
         href: "mailto:minhazesiraz@gmail.com",
         helper: "Send inquiries or proposals directly via email"
      }
   ];

   const viaLinks = [
      {
         logos: <RxLinkedinLogo />,
         href: "https://www.linkedin.com/in/minhazesiraz/",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaTwitter />,
         href: "https://twitter.com/minhazesiraz",
         aria_label: "Twitter Profile"
      },
      {
         logos: <FaFacebook />,
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "Facebook Profile"
      },
      {
         logos: <FaFacebookMessenger />,
         href: "https://m.me/minhazesiraz",
         aria_label: "Messenger"
      },
      {
         logos: <FaGithub />,
         href: "https://github.com/minhazesiraz",
         aria_label: "GitHub Profile"
      }
   ];

   return (
      <>
         <div className="space-y-4 text-center lg:text-left items-center lg:items-start flex flex-col">
            <div className="relative w-full h-52 overflow-hidden rounded">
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
            <p>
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
               <h2 className="">Lorem, ipsum dolor.</h2>
               <div className="flex justify-center lg:justify-start items-center gap-4 mb-6">
                  {viaLinks.map(({ logos, href, aria_label }, i) => (
                     <Link
                        key={i}
                        href={href}
                        aria-label={aria_label}
                        target="_blank"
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
