import { FastifyTypedInstance } from "@/@types/fastify";
import { prisma } from "@/lib/prisma";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import bcrypt from "bcrypt";
import { NotAuthorizedError } from "@/errors/not-authorized";

export async function signUp(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/sign-up",
    {
      schema: {
        summary: "Create a new user",
        tags: ["Auth"],
        body: z.object({
          name: z.string().optional(),
          email: z.string().email(),
          password: z.string().min(6),
        }),
        response: {
          201: z.object({
            user: z.object({
              id: z.string(),
              name: z.string().nullable(),
              email: z.string().email(),
            }),
          }),
        },
      },
    },
    async (request, reply) => {
      const { name, email, password } = request.body;

      const userWithSameEmail = await prisma.user.findUnique({
        where: {
          email,
        },
      });

      if (userWithSameEmail) {
        throw new NotAuthorizedError("User with same e-mail already exists.");
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      return reply.status(201).send({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    }
  );
}
