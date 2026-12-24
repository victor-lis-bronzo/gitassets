import { InvalidSignature } from "@gitassets/core";
import { FastifyInstance } from "fastify";
import { ZodError } from "zod";
import { NotFoundError } from "./not-found";
import { InvalidCodeError } from "./invalid-code"; // Import InvalidCodeError
import {
  hasZodFastifySchemaValidationErrors,
  isResponseSerializationError,
} from "fastify-type-provider-zod";
import { InsufficientCreditsError } from "./insufficient-credits";

type FastifyErrorHandler = FastifyInstance["errorHandler"];

export const errorHandler: FastifyErrorHandler = (error, request, reply) => {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: "Invalid Input",
      errors: error.flatten().fieldErrors,
      details: {
        issues: error,
        method: request.method,
        url: request.url,
      },
    });
  }

  if (hasZodFastifySchemaValidationErrors(error)) {
    return reply.status(400).send({
      error: "Response Validation Error",
      message: "Request doesn't match the schema",
      details: {
        issues: error.validation,
        method: request.method,
        url: request.url,
      },
    });
  }

  if (isResponseSerializationError(error)) {
    return reply.status(500).send({
      error: "Unknown error, try again please!",
      message: "Response doesn't match the schema",
      details: {
        issues: error.validation,
        method: request.method,
        url: request.url,
      },
    });
  }

  if (error instanceof InvalidSignature) {
    return reply.status(401).send({
      message: error.message,
      details: {
        method: request.method,
        url: request.url,
      },
    });
  }

  if (error instanceof NotFoundError) {
    return reply.status(404).send({
      message: error.message,
      details: {
        method: request.method,
        url: request.url,
      },
    });
  }

  if (error instanceof InsufficientCreditsError) {
    return reply.status(402).send({
      message: error.message,
      details: {
        method: request.method,
        url: request.url,
      },
    });
  }

  // Handle InvalidCodeError specifically
  if (error instanceof InvalidCodeError) {
    return reply.status(400).send({
      message: error.message,
      details: {
        method: request.method,
        url: request.url,
      },
    });
  }

  if ((error as any).error === "resource not found") {
    return reply.status(404).send({
      message: "Resource not found",
      details: {
        method: request.method,
        url: request.url,
      },
    });
  }

  // if (error?.statusCode === 429) {
  // return reply.status(429).send({
  //   message: "Muitas requisições, tente novamente mais tarde.",
  //   details: {
  //     method: request.method,
  //     url: request.url,
  //   },
  // });
  // }

  console.log("Unhandled error:", error);
  return reply.status(500).send({
    message: "Unknown error, try again please!",
    details: {
      // issues: error,
      method: request.method,
      url: request.url,
    },
  });
};
