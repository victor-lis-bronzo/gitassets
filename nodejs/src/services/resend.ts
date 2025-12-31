import { env } from "@/config/env";
import { Resend } from "resend";

const resend = new Resend(env.RESEND_API_KEY);

type ResendEmailParams = {
  to: string;
  subject: string;
  body: string;
};

export class ResendService {
  static async sendEmail({
    to,
    subject,
    body,
  }: {
    to: string;
    subject: string;
    body: string;
  }): Promise<void> {
    try {
      const data = await resend.emails.send({
        from: env.RESEND_EMAIL_FROM,
        to: [to],
        subject: subject,
        html: body,
      });

      if (data.error) {
        console.error("Erro ao enviar email pelo Resend:", data.error);
        throw new Error("Falha no envio de email");
      }

      console.log("Email enviado com sucesso! ID:", data.data?.id);
    } catch (error) {
      console.error("Erro interno no ResendService:", error);
      throw error;
    }
  }

  static async sendWelcomeEmail({
    to,
    name,
  }: Pick<ResendEmailParams, "to"> & { name: string }): Promise<void> {
    const colors = {
      background: "#f4f4f5", // zinc-100
      container: "#ffffff",
      textPrimary: "#09090b", // zinc-950
      textSecondary: "#71717a", // zinc-500
      buttonBg: "#e4e4e7", // zinc-950
      buttonText: "#18181b",
      border: "#e4e4e7", // zinc-200
    };

    const actionUrl =
      env.NODE_ENV === "production"
        ? "https://gitcards.victorlisbronzo.me"
        : "http://localhost:3000";

    const data = await resend.emails.send({
      from: env.RESEND_EMAIL_FROM,
      to: [to],
      subject: "Welcome to GitCards! 🎉",
      html: `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Bem-vindo ao Universo GitCards! 🚀</title>
          <style>
            body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: ${
              colors.background
            }; }
            .container { max-width: 600px; margin: 0 auto; background-color: ${
              colors.container
            }; border-radius: 8px; overflow: hidden; border: 1px solid ${
        colors.border
      }; margin-top: 40px; margin-bottom: 40px; }
            .header { padding: 32px; text-align: center; border-bottom: 1px solid ${
              colors.border
            }; }
            .content { padding: 40px 32px; color: ${
              colors.textPrimary
            }; line-height: 1.6; }
            .button-container { text-align: center; margin-top: 32px; margin-bottom: 16px; }
            .button { display: inline-block; padding: 12px 24px; background-color: ${
              colors.buttonBg
            }; color: ${
        colors.buttonText
      }; text-decoration: none; border-radius: 6px; font-weight: 500; font-size: 16px; transition: opacity 0.2s; }
            .footer { padding: 24px; background-color: #fafafa; text-align: center; color: ${
              colors.textSecondary
            }; font-size: 12px; border-top: 1px solid ${colors.border}; }
            h1 { margin: 0 0 16px; font-size: 24px; font-weight: 700; color: ${
              colors.textPrimary
            }; }
            p { margin: 0 0 16px; font-size: 16px; color: ${
              colors.textSecondary
            }; }
            .logo-text { font-size: 20px; font-weight: 800; color: ${
              colors.textPrimary
            }; letter-spacing: -0.5px; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <a href="${actionUrl}" class="logo-text">GitCards</a>
            </div>

            <div class="content">
              <h1>Bem-vindo a bordo, ${name}! 🚀</h1>
              <p>Estamos muito felizes em ter você conosco.</p>
              <p>O <strong>GitCards</strong> é a plataforma ideal para você transformar seu perfil de desenvolvedor em cartões visuais incríveis. Tudo está pronto para você começar a criar e compartilhar.</p>
              
              <div class="button-container">
                <a href="${actionUrl}/dashboard" class="button">Adquirir meu Primeiro Card</a>
              </div>
              
              <p style="margin-top: 32px; font-size: 14px;">Se o botão acima não funcionar, copie e cole este link no seu navegador:</p>
              <p style="font-size: 14px; word-break: break-all;"><a href="${actionUrl}/dashboard" style="color: ${
        colors.textSecondary
      };">${actionUrl}/dashboard</a></p>
            </div>

            <div class="footer">
              <p>Enviado com 💙 pela equipe GitCards.</p>
              <p>© ${new Date().getFullYear()} GitCards. Todos os direitos reservados.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (data.error) {
      console.error(
        "Erro ao enviar email de boas-vindas pelo Resend:",
        data.error
      );
      throw new Error("Falha no envio de email de boas-vindas");
    }

    console.log("Email de boas-vindas enviado com sucesso! ID:", data.data?.id);
  }
}
