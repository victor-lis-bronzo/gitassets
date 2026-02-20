import { UserWithoutPasswordType } from "@gitassets/packages";
import { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: UserWithoutPasswordType & DefaultSession["user"];
    accessToken?: string;
  }

  interface User extends UserWithoutPasswordType {}
}

declare module "next-auth/jwt" {
  interface JWT {
    user: UserWithoutPasswordType;
  }
}