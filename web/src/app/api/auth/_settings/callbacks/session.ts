import { CallbacksOptions } from "next-auth";
import { UserWithoutPasswordType } from "@gitassets/packages";

export const sessionCallback: CallbacksOptions["session"] = async ({
  session,
  token,
}) => {
  if (session.user) {
    session.user.id = token.id as UserWithoutPasswordType["id"];
    session.user.role = token.role as UserWithoutPasswordType["role"];
    session.user.credits = token.credits as UserWithoutPasswordType["credits"];
    session.user.isVerified = token.isVerified as UserWithoutPasswordType["isVerified"];
    session.user.createdAt = token.createdAt as UserWithoutPasswordType["createdAt"];
    session.user.updatedAt = token.updatedAt as UserWithoutPasswordType["updatedAt"];
    session.user.name = token.name as UserWithoutPasswordType["name"];
    session.user.email = token.email as UserWithoutPasswordType["email"];
  }

  return session;
};
