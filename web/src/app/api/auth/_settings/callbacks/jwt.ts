import { CallbacksOptions } from "next-auth";
import { UserService } from "@gitcards/core";

export const jwtCallback: CallbacksOptions["jwt"] = async ({
  token,
  user,
  trigger,
}) => {
  console.log("[NextAuth] JWT callback triggered with trigger:", trigger);

  if (user) {
    const { password: _, ...userWithoutPassword } = user as any;

    token.accessToken = userWithoutPassword.token;
    token.user = {
      id: userWithoutPassword.id,
      name: userWithoutPassword.name,
      email: userWithoutPassword.email,
      credits: userWithoutPassword.credits,
      role: userWithoutPassword.role,
    };
  }

  if (trigger === "update") {
    try {
      const userData = await UserService.findById((token.user as any).id);

      if (userData) {
        console.log("[NextAuth] Token before update:", token.user);
        token.user = {
          ...(token.user as any),
          credits: userData.credits,
          role: userData.role,
          name: userData.name,
          email: userData.email,
        };
        console.log("[NextAuth] Token updated with latest user data:", token.user);
      }
    } catch (error) {
      console.error("[NextAuth] Error refreshing user data:", error);
    }
  }

  return token;
};