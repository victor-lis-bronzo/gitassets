import CredentialsProvider from "next-auth/providers/credentials";
import { AuthService } from "@gitcards/nodejs/services";

export const credentialsProvider = CredentialsProvider({
  name: "credentials",
  credentials: {
    email: { label: "email", type: "text" },
    password: { label: "password", type: "password" },
  },
  async authorize(credentials) {
    try {
      const response = await AuthService.signIn({
        email: credentials?.email || "",
        password: credentials?.password || "",
      });
      console.log("Authorize response:", response);

      const token = AuthService.generateToken(response);
      console.log("Generated token:", token);

      return {
        id: response.id,
        name: response.name,
        email: response.email,
        credits: response.credits,
        role: response.role,
        token: token,
      };
    } catch (error: any) {
      console.error("[NextAuth] authorize error", error);
      if (error.message === "requiresVerification") {
        throw error;
      }
      return null;
    }
  },
});
