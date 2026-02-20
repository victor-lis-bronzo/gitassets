import CredentialsProvider from "next-auth/providers/credentials";
import { AuthService } from "@gitassets/core";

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
      }).catch(async (signInError) => {
        try {
          return await AuthService.signInWithCode({
            email: credentials?.email || "",
            code: credentials?.password || "",
          });
        } catch {
          throw signInError;
        }
      });

      if (!response) {
        throw new Error("Invalid credentials");
      }

      const token = AuthService.generateToken(response);

      return {
        ...response,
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
