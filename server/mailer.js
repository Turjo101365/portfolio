// Sends the "new message" notification over SMTP (for example Gmail with an app password).
import nodemailer from 'nodemailer';

export function createMailer(env = process.env) {
  const configured = Boolean(env.SMTP_USER && env.SMTP_PASS);
  const to = env.CONTACT_TO || env.SMTP_USER;
  const transport = configured
    ? nodemailer.createTransport({
        host: env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(env.SMTP_PORT || 465),
        secure: String(env.SMTP_SECURE ?? (Number(env.SMTP_PORT || 465) === 465)) === 'true',
        auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      })
    : null;

  return {
    configured,
    async notify(m) {
      if (!transport) return false;
      const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const text = [
        `New message from your portfolio contact form`,
        ``,
        `Name:    ${m.name}`,
        `Email:   ${m.email}`,
        `Topic:   ${m.topic}`,
        `Subject: ${m.subject}`,
        `Saved:   #${m.id} at ${m.createdAt}`,
        ``,
        m.message,
        ``,
        `Reply to this email to answer ${m.name} directly.`,
      ].join('\n');
      const html = `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:620px;margin:auto;border:1px solid #eee">
<div style="background:#b91c1c;color:#fff;padding:16px 20px;font-size:16px"><b>New portfolio message</b> · ${esc(m.topic)}</div>
<div style="padding:18px 20px;color:#18181b;font-size:14px;line-height:1.55">
<p style="margin:0 0 4px"><b>${esc(m.name)}</b> &lt;<a href="mailto:${esc(m.email)}">${esc(m.email)}</a>&gt;</p>
<p style="margin:0 0 14px;color:#71717a">${esc(m.subject)}</p>
<div style="white-space:pre-wrap;border-left:3px solid #ef4444;padding:4px 0 4px 12px">${esc(m.message)}</div>
<p style="margin:16px 0 0;color:#71717a;font-size:12px">Saved as #${esc(m.id)} · ${esc(m.createdAt)} · reply to this email to answer directly.</p>
</div></div>`;
      await transport.sendMail({
        from: env.MAIL_FROM || `Portfolio contact <${env.SMTP_USER}>`,
        to,
        replyTo: `${m.name.replace(/[<>"]/g, '')} <${m.email}>`,
        subject: `[Portfolio] ${m.topic}: ${m.subject}`.slice(0, 180),
        text,
        html,
      });
      return true;
    },
  };
}
