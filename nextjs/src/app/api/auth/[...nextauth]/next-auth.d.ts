import { UserWithoutPasswordType } from "@schemas/user";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: UserWithoutPasswordType & DefaultSession["user"];
    accessToken?: string;
  }
}