import { CallbacksOptions } from "next-auth";

export const jwtCallback: CallbacksOptions["jwt"] = async ({
  token,
  user,
  trigger,
  session,
}) => {
  if (user) {
    token.accessToken = (user as any).token;
    token.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      credits: (user as any).credits,
      role: (user as any).role,
    };
  }

  if (trigger === "update") {
    try {
      const response = await fetch(`${process.env.API_URL}/users/profile`, {
        headers: {
          Authorization: `Bearer ${token.accessToken}`,
        },
        cache: "no-store",
      });

      if (response.ok) {
        const data = await response.json();
        if (data?.user) {
          token.user = {
            ...(token.user as any),
            credits: data.user.credits,
            role: data.user.role,
            name: data.user.name,
            email: data.user.email,
          };
        }
      }
    } catch (error) {
      console.error("[NextAuth] Error refreshing user data:", error);
    }
  }

  return token;
};
