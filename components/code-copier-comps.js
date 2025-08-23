"use client";
import { useState } from "react";
import { BsCopy } from "react-icons/bs";

export default function CodeCopierComps({ children, code }) {
   const [copied, setCopied] = useState(false);

   const handleCopy = async () => {
      try {
         await navigator.clipboard.writeText(code);
         setCopied(true);
         setTimeout(() => setCopied(false), 2000);
      } catch (err) {
         console.error("Copy failed:", err);
      }
   };

   return (
      <div className="my-6 border rounded-lg overflow-hidden">
         {/* Live rendered component */}
         <div className="p-4 bg-gray-50 dark:bg-gray-800">{children}</div>

         {/* Code block with copy button */}
         <div className="relative">
            <pre className="overflow-auto dark:bg-gray-900 text-sm p-4">
               <code>{code}</code>
            </pre>
            <button
               onClick={handleCopy}
               className="absolute top-2 right-2 px-2 py-1 rounded text-lg hover:text-blue-500 cursor-pointer"
            >
               {copied ? "Copied!" : <BsCopy />}
            </button>
         </div>
      </div>
   );
}

/**
import CodeCopierComps from "@/components/code-copier-comps";
<pre className="relative bg-gray-100 p-4 rounded">
  <code>
    plugins: [ 'gatsby-plugin-mdx', ]
  </code>
  <CodeCopierComps code={`plugins: [ 'gatsby-plugin-mdx', ]`} />
</pre>
*/

/**
 <CodeCopierComps code={`function Car(props) {
  return (
    <h2>I am a {props.color} Car!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car color="red"/>
);`}>
  <pre>
    <code>
      {`function Car(props) {
  return (
    <h2>I am a {props.color} Car!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car color="red"/>
);`}
    </code>
  </pre>
</CodeCopierComps>
 */
