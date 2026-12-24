import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { InvalidSignature } from "@/errors/invalid-signature";
import { MercadoPagoService } from "@/services/mercado-pago";

const TS = "1704908010";

function sign(manifest: string) {
  const hash = createHmac("sha256", process.env.MERCADO_PAGO_WEBHOOK_SECRET!)
    .update(manifest)
    .digest("hex");
  return `ts=${TS},v1=${hash}`;
}

const validate = (signatureHeader: string | undefined, requestId?: string) =>
  MercadoPagoService.validateSignature({
    signatureHeader,
    dataId: "123456",
    requestId,
  });

describe("MercadoPagoService.validateSignature", () => {
  it("accepts a valid signature", () => {
    const header = sign(`id:123456;request-id:req-1;ts:${TS};`);
    expect(() => validate(header, "req-1")).not.toThrow();
  });

  it("accepts a valid signature sent without a request id", () => {
    expect(() => validate(sign(`id:123456;ts:${TS};`))).not.toThrow();
  });

  it("rejects a signature made for other data", () => {
    const header = sign(`id:999;request-id:req-1;ts:${TS};`);
    expect(() => validate(header, "req-1")).toThrow(InvalidSignature);
  });

  it.each([
    ["the webhook secret itself", process.env.MERCADO_PAGO_WEBHOOK_SECRET],
    ["a wrong hash", `ts=${TS},v1=${"0".repeat(64)}`],
    ["a short hash", `ts=${TS},v1=abc`],
    ["no ts", `v1=${"0".repeat(64)}`],
    ["no v1", `ts=${TS}`],
    ["an empty header", ""],
    ["no header", undefined],
  ])("rejects %s", (_case, header) => {
    expect(() => validate(header, "req-1")).toThrow(InvalidSignature);
  });
});
