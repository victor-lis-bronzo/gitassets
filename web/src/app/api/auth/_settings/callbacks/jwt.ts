import { CallbacksOptions, getServerSession } from "next-auth";
import { UserService } from "@gitassets/core";
import { nextAuthOptions } from "../../[...nextauth]/auth";

export const jwtCallback: CallbacksOptions["jwt"] = async ({
  token,
  user,
  trigger,
  session,
}) => {
  if (user) {
    token.id = user.id;
    token.email = user.email;
    token.name = user.name;
    token.role = user.role;
    token.credits = user.credits;
    token.isVerified = user.isVerified;
    token.createdAt = user.createdAt.toISOString();
    token.updatedAt = user.updatedAt.toISOString();
  }

  if (trigger === "update") {
    const session = await getServerSession(nextAuthOptions);
    const user = await UserService.findById(session?.user?.id || "");

    if (!user.id) {
      return token;
    }

    token.id = user.id;
    token.email = user.email;
    token.name = user.name;
    token.role = user.role;
    token.credits = user.credits;
    token.isVerified = user.isVerified;
    token.createdAt = user.createdAt.toISOString();
    token.updatedAt = user.updatedAt.toISOString();
  }

  return token;
};
