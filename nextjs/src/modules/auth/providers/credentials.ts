import CredentialsProvider from "next-auth/providers/credentials";
import {
  SignInRequiresVerificationResponseType,
  SignInResponseType,
} from "@schemas/auth/sign-in";

export const credentialsProvider = CredentialsProvider({
  name: "credentials",
  credentials: {
    email: { label: "email", type: "text" },
    password: { label: "password", type: "password" },
  },
  async authorize(credentials) {
    try {
      const signInUrl = `${process.env.API_URL}/auth/sign-in`;

      const response = await fetch(signInUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      const backendResponse:
        | SignInResponseType
        | SignInRequiresVerificationResponseType
        | null = await response.json();
      
      console.log("[NextAuth] authorize backendResponse", backendResponse);

      if (!backendResponse) {
        return null;
      }

      if ("requiresVerification" in backendResponse) {
        throw new Error("requiresVerification");
      }

      if (
        backendResponse &&
        "token" in backendResponse &&
        backendResponse.token &&
        backendResponse.user
      ) {
        return {
          id: backendResponse.user.id,
          name: backendResponse.user.name,
          email: backendResponse.user.email,
          credits: backendResponse.user.credits,
          role: backendResponse.user.role,
          token: backendResponse.token,
        };
      }

      return null;
    } catch (error: any) {
      console.error("[NextAuth] authorize error", error);
      if (error.message === "requiresVerification") {
        throw error;
      }
      return null;
    }
  },
});
