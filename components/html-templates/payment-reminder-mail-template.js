// components/html-templates/payment-reminder-mail-template.js

export function htmlTemplatesWithPaymentReminder({
   name,
   orderId,
   serviceName,
   dueAmount,
   paymentLink
}) {
   return `
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <title>Action Required: Payment Pending</title>
     </head>
     <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
       <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.05); border-top: 4px solid #f59e0b;">
         
         <main>
           <h2 style="color: #111;">Hi ${name},</h2>
           <p style="margin-top: 12px; line-height: 1.6;">
             I hope you are doing well! This is a quick reminder regarding your recent project with us.
           </p>

           <div style="background-color: #fffbeb; border: 1px solid #fde68a; padding: 16px; border-radius: 6px; margin-top: 20px;">
             <h3 style="margin: 0 0 10px 0; color: #d97706; font-size: 16px;">Invoice Details</h3>
             <table cellpadding="0" cellspacing="0" border="0" width="100%" style="font-size: 14px;">
               <tr>
                 <td style="padding: 4px 0; color: #555;">Project ID:</td>
                 <td align="right" style="font-weight: bold; color: #111;">${orderId}</td>
               </tr>
               <tr>
                 <td style="padding: 4px 0; color: #555;">Service:</td>
                 <td align="right" style="font-weight: bold; color: #111;">${serviceName}</td>
               </tr>
               <tr>
                 <td style="padding: 10px 0 4px 0; color: #555; border-top: 1px solid #fde68a; margin-top: 6px; display: block;">Amount Due:</td>
                 <td align="right" style="font-weight: bold; color: #b45309; font-size: 16px; border-top: 1px solid #fde68a; padding-top: 10px;">$${dueAmount.toFixed(2)}</td>
               </tr>
             </table>
           </div>

           <p style="margin-top: 24px;">
             To keep your project moving forward, please settle the pending invoice at your earliest convenience.
           </p>

           <div style="text-align: center; margin-top: 30px; margin-bottom: 30px;">
             <a href="${paymentLink}" style="background-color: #f59e0b; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px; display: inline-block;">
               Pay Now ($${dueAmount.toFixed(2)})
             </a>
           </div>

           <p style="margin-top: 30px; font-size: 14px;">
             If you have already made the payment, please ignore this email.
           </p>

           <p style="margin-top: 40px;">
             Thanks, <br />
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
