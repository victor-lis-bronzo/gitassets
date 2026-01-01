import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";
import { NotAuthorizedError } from "@/errors/not-authorized";
import { ResendService } from "./resend";
import {
  AuthCodeSchema,
  AuthCodeType,
} from "@schemas/auth-code/base";
import { AuthCodeTypeType } from "@schemas/auth-code/auth-code-type";
import { VerifyAuthCodeType } from "@schemas/auth-code/verify";

export class AuthCodeService {
  static async create(
    userId: string,
    type: AuthCodeTypeType
  ): Promise<AuthCodeType> {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Invalidate previous codes of the same type for this user
    // await prisma.authCode.deleteMany({
    //   where: { userId, type },
    // });

    const authCode = await prisma.authCode.create({
      data: {
        code,
        userId,
        type,
        expiresAt,
      },
    });

    return AuthCodeSchema.parse(authCode);
  }

  static async sendAuthCode(
    email: string,
    type: AuthCodeTypeType
  ): Promise<void> {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new NotFoundError("User not found");
    }

    const authCode = await this.create(user.id, type);

    let subject = "Your Authentication Code";
    let body = `<p>Your code is: <strong>${authCode.code}</strong></p>`;

    switch (type) {
      case "PASSWORD_RECOVERY":
        subject = "Password Recovery";
        body = `<div style="font-family: sans-serif;">
          <h2>Password Recovery</h2>
          <p>You requested to recover your password. Use the code below to proceed:</p>
          <h1 style="background: #eee; padding: 10px; display: inline-block; letter-spacing: 5px;">${authCode.code}</h1>
          <p>This code expires in 15 minutes.</p>
        </div>`;
        break;
      case "ACCOUNT_VALIDATION":
        subject = "Account Validation";
        body = `<div style="font-family: sans-serif;">
          <h2>Validate your Account</h2>
          <p>Welcome! Use the code below to validate your account:</p>
          <h1 style="background: #eee; padding: 10px; display: inline-block; letter-spacing: 5px;">${authCode.code}</h1>
          <p>This code expires in 15 minutes.</p>
        </div>`;
        break;
      case "LOGIN":
        subject = "Login Code";
        body = `<div style="font-family: sans-serif;">
          <h2>Login Code</h2>
          <p>Use the code below to login to your account:</p>
          <h1 style="background: #eee; padding: 10px; display: inline-block; letter-spacing: 5px;">${authCode.code}</h1>
          <p>This code expires in 15 minutes.</p>
        </div>`;
        break;
    }

    await ResendService.sendEmail({
      to: email,
      subject,
      body,
    });
  }

  static async validate({ code, email, type }: VerifyAuthCodeType): Promise<string> {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundError("User not found");

    const authCode = await prisma.authCode.findFirst({
      where: {
        userId: user.id,
        type,
        code,
        expiresAt: {
          gt: new Date(),
        },
      },
    });

    if (!authCode) {
      throw new NotAuthorizedError("Invalid or expired code");
    }

    // await prisma.authCode.delete({ where: { id: authCode.id } });

    return user.id;
  }
}
