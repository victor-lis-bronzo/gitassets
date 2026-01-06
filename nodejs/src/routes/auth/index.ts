import { FastifyTypedInstance } from "@/@types/fastify";
import { signIn } from "./sign-in";
import { signUp } from "./sign-up";
import { verifyAccount } from "./verify-account";

export async function AuthRoutes(app: FastifyTypedInstance) {
  app.register(signIn);
  app.register(signUp);
  app.register(verifyAccount);
}
