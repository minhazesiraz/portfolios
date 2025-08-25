import { getWorks } from "@/app/queries/works-qrs";
import WorksComps from "@/components/works/works-comps";

export const metadata = {
   title: "Works | Minhaz E Siraz",
   description:
      "Browse latest showcases highlighting skills in UI/UX Design, Full-Stack Web Design, and End-to-End Data Analytics. Each showcase demonstrates creativity, professional expertise, and impactful results."
};

// export async function generateMetadata({ params }) {
//    const works = await getWorks(); // get latest or single by slug/id
//    const latest = works[0];

//    return {
//       title: latest ? `${latest.titles} | Portfolio` : "Portfolio",
//       description: latest
//          ? `Explore ${latest.titles}, a ${latest.categories} project in ${latest.type}.`
//          : "Browse latest works in UI/UX, Web Development, App Development, and Data Analytics.",
//       openGraph: {
//          title: latest?.titles || "Works | Minhaz E Siraz",
//          description:
//             latest?.titles ||
//             "Showcasing creative design, full-stack web apps, and data analytics solutions.",
//          images: [
//             {
//                url: latest?.images || "/default-thumbnail.png",
//                width: 1200,
//                height: 630,
//                alt: latest?.titles || "Portfolio preview"
//             }
//          ]
//       }
//    };
// }

export default async function Works() {
   const works = await getWorks();

   return <WorksComps works={works} />;
}
