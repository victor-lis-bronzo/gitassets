import { createHmac } from "node:crypto";
import { MercadoPagoService, PaymentService } from "@gitassets/core";
import fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { errorHandler } from "@/errors/error-handler";
import { GuestRoutes } from "@/routes/_guest";

const TS = "1704908010";
const body = {
  action: "payment.updated",
  api_version: "v1",
  data: { id: "123456" },
  date_created: "2026-01-01T00:00:00Z",
  id: "1",
  live_mode: false,
  type: "payment",
  user_id: 1,
};

function sign(manifest: string) {
  const hash = createHmac("sha256", process.env.MERCADO_PAGO_WEBHOOK_SECRET!)
    .update(manifest)
    .digest("hex");
  return `ts=${TS},v1=${hash}`;
}

const validSignature = sign(`id:123456;request-id:req-1;ts:${TS};`);

// Same setup as src/app.ts, which starts the server when imported.
function notify(headers: Record<string, string>) {
  const app = fastify();
  app.setErrorHandler(errorHandler);
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  app.register(GuestRoutes);
  return app.inject({
    method: "POST",
    url: "/payments/webhook",
    headers,
    payload: body,
  });
}

describe("POST /payments/webhook", () => {
  const getPayment = vi.spyOn(MercadoPagoService, "getPayment");
  const processWebhookUpdate = vi.spyOn(PaymentService, "processWebhookUpdate");

  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    getPayment.mockReset().mockResolvedValue({
      id: 123456,
      status: "approved",
      external_reference: null,
    });
    processWebhookUpdate.mockReset().mockResolvedValue({} as never);
  });

  it("processes a notification with a valid signature", async () => {
    const response = await notify({
      "x-signature": validSignature,
      "x-request-id": "req-1",
    });

    expect(response.statusCode).toBe(204);
    expect(processWebhookUpdate).toHaveBeenCalledExactlyOnceWith({
      externalReference: null,
      status: "approved",
      paymentGatewayId: "123456",
    });
  });

  it.each([
    ["missing", { "x-request-id": "req-1" }],
    [
      "invalid",
      { "x-signature": `ts=${TS},v1=${"0".repeat(64)}`, "x-request-id": "req-1" },
    ],
    [
      "made for another request",
      { "x-signature": validSignature, "x-request-id": "req-2" },
    ],
  ])("answers 401 and processes nothing when the signature is %s", async (_case, headers) => {
    const response = await notify(headers as Record<string, string>);

    expect(response.statusCode).toBe(401);
    expect(getPayment).not.toHaveBeenCalled();
    expect(processWebhookUpdate).not.toHaveBeenCalled();
  });
});
