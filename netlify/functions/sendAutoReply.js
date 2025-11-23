
/* Netlify Function: sendAutoReply
   - Expects form submission via Netlify forms. Netlify can call this function via form notifications webhook.
   - This is a skeleton. To enable autoresponder, configure a build hook or form notification to POST to this function.
   - Requires SENDGRID_API_KEY in Netlify env vars and SENDER_EMAIL configured.
*/
const fetch = require('node-fetch');
exports.handler = async function(event, context) {
  // event.body should contain the form payload as JSON when configured as webhook
  try {
    const payload = JSON.parse(event.body || '{}');
    const email = payload.email || payload.data && payload.data.email;
    const name = payload.name || (payload.data && payload.data.name);
    if(!email) return { statusCode: 400, body: 'No email provided' };
    // Build SendGrid mail
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const SENDER_EMAIL = process.env.SENDER_EMAIL; // e.g. no-reply@streamforge.digital
    if(!SENDGRID_API_KEY) return { statusCode: 500, body: 'SendGrid not configured' };
    const msg = {
      personalizations: [{ to: [{ email }], subject: 'Thanks for contacting StreamForge Digital' }],
      from: { email: SENDER_EMAIL },
      content: [{ type: 'text/plain', value: `Hi ${name || 'Friend'},\n\nThanks for contacting StreamForge Digital. We'll respond within 24 hours.\n\n- StreamForge Team` }]
    };
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST', headers: { 'Authorization': 'Bearer ' + SENDGRID_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(msg)
    });
    if(res.status >= 400) {
      const txt = await res.text();
      return { statusCode: 500, body: 'SendGrid error: ' + txt };
    }
    return { statusCode: 200, body: 'Autoresponder sent' };
  } catch(err) {
    return { statusCode: 500, body: 'Error: ' + String(err) };
  }
};
