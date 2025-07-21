// import AvatarComps from "@/app/components/AvatarComps";
import VerticalTravelingComps from "@/components/menus/CMS/vertical-traveling-comps";
import LogoutComps from "@/components/menus/logout-comps";

export default async function PrincipalLayout({ children }) {
   const logout = await LogoutComps();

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
            <div className="w-64 flex-shrink-0">
               {/* This div won't shrink below 64px width. */}
               <VerticalTravelingComps logout={logout} />
            </div>
            <div className="flex-grow">
               {/* This div will take the remaining space. */}
               {children}
            </div>
         </div>
      </>
   );
}
