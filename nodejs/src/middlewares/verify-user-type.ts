import { OperatorRoleType } from "@packages/schemas/_global/operator_types";
import { FastifyReply, FastifyRequest } from "fastify";

export function verifyUserType(allowedTypes: OperatorRoleType[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const userType = request.user?.type;
    // console.log(`Verifying user type: ${userType}`);

    if (!userType || !allowedTypes.includes(userType)) {
      return reply
        .status(403)
        .send({ error: "Acesso negado. Permissão insuficiente." });
    }
  };
}
