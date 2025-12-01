import { OperatorType } from "@packages/schemas/auth/operator";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: OperatorType & DefaultSession["user"];
    accessToken?: string;
  }
}
