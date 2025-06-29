import Footer from "@/components/Footer";
import HorizontalTraveling from "@/components/HorizontalTraveling";

export default function PrincipalLayout({ children }) {
   return (
      <>
         {/* <HorizontalTraveling /> */}
         <HorizontalTraveling />
         <main className="container mx-auto">{children}</main>
         <Footer />
      </>
   );
}
