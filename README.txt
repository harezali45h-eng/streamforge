
StreamForge Digital — Final Ready Package
-----------------------------------------
Files included:
- index.html, services.html, privacy.html
- assets/css/style.css
- assets/js/site.js
- assets/img/*.webp (optimized placeholders — replace with your photos if you have them)
- assets/img/logo.svg
- assets/logos/logo.png
- netlify/functions/sendAutoReply.js (skeleton function to send autoresponder via SendGrid)

Netlify Forms & Autoresponder Setup (how to capture and auto-reply):
1. Deploy this folder to Netlify (Drag & Drop or connect repository).
2. Netlify will automatically capture form submissions for forms with data-netlify="true".
3. To receive email notifications of submissions, go to Netlify Admin → Forms → select your form → Add notification → Email.
4. To send an autoresponder email automatically, use Netlify's Form Notifications Webhook to POST the form payload to the Netlify Function 'sendAutoReply' OR set up a server that calls this function. The function is a skeleton that uses SendGrid. 
   - Set Netlify environment variables: SENDGRID_API_KEY, SENDER_EMAIL (e.g. no-reply@yourdomain.com).
   - Configure a Form Notification (Webhook) to call the function endpoint: /.netlify/functions/sendAutoReply
5. Form submissions are saved in Netlify Forms dashboard automatically (this acts as the 'hidden Netlify dashboard table' you asked for).

M-Pesa display & copy button:
- The contact section shows your number: 0724460933 — Wesley Jalango.
- Visitors can copy this number with the 'Copy Number' button and follow instructions to pay via their M-Pesa app.
- Remember to confirm receipts manually or via WhatsApp.

Replace images:
- Replace files in assets/img with your real photos (use same filenames) and redeploy.

Notes:
- The SendGrid function requires SendGrid account & API key. If you prefer SMTP, you can adapt the function.
- Test forms after deployment and check Netlify Forms dashboard.

