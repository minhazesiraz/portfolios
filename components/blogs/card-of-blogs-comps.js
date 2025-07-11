// components/card-of-blogs.tsx
export default function CardOfBlogs({ blog }) {
   return (
      <div className="border rounded p-4 shadow">
         <h2 className="text-lg font-bold">{blog.titles}</h2>
         <p className="text-sm text-gray-600">{blog.descriptions}</p>
      </div>
   );
}
