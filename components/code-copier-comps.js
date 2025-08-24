"use client";

import { Highlight, themes } from "prism-react-renderer";
import { useState } from "react";
import { BsCopy } from "react-icons/bs";

export default function CodeCopierComps({ code, language = "js", heading }) {
   const [copied, setCopied] = useState(false);

   const handleCopy = async () => {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
   };

   return (
      <div className="relative my-6 border border-blue-500 rounded-md overflow-hidden shadow-sm">
         {/* Code Header */}
         {heading && (
            <div className="bg-blue-500 text-white px-4 py-1 font-mono text-sm border-b border-blue-500 font-extrabold tracking-wide">
               {heading.toUpperCase()} {/* e.g. "JSX", "HTML" */}
            </div>
         )}

         {/* Copy Button */}
         <button
            onClick={handleCopy}
            className="absolute top-8 right-1 z-10 text-blue-500 p-2 rounded-md text-lg 
                   hover:text-blue-600 transition flex items-center gap-1 cursor-pointer"
         >
            <BsCopy size={20} />
            {copied ? "COPIED!" : ""}
         </button>

         {/* Syntax Highlight */}
         <Highlight code={code} language={language} theme={themes.github}>
            {({ style, tokens, getLineProps, getTokenProps }) => (
               <pre
                  style={{
                     ...style,
                     background: "#fff",
                     color: "#1a1a1a"
                  }}
                  className="overflow-auto p-4 text-sm font-mono
             dark:bg-gray-900 dark:text-gray-100"
               >
                  {tokens.map((line, i) => (
                     <div key={i} {...getLineProps({ line })}>
                        {line.map((token, key) => (
                           <span key={key} {...getTokenProps({ token })} />
                        ))}
                     </div>
                  ))}
               </pre>
            )}
         </Highlight>
      </div>
   );
}

/**
 <CodeCopierComps
  heading="JSX"
  language="jsx"
  code={`function Car(props) {
  return <h2>I am a {props.color} Car!</h2>;
}

createRoot(document.getElementById('root')).render(
  <Car color="red" />
);`}
/>
 */

// "use client";
// import { useState } from "react";
// import { BsCopy } from "react-icons/bs";
// import { Highlight, themes } from "prism-react-renderer";

// export default function CodeCopierComps({ children, code }) {
//    const [copied, setCopied] = useState(false);

//    const handleCopier = async () => {
//       try {
//          await navigator.clipboard.writeText(code);
//          setCopied(true);
//          setTimeout(() => setCopied(false), 2000);
//       } catch (err) {
//          console.error("Copy failed:", err);
//       }
//    };

//    return (
//       <div className="my-6 border rounded-lg overflow-hidden">
//          {/* Live rendered component */}
//          <div className="p-4 bg-gray-50 dark:bg-gray-800">{children}</div>

//          {/* Code block with copy button */}
//          <div className="relative">
//             <pre className="overflow-auto dark:bg-gray-900 text-sm p-4">
//                <code>{code}</code>
//             </pre>
//             <button
//                onClick={handleCopier}
//                className="absolute top-2 right-2 px-2 py-1 rounded text-lg hover:text-blue-500 cursor-pointer"
//             >
//                {copied ? "Copied!" : <BsCopy />}
//             </button>
//          </div>
//       </div>
//    );
// }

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
