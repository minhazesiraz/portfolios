// "use client";

// import Image from "next/image";
// import Link from "next/link";

// // src="/analytics.jpg"
// // width={384}
// // height={384}

// export default function FlyoutMenusComps({ items, onClick }) {
//    //  const router = useRouter();

//    return (
//       <div
//          className="container mx-auto grid grid-cols-1 gap-8 mt-4 lg:grid-cols-3 px-6"
//          //  className="grid grid-cols-1 gap-8 mt-4 lg:grid-cols-3 px-6"
//       >
//          {items.map(({ name, href, idol, desc }, i) => (
//             <div key={i} className="my-6">
//                <Link
//                   href={href}
//                   onClick={onClick}
//                   className="flex flex-col bg-slate-100 dark:bg-slate-800 sm:flex-row rounded-lg overflow-hidden cursor-pointer"
//                >
//                   {/*  <!-- Image --> */}
//                   <figure className="flex-1">
//                      <Image
//                         src="/contactdetails.jpg"
//                         width={384}
//                         height={384}
//                         alt="card image"
//                         className="object-cover min-h-full aspect-auto"
//                      />
//                   </figure>
//                   {/*  <!-- Body--> */}
//                   <div className="flex-1 p-6 sm:mx-6 sm:px-0">
//                      <header className="flex gap-4 mb-4">
//                         {/* <a
//                            href="#"
//                            className="relative inline-flex items-center justify-center w-12 h-12 text-white rounded-full"
//                         >
//                            <Image
//                               // src="https://i.pravatar.cc/48?img=24"
//                               src="/analytics.jpg"
//                               alt="user name"
//                               title="user name"
//                               width={48}
//                               height={48}
//                               className="max-w-full rounded-full"
//                            />
//                         </a> */}
//                         <div>
//                            <h3 className="text-xl font-medium">{name}</h3>
//                            {/* <p className="text-sm text-slate-400">
//                               {" "}
//                               By Sue, jun 3 2023
//                            </p> */}
//                         </div>
//                      </header>
//                      <p className="text-gray-500 dark:text-gray-400">{desc}</p>
//                   </div>
//                </Link>
//             </div>
//          ))}
//       </div>
//       // <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-white dark:bg-gray-800 shadow-lg border border-slate-200 dark:border-slate-700 rounded-md pointer-events-auto">
//       //    {items.map(({ name, href, idol, desc }, i) => (
//       //       <Link
//       //          key={i}
//       //          href={href}
//       //          onClick={onClick}
//       //          className="flex items-start gap-3 hover:text-blue-600 transition"
//       //       >
//       //          <span className="text-xl mt-1 text-blue-500">{idol}</span>
//       //          <div>
//       //             <h4 className="font-semibold">{name}</h4>
//       //             <p className="text-sm text-gray-600 dark:text-gray-400">
//       //                {desc}
//       //             </p>
//       //          </div>
//       //       </Link>
//       //    ))}
//       // </div>
//    );
// }

"use client";

import Image from "next/image";
import Link from "next/link";

export default function FlyoutMenusComps({ items, onClick }) {
   return (
      <div className="container mx-auto grid grid-cols-1 gap-8 mt-4 lg:grid-cols-3 px-6 py-3">
         {items.map(({ name, href, idol, desc }, i) => (
            <div key={i} className="flex h-full">
               <Link
                  href={href}
                  onClick={onClick}
                  className="flex flex-col sm:flex-row bg-slate-100 dark:bg-slate-800 
                             rounded-lg overflow-hidden cursor-pointer 
                             h-full w-full mx-auto my-auto"
               >
                  {/* Image */}
                  <figure className="flex-1">
                     <Image
                        src="/contactdetails.jpg"
                        width={384}
                        height={384}
                        alt="card image"
                        className="object-cover w-full h-full"
                     />
                  </figure>

                  {/* Body */}
                  <div className="flex-1 p-6 sm:mx-6 sm:px-0 flex flex-col justify-between">
                     <header className="mb-4">
                        <h3 className="text-xl font-medium">{name}</h3>
                     </header>
                     <p className="text-gray-500 dark:text-gray-400">{desc}</p>
                  </div>
               </Link>
            </div>
         ))}
      </div>
   );
}
