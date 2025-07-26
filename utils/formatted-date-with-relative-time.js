// Helper function to format date and calculate relative time
export function formattedDateWithRelativeTime(dateString) {
   const date = new Date(dateString);
   const now = new Date();

   const formattedDate = date.toLocaleDateString("en-GB", {
      // weekday: "short",
      year: "2-digit",
      month: "2-digit",
      day: "2-digit",
      hour: "numeric",
      minute: "numeric",
      // second: "numeric",
      hour12: false
   });

   const differenceTime = Math.abs(now.getTime() - date.getTime());
   const differenceDays = Math.ceil(differenceTime / (1000 * 60 * 60 * 24));

   let relativeTime = "";
   if (differenceDays === 0) {
      relativeTime = "Earlier today";
   } else if (differenceDays === 1) {
      relativeTime = "Yesterday";
   } else {
      relativeTime = `${differenceDays} days earlier`;
   }

   return { formattedDate, relativeTime };
}
