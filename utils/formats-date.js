// ডেট ফরম্যাট করার ফাংশন
const formatsDate = (dateString) => {
   if (!dateString) return "Not Set"; // যদি ডেট না থাকে

   const date = new Date(dateString);
   return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short", // "long" দিলে 'March' দেখাবে, "short" দিলে 'Mar'
      day: "numeric"
   });
};

export default formatsDate;

// কীভাবে এটি আপনার কোডে ব্যবহার করবেন?
// আপনার বর্তমান কোডের জায়গায় ফাংশনটি দিয়ে ঠিক এভাবে র‍্যাপ (wrap) করে দিন:
// <span>
//    {formatDate(activeProject.estimatedDelivery || activeProject.dueDate)}
// </span>
