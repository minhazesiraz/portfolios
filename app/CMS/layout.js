// import AvatarComps from "@/app/components/AvatarComps";
import { auth } from "@/auth";
import AvatarComps from "@/components/menus/avatar-comps";
import VerticalTravelingComps from "@/components/menus/CMS/vertical-traveling-comps";
import LogoutComps from "@/components/menus/logout-comps";

export default async function PrincipalLayout({ children }) {
   const logout = await LogoutComps();
   const avatar = await AvatarComps();
   const session = await auth();

   return (
      <>
         {/* <main
         //  className="container mx-auto"
         >
            <div
            // className="container px-6 m-auto"
            >
               <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
                  <div className="col-span-4 lg:col-span-3">
                     <VerticalTravelingComps logout={logout} />
                  </div>
                  <div className="col-span-4 lg:col-span-9">{children}</div>
               </div>
            </div>
         </main> */}
         <div className="flex">
            {/* Sidebar */}
            <div className="hidden md:block md:w-72 md:flex-shrink-0">
               <VerticalTravelingComps
                  logout={logout}
                  avatar={avatar}
                  session={session}
               />
            </div>

            {/* Main Content Area */}
            <div className="flex-grow">
               <VerticalTravelingComps
                  logout={logout}
                  avatar={avatar}
                  session={session}
               />
               {children}
            </div>
         </div>
      </>
   );
}
