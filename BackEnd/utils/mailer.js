const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.ADMIN_EMAIL,
    pass: process.env.ADMIN_PASSWORD,
  },
});

async function sendContactEmail({ fullName, email, phone, company, services, budgetRange, message }) {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@neoteric.tech'; // We use the admin email from env

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto;">
      <h2 style="color: #333;">New Contact Form Submission</h2>
      <hr />
      <p><strong>Name:</strong> ${fullName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || '-'}</p>
      <p><strong>Company:</strong> ${company || '-'}</p>
      <p><strong>Services Required:</strong> ${services || '-'}</p>
      <p><strong>Budget Range:</strong> ${budgetRange || '-'}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #ccc;">${message}</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Neoteric Website" <${process.env.ADMIN_EMAIL}>`,
    to: adminEmail, // Admin email
    replyTo: email,
    subject: `New message from ${fullName} - Neoteric Contact Form`,
    html,
  });
}

async function sendReplyEmail({ toEmail, subject, replyText, originalMessage }) {
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto;">
      <h2 style="color: #333;">Response from Neoteric Technologies</h2>
      <p style="font-size: 16px; color: #444;">${replyText.replace(/\n/g, '<br/>')}</p>
      <br/>
      <hr style="border: 0; border-top: 1px solid #eee;" />
      <p style="color: #888; font-size: 12px;">On ${new Date(originalMessage.createdAt).toLocaleString()}, you wrote:</p>
      <blockquote style="margin: 0 0 0 10px; padding: 10px; border-left: 3px solid #ccc; color: #666; background: #f9f9f9;">
        ${originalMessage.message}
      </blockquote>
    </div>
  `;

  await transporter.sendMail({
    from: `"Neoteric Support" <${process.env.ADMIN_EMAIL}>`,
    to: toEmail,
    subject: `Re: ${subject || 'Your inquiry to Neoteric'}`,
    html,
  });
}

module.exports = {
  sendContactEmail,
  sendReplyEmail,
};
