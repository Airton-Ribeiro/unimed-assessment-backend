// src/infrastructure/services/EmailService.ts
import nodemailer from "nodemailer";

export class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  async sendVerificationCode(email: string, code: string): Promise<void> {
    process.stdout.write(
      `\n[EmailService] Iniciando envio de código de verificação para: ${email}\n`,
    );
    process.stdout.write(`[EmailService] Timestamp: ${new Date().toISOString()}\n`);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Seu código de verificação - Unimed",
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #00a859; color: white; padding: 20px; text-align: center; }
            .content { padding: 30px; background-color: #f9f9f9; }
            .code { font-size: 32px; font-weight: bold; color: #00a859; text-align: center; 
                    padding: 20px; background-color: white; border-radius: 8px; 
                    letter-spacing: 8px; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Código de Verificação</h1>
            </div>
            <div class="content">
              <p>Olá,</p>
              <p>Você solicitou acesso ao sistema. Use o código abaixo para fazer login:</p>
              <div class="code">${code}</div>
              <p><strong>Este código expira em 10 minutos.</strong></p>
              <p>Se você não solicitou este código, ignore este email.</p>
            </div>
            <div class="footer">
              <p>© 2026 Unimed - Sistema de Contatos</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      process.stdout.write(`[EmailService] ✅ Email enviado com sucesso para: ${email}\n`);
      process.stdout.write(`[EmailService] Message ID: ${info.messageId}\n`);
      process.stdout.write(`[EmailService] Response: ${info.response}\n\n`);
    } catch (error) {
      process.stderr.write(`[EmailService] ❌ Erro ao enviar email para: ${email}\n`);
      process.stderr.write(`[EmailService] Erro: ${error}\n\n`);
      throw error;
    }
  }
}
