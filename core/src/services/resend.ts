import { env } from "@config/env";
import { getHtmlFile } from "@/utils/general/get-html";
import { Resend } from "resend";

const resend = new Resend(env.RESEND_API_KEY);
const siteUrl = env.NEXT_PUBLIC_BASE_URL.replace(/\/+$/, "");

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
    let html = await getHtmlFile({
      filename: "welcome.html",
    });
    html = html.replaceAll("{{name}}", name);
    html = html.replaceAll("{{siteUrl}}", siteUrl);
    html = html.replaceAll("{{year}}", new Date().getFullYear().toString());

    const data = await resend.emails.send({
      from: env.RESEND_EMAIL_FROM,
      to: [to],
      subject: "Welcome to Git Assets! 🎉",
      html,
    });

    if (data.error) {
      console.error(
        "Erro ao enviar email de boas-vindas pelo Resend:",
        data.error,
      );
      throw new Error("Falha no envio de email de boas-vindas");
    }

    console.log("Email de boas-vindas enviado com sucesso! ID:", data.data?.id);
  }

  static async sendVerificationEmail({
    to,
    name,
    code,
  }: Pick<ResendEmailParams, "to"> & {
    name: string;
    code: string;
  }): Promise<void> {
    let html = await getHtmlFile({
      filename: "verification-code.html",
    });
    html = html.replaceAll("{{name}}", name);
    html = html.replaceAll("{{code}}", code);
    html = html.replaceAll("{{siteUrl}}", siteUrl);
    html = html.replaceAll("{{year}}", new Date().getFullYear().toString());

    const data = await resend.emails.send({
      from: env.RESEND_EMAIL_FROM,
      to: [to],
      subject: "Verify your Git Assets account",
      html,
    });

    if (data.error) {
      console.error(
        "Erro ao enviar email de verificação pelo Resend:",
        data.error,
      );
      throw new Error("Falha no envio de email de verificação");
    }

    console.log("Email de verificação enviado com sucesso! ID:", data.data?.id);
  }

  static async sendProfileUpdateEmail({
    to,
    name,
    code,
  }: Pick<ResendEmailParams, "to"> & {
    name: string;
    code: string;
  }): Promise<void> {
    let html = await getHtmlFile({
      filename: "profile-update-code.html",
    });
    html = html.replaceAll("{{name}}", name);
    html = html.replaceAll("{{code}}", code);
    html = html.replaceAll("{{siteUrl}}", siteUrl);
    html = html.replaceAll("{{year}}", new Date().getFullYear().toString());

    console.log("Enviando email de atualização de perfil para:", {
      from: env.RESEND_EMAIL_FROM,
      to: [to],
      subject: "Update your Git Assets profile",
      html,
    });

    const data = await resend.emails.send({
      from: env.RESEND_EMAIL_FROM,
      to: [to],
      subject: "Update your Git Assets profile",
      html,
    });

    if (data.error) {
      console.error(
        "Erro ao enviar email de atualização de perfil pelo Resend:",
        data.error,
      );
      throw new Error("Falha no envio de email de atualização de perfil");
    }

    console.log(
      "Email de atualização de perfil enviado com sucesso! ID:",
      data.data?.id,
    );
  }

  static async sendLoginCode({
    to,
    name,
    code,
  }: Pick<ResendEmailParams, "to"> & {
    name: string;
    code: string;
  }): Promise<void> {
    let html = await getHtmlFile({
      filename: "sign-in-code.html",
    });
    html = html.replaceAll("{{name}}", name);
    html = html.replaceAll("{{code}}", code);
    html = html.replaceAll("{{siteUrl}}", siteUrl);
    html = html.replaceAll("{{year}}", new Date().getFullYear().toString());
    const data = await resend.emails.send({
      from: env.RESEND_EMAIL_FROM,
      to: [to],
      subject: "Your Git Assets login code",
      html,
    });
    if (data.error) {
      console.error(
        "Erro ao enviar email de código de login pelo Resend:",
        data.error,
      );
      throw new Error("Falha no envio de email de código de login");
    }
    console.log(
      "Email de código de login enviado com sucesso! ID:",
      data.data?.id,
    );
  }
}
