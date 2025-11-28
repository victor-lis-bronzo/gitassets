import { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { UserService } from "@/services/user";
import { UserIdType } from "@/schemas/user";

type PayloadResponse = {
  id: UserIdType;
  iat: number;
  exp: number;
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
      process.env.JWT_SECRET as string
    ) as PayloadResponse;

    const user = await UserService.findById(payload.id as UserIdType);

    if (!user || !user.id || user.name) {
      return reply.status(401).send({ error: "Usuário não encontrado" });
    }

    request.user = user;
  } catch (error) {
    console.error("❌ Erro na validação do token da API:", error);
    return reply.status(401).send({ error: "Token inválido ou expirado" });
  }
}
