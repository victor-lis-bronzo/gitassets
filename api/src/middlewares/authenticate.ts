import { env } from "@/config/env";
import { UserService } from "@gitassets/core";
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

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return reply
        .status(401)
        .send({ error: "Token de autorização ausente ou mal formatado" });
    }

    const token = authHeader.substring(7);

    const payload = jwt.verify(
      token,
      env.JWT_SECRET
    ) as PayloadResponse;

    // console.log("✅ Token da API validado com sucesso:", payload);

    const user = await UserService.findById(payload.user.id);

    if (!user || !user.id) {
      return reply.status(401).send({ error: "Usuário não encontrado" });
    }

    request.user = user;
  } catch (error) {
    console.error("❌ Erro na validação do token da API:", error);
    return reply.status(401).send({ error: "Token inválido ou expirado" });
  }
}
