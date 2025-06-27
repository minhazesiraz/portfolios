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
import { SiMaildotcom } from "react-icons/si";
import { TbLocationFilled } from "react-icons/tb";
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
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaTwitter />,
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaFacebook />,
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaFacebookMessenger />,
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      },
      {
         logos: <FaGithub />,
         href: "https://www.facebook.com/minhazesiraz",
         aria_label: "LinkedIn Profile"
      }
   ];

   return (
      <>
         <div className="space-y-4">
            {/* {contactDetails.map(({ symbol, title, href, helper }, i) => (
               <div
                  key={i}
                  className="flex items-start gap-4 border-b border-slate-700 pb-5 last:border-none"
               >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md text-lg">
                     {symbol}
                  </div>
                  <div>
                     {href ? (
                        <a
                           href={href}
                           className="text-base font-semibold tracking-wide hover:underline"
                        >
                           {title}
                        </a>
                     ) : (
                        <p className="text-base font-semibold tracking-wide">
                           {title}
                        </p>
                     )}
                     <p className="text-sm mt-1">{helper}</p>
                  </div>
               </div>
            ))} */}

            {/* <h2 className="text-2xl font-bold">Let’s connect</h2> */}
            <p>
               Data Analyst | Transforming Data into Actionable Insights | Power
               BI · Excel · Python | Driving Business Growth with Analytics
            </p>

            <div className="mt-6 space-y-2 text-lg">
               <div className="flex items-center gap-2">
                  <span className="font-semibold">
                     <TfiHeadphoneAlt />
                  </span>{" "}
                  <a href="tel:+8801736111145" className="hover:underline">
                     +8801736111145
                  </a>
               </div>
               <div className="flex items-center gap-2">
                  <span className="font-semibold">
                     <SiMaildotcom />
                  </span>{" "}
                  <a
                     href="mailto:minhazesiraz@gmail.com"
                     className="hover:underline"
                  >
                     minhazesiraz@gmail.com
                  </a>
               </div>
               <div className="flex items-center gap-2">
                  <span className="font-semibold">
                     <TbLocationFilled />
                  </span>
                  Based in Bangladesh · Available Worldwide
               </div>
               <h2 className="mt-6">Connect with Me</h2>
               <div className="flex items-center gap-4 mt-4 text-2xl">
                  {viaLinks.map(({ logos, href, aria_label }, i) => (
                     <Link key={i} href={href} aria-label={aria_label}>
                        {logos}
                     </Link>
                  ))}
               </div>
            </div>
         </div>
      </>
   );
}
