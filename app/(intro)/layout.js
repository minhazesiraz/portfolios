import { auth } from "@/auth";
import FootersComps from "@/components/footers-comps";
import LiveChat from "@/components/LiveChat";
import AvatarComps from "@/components/menus/avatar-comps";
import HorizontalTravelingComps from "@/components/menus/horizontal-traveling-comps";
import LogoutComps from "@/components/menus/logout-comps";
import SidebarProfile from "@/components/menus/SidebarProfile";

export default async function PrincipalLayout({ children }) {
   const logout = await LogoutComps();
   const avatar = await AvatarComps();
   const session = await auth();
   //  console.log("intro:", session.user);

   return (
      <>
         <HorizontalTravelingComps
            logout={logout}
            avatar={avatar}
            session={session}
            mobileProfile={<SidebarProfile variant="mobile" />}
         />
         <main>{children}</main>
         <LiveChat />
         {/* <ThemeToggle /> */}
         <FootersComps />
      </>
   );
}
