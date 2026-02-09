import { UserWithoutPasswordType } from "@gitcards/packages";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: UserWithoutPasswordType;
    accessToken?: string;
  }
}