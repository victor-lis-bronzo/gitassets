import { CallbacksOptions } from "next-auth";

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

  if (trigger === "update" && session) {
    token = { ...token, ...session.user };
  }

  return token;
};
