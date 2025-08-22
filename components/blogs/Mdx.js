// components/blogs/Mdx.tsx or .jsx (server component)
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

const mdxOptions = {
   parseFrontmatter: false,
   mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
         rehypeSlug,
         [rehypeAutolinkHeadings, { behavior: "wrap" }],
         [rehypePrettyCode, { theme: "github-dark" }]
      ]
   }
};

const components = {
   // Optional: style your MDX elements
   h1: (props) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
   img: (props) => (
      <Image
         height={384}
         width={384}
         className="rounded-lg my-4"
         loading="lazy"
         alt={props.alt || ""}
         {...props}
      />
   ),
   pre: (props) => <pre className="my-4 overflow-auto rounded-lg" {...props} />
};

export default async function Mdx({ source }) {
   const { content } = await compileMDX({
      source,
      options: mdxOptions,
      components
   });
   return <div className="prose dark:prose-invert max-w-none">{content}</div>;
}
