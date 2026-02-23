// // // components/blogs/Mdx.tsx or .jsx (server component)
// // import CodeBlock from "@/components/code-block";
// // import { compileMDX } from "next-mdx-remote/rsc";
// // import Image from "next/image";
// // import rehypeAutolinkHeadings from "rehype-autolink-headings";
// // import rehypePrettyCode from "rehype-pretty-code";
// // import rehypeSlug from "rehype-slug";
// // import remarkGfm from "remark-gfm";

// // const mdxOptions = {
// //    parseFrontmatter: false,
// //    mdxOptions: {
// //       remarkPlugins: [remarkGfm],
// //       rehypePlugins: [
// //          rehypeSlug,
// //          [rehypeAutolinkHeadings, { behavior: "wrap" }],
// //          [rehypePrettyCode, { theme: "github-dark" }]
// //       ]
// //    }
// // };

// // const components = {
// //    // Optional: style your MDX elements
// //    h1: (props) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
// //    img: (props) => (
// //       <Image
// //          height={384}
// //          width={384}
// //          className="rounded-lg my-4"
// //          loading="lazy"
// //          alt={props.alt || ""}
// //          {...props}
// //       />
// //    ),
// //    pre: (props) => <pre className="my-4 overflow-auto rounded-lg" {...props} />,
// //    CodeBlock
// // };

// // export default async function Mdx({ source }) {
// //    const { content } = await compileMDX({
// //       source,
// //       options: mdxOptions,
// //       components
// //    });
// //    return <div className="prose dark:prose-invert max-w-none">{content}</div>;
// // }

// // components/blogs/Mdx.jsx
// import BrComps from "@/components/br-comps";
// import CodeCopierComps from "@/components/code-copier-comps";
// import { compileMDX } from "next-mdx-remote/rsc";
// import Image from "next/image";
// import rehypeAutolinkHeadings from "rehype-autolink-headings";
// import rehypePrettyCode from "rehype-pretty-code";
// import rehypeSlug from "rehype-slug";
// import remarkBreaks from "remark-breaks";
// import remarkGfm from "remark-gfm";

// const mdxOptions = {
//    parseFrontmatter: false,
//    mdxOptions: {
//       remarkPlugins: [remarkGfm, remarkBreaks],
//       rehypePlugins: [
//          rehypeSlug,
//          [rehypeAutolinkHeadings, { behavior: "wrap" }],
//          [rehypePrettyCode, { theme: "github-dark" }]
//       ]
//    }
// };

// const components = {
//    h1: (props) => <h1 className="text-3xl font-bold my-4" {...props} />,
//    h2: (props) => <h2 className="text-2xl font-semibold my-3" {...props} />,
//    img: (props) => (
//       <Image
//          width={384}
//          height={384}
//          alt={props.alt || ""}
//          className="rounded-lg my-4"
//          {...props}
//       />
//    ),
//    pre: (props) => <pre className="my-4 overflow-auto rounded-lg" {...props} />,
//    CodeCopierComps, // Use CodeCopierComps for code blocks
//    BrComps
// };

// export default async function Markdown_eXtended_Comps({ source }) {
//    const { content } = await compileMDX({
//       source,
//       options: mdxOptions,
//       components
//    });

//    return <div className="prose dark:prose-invert max-w-none">{content}</div>;
// }

import BrComps from "@/components/br-comps";
import CodeCopierComps from "@/components/code-copier-comps";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";

const mdxOptions = {
   parseFrontmatter: false,
   mdxOptions: {
      remarkPlugins: [remarkGfm, remarkBreaks],
      rehypePlugins: [
         rehypeSlug,
         [rehypeAutolinkHeadings, { behavior: "wrap" }],
         [rehypePrettyCode, { theme: "github-dark" }]
      ]
   }
};

// const components = {
//    h1: (props) => <h1 className="text-3xl font-bold my-4" {...props} />,
//    h2: (props) => <h2 className="text-2xl font-semibold my-3" {...props} />,
//    img: (props) => (
//       <Image
//          width={384}
//          height={384}
//          alt={props.alt || ""}
//          className="rounded-lg my-4"
//          {...props}
//       />
//    ),
//    pre: (props) => <CodeCopierComps {...props} />,
//    BrComps
// };

const components = {
   h1: (props) => <h1 className="text-3xl font-bold my-4" {...props} />,
   h2: (props) => <h2 className="text-2xl font-semibold my-3" {...props} />,
   img: (props) => (
      <Image
         width={384}
         height={384}
         alt={props.alt || ""}
         className="rounded-lg my-4"
         {...props}
      />
   ),

   // বুলেট পয়েন্টের জন্য কাস্টম স্টাইল
   ul: (props) => (
      <ul className="list-disc list-inside my-4 ml-4 space-y-1" {...props} />
   ),
   li: (props) => <li className="text-gray-300" {...props} />,

   pre: (props) => <CodeCopierComps {...props} />,
   BrComps
};

export default async function Markdown_eXtended_Comps({ source }) {
   const { content } = await compileMDX({
      source,
      options: mdxOptions,
      components
   });

   return <div className="prose dark:prose-invert max-w-none">{content}</div>;
}
