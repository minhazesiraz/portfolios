"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BsFillSignpostSplitFill } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FaRegChartBar } from "react-icons/fa6";
import { GoFileSymlinkFile } from "react-icons/go";
import { HiOutlineCurrencyBangladeshi } from "react-icons/hi";
import { LuSettings2 } from "react-icons/lu";
import { MdAccountTree, MdContactSupport } from "react-icons/md";
import { RiProgress3Line, RiQuillPenAiFill } from "react-icons/ri";
import { SiManageiq } from "react-icons/si";
import { TbShoppingCartMinus, TbTransactionEuro } from "react-icons/tb";

export default function AvatarMenusComps({ user, logout }) {
   const [isOpen, setIsOpen] = useState(false);
   const dropdownRef = useRef(null);

   const isAdminUser = user.role === "admin";

   const dashboardLinks = [
      {
         name: "Orders",
         href: "/workspaces/subscribers?tabs=orders",
         idol: <TbShoppingCartMinus />,
         desc: "Manage your orders",
         roles: ["subscriber"]
      },
      {
         name: "Milestones",
         href: "/workspaces/subscribers?tabs=milestones",
         idol: <RiProgress3Line />,
         desc: "Follow each stage of your service process",
         roles: ["subscriber"]
      },
      {
         name: "Files & Assets",
         href: "/workspaces/subscribers?tabs=files",
         idol: <GoFileSymlinkFile />,
         desc: "Access and manage shared resources",
         roles: ["subscriber"]
      },
      {
         name: "Invoices & Billing",
         href: "/workspaces/subscribers?tabs=invoices-billing",
         idol: <HiOutlineCurrencyBangladeshi />,
         desc: "Access invoices and billing details",
         roles: ["subscriber"]
      },
      {
         name: "Tickets",
         href: "/workspaces/subscribers?tabs=tickets",
         idol: <MdContactSupport />,
         desc: "Get help through service tickets",
         roles: ["subscriber"]
      },
      // {
      //    name: "Write a Reviews",
      //    href: "/workspaces/subscribers?tabs=reviews",
      //    idol: <MdFeedback />,
      //    desc: "Share your feedback and reviews",
      //    roles: ["subscriber"]
      // },
      {
         name: "Your Posts",
         href: "/workspaces/subscribers?tabs=posts",
         idol: <BsFillSignpostSplitFill />,
         desc: "Manage your articles and posts",
         roles: ["admin", "editor"]
      },
      {
         name: "About You",
         href: "/workspaces/subscribers?tabs=personals",
         idol: <CgProfile />,
         desc: "Edit your profile details",
         roles: ["admin", "editor", "subscriber"]
      },
      {
         name: "Security Settings",
         href: "/workspaces/subscribers?tabs=security-settings",
         idol: <LuSettings2 />,
         desc: "Update security preferences",
         roles: ["admin", "editor", "subscriber"]
      },
      {
         name: "Manage Articles",
         href: "/workspaces/blogs",
         idol: <SiManageiq />,
         desc: "Manage your articles and blogs",
         roles: ["admin", "editor"]
      },
      {
         name: "Create Article",
         href: "/workspaces/posts",
         idol: <RiQuillPenAiFill />,
         desc: "Create new articles and blogs",
         roles: ["admin", "editor"]
      },
      {
         name: "Usage Stats",
         href: "/workspaces/charts",
         idol: <FaRegChartBar />,
         desc: "Detailed analytic data reviews management",
         roles: ["admin"]
      },
      {
         name: "Manage Accounts",
         href: "/workspaces/users",
         idol: <MdAccountTree />,
         desc: "Manage user accounts and permissions",
         roles: ["admin"]
      },
      // {
      //    name: "Settings",
      //    href: "/workspaces/settings",
      //    idol: <IoSettingsOutline />,
      //    desc: "Configure your account settings",
      //    roles: ["admin"]
      // },
      {
         name: "Manage Orders",
         href: "/workspaces/orders",
         idol: <TbTransactionEuro />,
         desc: "Oversee orders and transactions.",
         roles: ["admin"]
      },
      {
         name: "Allocate Orders",
         href: "/workspaces/allocate-orders",
         idol: <TbTransactionEuro />,
         desc: "Allocate orders to subscribers.",
         roles: ["admin"]
      }
   ];

   useEffect(() => {
      function handleClickOutside(e) {
         if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setIsOpen(false);
         }
      }

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
         document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   return (
      <div className="relative" ref={dropdownRef}>
         <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none flex items-center cursor-pointer"
         >
            <Image
               src={
                  user?.picture ||
                  `https://placehold.co/40x40/cccccc/ffffff?text=${
                     user?.name?.charAt(0).toUpperCase() || "U"
                  }`
               }
               alt="Avatar"
               width={28}
               height={28}
               //  className="rounded-full ring-2 ring-blue-300 dark:ring-blue-600 object-cover"
               className="w-7 h-7 rounded-full object-cover object-center border-2 border-blue-400 dark:border-blue-600"
            />
         </button>

         {isOpen && (
            <div className="absolute right-0 z-50 w-64 mt-3.5 bg-white dark:bg-gray-800 shadow rounded-xs py-2">
               <div className="px-4 py-2 text-gray-700 dark:text-gray-300">
                  <p className="font-semibold truncate">{user.name}</p>
                  <p className="text-xs truncate">{user.email}</p>
               </div>

               <hr className="border-gray-200 dark:border-gray-700 mb-1" />

               <ul className="py-1">
                  {dashboardLinks
                     .filter(({ roles }) => roles.includes(user.role))
                     .map(({ href, idol, name, desc }, i) => (
                        <li key={i}>
                           <Link
                              href={href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-start gap-2 px-4 py-2 text-sm text-slate-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                           >
                              <span className="mt-1">{idol}</span>
                              <span className="flex flex-col">
                                 <span className="font-medium">{name}</span>
                                 <span className="text-xs opacity-70">
                                    {desc}
                                 </span>
                              </span>
                           </Link>
                        </li>
                     ))}
               </ul>

               <hr className="border-gray-200 dark:border-gray-700 mb-2 mt-1" />

               {logout}
            </div>
         )}
      </div>
   );
}
