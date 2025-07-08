// "use client";
import Footer from "@/components/Footer";
import HorizontalTraveling from "@/components/HorizontalTraveling";
import LogoutComps from "../components/LogoutComps";

export default async function PrincipalLayout({ children }) {
   const logout = await LogoutComps();

   return (
      <>
         <HorizontalTraveling logout={logout} />
         <main className="container mx-auto">{children}</main>
         <Footer />
      </>
   );
}
