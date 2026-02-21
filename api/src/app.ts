import { env } from "@/config/env";

import cors from "@fastify/cors";
import fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUI from "@fastify/swagger-ui";
import rateLimit from "@fastify/rate-limit";

import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { SwaggerTheme, SwaggerThemeNameEnum } from "swagger-themes";

import { errorHandler } from "./errors/error-handler";
import { printRequestData } from "./middlewares/print-request-data";

import { authenticate } from "./middlewares/authenticate";
import { GuestRoutes } from "./routes/_guest";
import { CreditPackagesRoutes } from "./routes/credit-packages";

export const app = fastify({
  bodyLimit: 50 * 1024 * 1024,
});

app.register(cors, {
  origin: env.CORS_ORIGIN,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
});

app.register(rateLimit, {
  max: env.RATE_LIMIT_MAX,
  timeWindow: env.RATE_LIMIT_WINDOW,
});

if (env.NODE_ENV !== "production") {
  const theme = new SwaggerTheme();
  const content = theme.getBuffer(SwaggerThemeNameEnum.DARK);
  app.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Git Assets",
        description: "API para gerenciamento do Git Assets",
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

app.register((app) => {
  app.addHook("onRequest", authenticate);
  app.register(CreditPackagesRoutes, { prefix: "/credit-packages" });
});

app.listen({ port: env.NODEJS_PORT, host: "0.0.0.0" }).then(async () => {
  console.log("Server running on port " + env.NODEJS_PORT);
});
