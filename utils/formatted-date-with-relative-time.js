// Helper function to format date and calculate relative time
export function formattedDateWithRelativeTime(dateString) {
   const date = new Date(dateString);
   const now = new Date();

   const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric"
   });

   const differenceTime = Math.abs(now.getTime() - date.getTime());
   const differenceDays = Math.ceil(differenceTime / (1000 * 60 * 60 * 24));

   let relativeTime = "";
   if (differenceDays === 0) {
      relativeTime = "today";
   } else if (differenceDays === 1) {
      relativeTime = "1 day ago";
   } else {
      relativeTime = `${differenceDays} days ago`;
   }

   return { formattedDate, relativeTime };
}
