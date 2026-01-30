import { CallbacksOptions } from "next-auth";

export const sessionCallback: CallbacksOptions["session"] = async ({
  session,
  token,
}) => {
  if (token.user) {
    const user = token.user as any;
    session.user.id = user.id;
    session.user.name = user.name;
    session.user.email = user.email;
    
    (session.user as any).credits = user.credits;
    (session.user as any).role = user.role;
  }
  if (token.accessToken) {
    (session as any).accessToken = token.accessToken;
  }
  
  if (token.exp) {
      (session as any).exp = token.exp;
  }

  return session;
};
