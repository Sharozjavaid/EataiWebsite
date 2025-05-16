import sgMail from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable is not set. Email functionality will be disabled.");
}

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn("Cannot send email: SENDGRID_API_KEY is not set");
    return false;
  }

  try {
    const msg = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    };
    await sgMail.send(msg);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function sendWaitlistConfirmation(name: string, email: string): Promise<boolean> {
  // NOTE: The 'from' email must be a verified sender in your SendGrid account
  // For testing purposes, we're using the same email as the recipient
  // In production, you should update this to a verified email address
  return sendEmail({
    to: email,
    from: 'noreply@replit.com', // This should be a verified sender in your SendGrid account
    subject: 'Welcome to the EatAI Waitlist!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <img src="https://eatai.app/eatailogopr.svg" alt="Eat AI Logo" style="max-width: 150px; margin: 20px 0;">
        <h1 style="color: #FF6B6B;">Welcome to the EatAI Waitlist!</h1>
        <p>Hi ${name},</p>
        <p>Thank you for joining the EatAI waitlist! We're excited to have you on board.</p>
        <p>EatAI is your personal AI nutritionist that makes healthy eating simple. Log your calories by simply texting, talking, or taking a picture.</p>
        <p>We'll keep you updated on our progress and let you know when you can access the app.</p>
        <p>In the meantime, follow us on social media for the latest updates:</p>
        <div style="margin: 20px 0;">
          <a href="https://twitter.com/eataiapp" style="text-decoration: none; margin-right: 15px;">Twitter</a>
          <a href="https://instagram.com/eataiapp" style="text-decoration: none;">Instagram</a>
        </div>
        <p>If you have any questions, just reply to this email.</p>
        <p>Best regards,<br>The EatAI Team</p>
        <hr style="border: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #666;">
          &copy; 2025 Viral Development LLC. All rights reserved.<br>
          Made with love ❤️
        </p>
      </div>
    `,
  });
}