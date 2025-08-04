export function htmlTemplatesWithAwaitingConfirmation({
   name,
   token,
   verificationUrl,
   email
}) {
   const tokenString = String(token);

   const tokenDigits = `
    <table cellpadding="0" cellspacing="0" border="0" style="margin-top: 16px;">
        <tr>
            ${tokenString
               .split("")
               .map(
                  (digit, index) => `
                    <td align="center" valign="middle" style="
                        width: 40px;
                        height: 40px;
                        font-size: 20px;
                        font-weight: 600;
                        font-family: monospace;
                        color: #2563eb;
                        border: 1px solid #2563eb;
                        border-radius: 6px;
                        text-align: center;
                    ">
                        ${digit}
                    </td>
                    ${
                       index !== tokenString.length - 1
                          ? `<td style="width: 8px;"></td>`
                          : ""
                    }
                `
               )
               .join("")}
        </tr>
    </table>
    `;

   return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Account Confirmation</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
        <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.05);">
            
            <main>
                <h2 style="color: #111;">Hi ${name},</h2>
                <p style="margin-top: 12px;">This is your verification code:</p>

                ${tokenDigits}
                
                <p style="margin-top: 20px;">
                    This code will only be valid for the next <strong>15 minutes</strong>. If the code does not work, you can use this verification link:
                </p>
                
                <a href="${verificationUrl}" style="
                    display: inline-block;
                    margin-top: 16px;
                    padding: 12px 24px;
                    background-color: #2563eb;
                    color: #ffffff;
                    text-decoration: none;
                    font-weight: bold;
                    border-radius: 6px;
                ">
                    Verify & Continue
                </a>

                <p style="margin-top: 40px;">
                    Thanks,<br />
                    <strong>Minhaz E Siraz</strong>
                </p>
            </main>

             <footer style="margin-top: 40px; font-size: 12px; color: #777; border-top: 1px solid #eee; padding-top: 16px;">
          <p>
            This email was sent to 
            <a href="mailto:${email} style="color: #2563eb; text-decoration: none;">${email}</a>.
            If you’d rather not receive this kind of email, you can 
            <a href="#" style="color: #2563eb; text-decoration: none;">unsubscribe</a> or 
            <a href="#" style="color: #2563eb; text-decoration: none;">manage your preferences</a>.
          </p>
          <p style="margin-top: 10px;">
              Crafted by 
              <a href="https://www.minhazesiraz.com" style="color: #2563eb; text-decoration: none;">
                Minhaz E Siraz
              </a>. Let's build something together!
            </p>
        </footer>
        </div>
    </body>
    </html>
    `;
}
