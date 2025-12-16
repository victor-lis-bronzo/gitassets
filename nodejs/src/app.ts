import { env } from "@/config/env";

import cors from "@fastify/cors";
import fastify from "fastify";
import { fastifyWebsocket } from "@fastify/websocket";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUI from "@fastify/swagger-ui";

import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { SwaggerTheme, SwaggerThemeNameEnum } from "swagger-themes";

import { errorHandler } from "./errors/error-handler";
import { printRequestData } from "./middlewares/print-request-data";

import { AuthRoutes } from "./routes/auth";
import { UsersRoutes } from "./routes/users";

import { authenticate } from "./middlewares/authenticate";
import { GuestRoutes } from "./routes/_guest";
import { CardTemplatesRoutes } from "./routes/card-templates";
import { UserCardRoutes } from "./routes/user-cards";
import { MercadoPagoRoutes } from "./routes/mercado-pago";
import { CreditPackagesRoutes } from "./routes/credit-packages";

export const app = fastify();

app.register(cors, {
  origin: env.CORS_ORIGIN,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
});

app.register(fastifyWebsocket, {
  options: { maxPayload: 1048576 },
});

if (env.NODE_ENV !== "production") {
  const theme = new SwaggerTheme();
  const content = theme.getBuffer(SwaggerThemeNameEnum.DARK);
  app.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Git Cards",
        description: "API para gerenciamento do Git Cards",
        version: "1.0.0",
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
      security: [{ bearerAuth: [] }],
    },
    transform: jsonSchemaTransform,
  });

  app.register(fastifySwaggerUI, {
    routePrefix: "/",
    theme: {
      css: [{ filename: "theme.css", content: content }],
    },
    uiConfig: {
      persistAuthorization: true,
    },
  });
}

app.setErrorHandler(errorHandler);

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.addHook("preHandler", printRequestData);

app.register(GuestRoutes);
app.register(AuthRoutes, { prefix: "/auth" });
app.register(MercadoPagoRoutes, { prefix: "/payment" });

app.register((app) => {
  app.addHook("onRequest", authenticate);
  app.register(UsersRoutes, { prefix: "/users" });
  app.register(CardTemplatesRoutes, { prefix: "/card-templates" });
  app.register(UserCardRoutes, { prefix: "/user-cards" });
  app.register(CreditPackagesRoutes, { prefix: "/credit-packages" });
});

app.listen({ port: env.PORT, host: "0.0.0.0" }).then(async () => {
  console.log("Server running on port " + env.PORT);
});
