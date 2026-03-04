// components/html-templates/review-reminder-mail-template.js

export function htmlTemplatesWithReviewReminder({
   name,
   orderId,
   serviceName,
   reviewLink
}) {
   return `
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <title>We'd love your feedback!</title>
     </head>
     <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
       <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.05); border-top: 4px solid #8b5cf6;">
         
         <main>
           <h2 style="color: #111;">Hi ${name},</h2>
           <p style="margin-top: 12px; line-height: 1.6;">
             Your project <strong>${serviceName}</strong> (ID: ${orderId}) has been marked as completed! 🎉 
           </p>
           
           <p style="margin-top: 12px; line-height: 1.6;">
             It was an absolute pleasure working with you. To help us improve and let others know about your experience, we would be incredibly grateful if you could take a quick minute to leave a review.
           </p>

           <div style="text-align: center; margin-top: 35px; margin-bottom: 35px;">
             <a href="${reviewLink}" style="background-color: #8b5cf6; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 4px 6px rgba(139, 92, 246, 0.25);">
               ⭐ Leave a Quick Review
             </a>
           </div>

           <p style="margin-top: 24px; font-size: 15px; color: #555;">
             Your feedback means the world to us and helps us serve you better in the future.
           </p>

           <p style="margin-top: 40px;">
             Warm regards, <br />
             <strong>Minhaz E Siraz</strong>
           </p>
         </main>

         <footer style="margin-top: 40px; font-size: 12px; color: #777; border-top: 1px solid #eee; padding-top: 16px;">
           <p style="margin-top: 10px;">
             Created by 
             <a href="https://www.minhazesiraz.com" style="color: #2563eb; text-decoration: none;">
               Minhaz E Siraz
             </a>
           </p>
         </footer>
       </div>
     </body>
   </html>
   `;
}
