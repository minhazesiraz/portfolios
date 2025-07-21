import { auth } from "@/auth";
import Footer from "@/components/Footer";
import AvatarComps from "@/components/menus/avatar-comps";
import CMSMenusComps from "@/components/menus/cms-menus-comps";
import HorizontalTravelingComps from "@/components/menus/horizontal-traveling-comps";
import LogoutComps from "@/components/menus/logout-comps";

export default async function PrincipalLayout({ children }) {
   const logout = await LogoutComps();
   const avatar = await AvatarComps();
   const cms_menus = await CMSMenusComps();
   const session = await auth();

   return (
      <>
         <HorizontalTravelingComps
            logout={logout}
            avatar={avatar}
            cms_menus={cms_menus}
            session={session}
         />
         <main className="container mx-auto">{children}</main>
         <Footer />
      </>
   );
}
