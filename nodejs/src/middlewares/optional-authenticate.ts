import { env } from "@/config/env";
import { UserService } from "@/services/user";
import { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";

type PayloadResponse = {
  sub: string;
  iat: number;
  exp: number;
  user: {
    id: string;
    name: string;
    email: string;
  };
};

export async function optionalAuthenticate(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return;
    }

    const token = authHeader.substring(7);

    const payload = jwt.verify(token, env.JWT_SECRET) as PayloadResponse;

    const user = await UserService.findById(payload.user.id);

    if (user && user.id) {
      request.user = user;
    }
  } catch (error) {
    // console.error("Optional auth failed:", error);
    // Ignore error and proceed as guest
  }
}
