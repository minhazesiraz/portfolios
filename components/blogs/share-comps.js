import Link from "next/link";
import { GrShareOption } from "react-icons/gr";
import { MdWhatsapp } from "react-icons/md";
import { PiTelegramLogoThin } from "react-icons/pi";
import {
   SlSocialFacebook,
   SlSocialLinkedin,
   SlSocialTwitter
} from "react-icons/sl";

export default function ShareComps({ blog }) {
   const { slug, titles } = blog;

   const baseUrl = process.env.NEXT_PUBLIC_URL || "https://minhazesiraz.com";

   const shares = [
      {
         logos: <MdWhatsapp />,
         href: `https://api.whatsapp.com/send?text=${encodeURIComponent(
            `${titles} ${baseUrl}/blogs/${slug}`
         )}`
      },
      {
         logos: <SlSocialFacebook />,
         href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            `${baseUrl}/blogs/${slug}`
         )}`
      },
      {
         logos: <SlSocialLinkedin />,
         href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            `${baseUrl}/blogs/${slug}`
         )}`
      },
      {
         logos: <SlSocialTwitter />,
         href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
            `${baseUrl}/blogs/${slug}`
         )}&text=${encodeURIComponent(titles)}`
      },
      {
         logos: <PiTelegramLogoThin />,
         href: `https://t.me/share/url?url=${encodeURIComponent(
            `${baseUrl}/blogs/${slug}`
         )}&text=${encodeURIComponent(titles)}`
      }
   ];

   return (
      <div className="group flex items-center gap-2">
         {/* Main FAB Button */}
         <button
            type="button"
            className="relative z-10 flex items-center justify-between h-12 w-auto pl-0 pr-4 text-white text-xl transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 bg-blue-500"
            style={{
               borderRadius: "25px 8px 8px 25px"
            }}
            aria-label="Share"
         >
            <span className="flex items-center justify-center h-12 w-12 rounded-full flex-shrink-0 outline-4 outline-white outline-offset-0 bg-blue-700 outline-solid">
               <GrShareOption className="text-white text-2xl" />
            </span>

            <span className="ml-2 font-semibold tracking-wide">SHARE</span>
         </button>

         {/* Action Buttons: appear left to right with delay */}
         {shares.map((piece, i) => (
            <Link
               key={i}
               href={piece.href}
               target="_blank"
               rel="noopener noreferrer"
               aria-label={`Share on WhatsApp`}
               className={`flex h-0 w-0 translate-y-2 items-center justify-center overflow-hidden rounded-lg bg-blue-500 text-white shadow transition-all duration-300 ease-in-out
                  group-hover:h-12 group-hover:w-12 group-hover:translate-y-0 group-hover:opacity-100
                  opacity-0 delay-[${(i + 1) * 100}ms]
                  hover:bg-blue-700 hover:text-white
               `}
            >
               <span title="Share on Twitter" className="text-2xl">
                  {piece.logos}
               </span>
            </Link>
         ))}
      </div>
   );
}

{
   /* href: `https://www.facebook.com/sharer/sharer.php?u=${process.env.NEXT_PUBLIC_URL}/blogs/${slug}` */
}
