"use client"; // This directive makes the component a Client Component

import { handleLogout } from "@/app/actions/granting/logout-acts"; // Your existing Server Action for logout
import { useSession } from "next-auth/react"; // Import useSession for client-side session management
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BiLogInCircle, BiUserCircle } from "react-icons/bi"; // BiUserCircle for a generic avatar fallback
import { FaUserCircle } from "react-icons/fa"; // Example icon for a profile link
import { MdDashboard } from "react-icons/md"; // Example icon for a dashboard link

/**
 * Renders a user avatar with a dropdown menu for authenticated users.
 * If no user is authenticated, it displays a login link.
 * The dropdown includes user information, a profile link, a dashboard link (if admin),
 * and a logout button.
 */
export default function Testing() {
   // useSession hook provides session data and loading status on the client side.
   const { data: session, status } = useSession();
   const [isOpen, setIsOpen] = useState(false); // State to manage dropdown visibility
   const dropdownRef = useRef(null); // Ref to detect clicks outside the dropdown

   // Effect to close the dropdown when a click occurs outside of it.
   useEffect(() => {
      function handleClickOutside(event) {
         if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
         ) {
            setIsOpen(false); // Close the dropdown
         }
      }
      // Add event listener when component mounts
      document.addEventListener("mousedown", handleClickOutside);
      // Clean up event listener when component unmounts
      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
      };
   }, [dropdownRef]); // Dependency array ensures effect runs only if dropdownRef changes

   // Function to toggle dropdown visibility
   const toggleDropdown = () => {
      setIsOpen(!isOpen);
   };

   // Show a loading indicator while session status is "loading"
   if (status === "loading") {
      return (
         <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse flex items-center justify-center">
            <BiUserCircle className="w-6 h-6 text-gray-400" />
         </div>
      );
   }

   // If no user session, display a login link
   if (!session?.user) {
      return (
         <Link
            href="/login"
            className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
         >
            <BiLogInCircle className="w-5 h-5" />
            <span className="mx-2 text-sm font-medium">LOGIN</span>
         </Link>
      );
   }

   // If a user session exists, display the avatar and dropdown menu
   return (
      <div className="relative" ref={dropdownRef}>
         <button
            onClick={toggleDropdown}
            className="flex items-center focus:outline-none rounded-full transition-all duration-200 hover:ring-4 hover:ring-blue-300 dark:hover:ring-blue-600"
            aria-haspopup="true" // Indicates that the element has a popup context menu or sub-level menu
            aria-expanded={isOpen ? "true" : "false"} // Indicates whether the popup is currently expanded or collapsed
            aria-label="User menu" // Accessible label for the button
         >
            <Image
               src={
                  session.user.image || // Use 'image' field from NextAuth session
                  session.user.picture || // Fallback to 'picture' field if 'image' is not available
                  `https://placehold.co/40x40/cccccc/ffffff?text=${
                     session.user.name
                        ? session.user.name.charAt(0).toUpperCase()
                        : "U"
                  }` // Placeholder with user initial
               }
               alt={`${session.user.name || "User"}'s avatar`}
               width={32}
               height={32}
               className="rounded-full ring-2 ring-gray-300 dark:ring-gray-600 object-cover" // Ensure image covers the area
            />
         </button>

         {/* Dropdown Menu */}
         {isOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-700 rounded-lg shadow-xl py-1 z-50 transform origin-top-right transition-all duration-200 ease-out scale-100 opacity-100">
               {/* User Info Section */}
               <div className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-600">
                  <p className="font-semibold truncate">{session.user.name}</p>
                  <p className="text-gray-500 dark:text-gray-400 truncate">
                     {session.user.email}
                  </p>
               </div>

               {/* Navigation Links */}
               <div className="py-1">
                  {/* Example: Dashboard link (only for admin users) */}
                  {session.user.role === "admin" && (
                     <Link
                        href="/dashboard/admin"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                        onClick={() => setIsOpen(false)} // Close dropdown on click
                     >
                        <MdDashboard className="w-4 h-4 mr-2" />
                        Dashboard
                     </Link>
                  )}
                  {/* Profile Link */}
                  <Link
                     href="/profile"
                     className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                     onClick={() => setIsOpen(false)} // Close dropdown on click
                  >
                     <FaUserCircle className="w-4 h-4 mr-2" />
                     Profile
                  </Link>
               </div>

               {/* Logout Button */}
               <div className="border-t border-gray-200 dark:border-gray-600 my-1"></div>
               <form action={handleLogout} className="w-full">
                  <button
                     type="submit"
                     className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                     onClick={() => setIsOpen(false)} // Close dropdown on click
                  >
                     <BiLogInCircle className="w-4 h-4 mr-2" />
                     Logout
                  </button>
               </form>
            </div>
         )}
      </div>
   );
}
