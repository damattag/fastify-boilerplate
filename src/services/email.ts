import { createTransport, type Transporter } from 'nodemailer';
import { env } from '@/lib/env';

interface Attachment {
  filename: string;
  content: string;
}

interface EmailServiceProps {
  to: string;
  subject: string;
  html: string;
  attachments?: Attachment[];
}

export class EmailService {
  private mailer: Transporter;

  constructor() {
    this.mailer = createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT),
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASSWORD,
      },
    });
  }

  async sendMail({ to, subject, html, attachments }: EmailServiceProps) {
    try {
      this.mailer.sendMail({
        from: env.SMTP_USER,
        to,
        subject,
        html,
        attachments,
      });
    } catch (error) {
      console.log(error);
    }
  }
}
