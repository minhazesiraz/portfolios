import AvatarComps from "@/app/components/AvatarComps";
import LogoutComps from "@/app/components/LogoutComps";
import Footer from "@/components/Footer";
import HorizontalTraveling from "@/components/HorizontalTraveling";

export default async function PrincipalLayout({ children }) {
   const logout = await LogoutComps();
   const avatar = await AvatarComps();

   return (
      <>
         <HorizontalTraveling logout={logout} avatar={avatar} />
         <main className="container mx-auto">{children}</main>
         <Footer />
      </>
   );
}
