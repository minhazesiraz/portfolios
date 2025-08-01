export function htmlTemplatesWithForgotPassword({ name, token }) {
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
                  ? `<td style="width: 8px;"></td>` // ← this creates the gap between boxes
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
      <title>Password Reset</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; color: #333;">
      <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 24px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.05);">
        
        <main>
          <h2 style="color: #111;">Hi ${name},</h2>
          <p style="margin-top: 12px;">This is your password reset code:</p>

          ${tokenDigits}

          <p style="margin-top: 20px;">
            This code will only be valid for the next <strong>15 minutes</strong>.
          </p>

          <p style="margin-top: 40px;">
            Thanks, <br />
            <strong>Minhaz E Siraz</strong>
          </p>
        </main>

        <footer style="margin-top: 40px; font-size: 12px; color: #777; border-top: 1px solid #eee; padding-top: 16px;">
          <p>
            This email was sent to 
            <a href="mailto:minhazesiraz@gmail.com" style="color: #2563eb; text-decoration: none;">minhazesiraz@gmail.com</a>.
            If you’d rather not receive these emails, you can 
            <a href="#" style="color: #2563eb; text-decoration: none;">unsubscribe</a> or 
            <a href="#" style="color: #2563eb; text-decoration: none;">manage your preferences</a>.
          </p>
          <p style="margin-top: 10px;">
              Created by 
              <a href="https://www.minhazesiraz.com" style="color: #2563eb; text-decoration: none;">
                Minhaz E Siraz
              </a>. Ask before using.
            </p>
        </footer>
      </div>
    </body>
  </html>
  `;
}
