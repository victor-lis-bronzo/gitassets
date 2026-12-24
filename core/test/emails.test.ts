import { beforeEach, describe, expect, it, vi } from "vitest";
import { ResendService } from "@/services/resend";

const resend = vi.hoisted(() => ({ send: vi.fn() }));

vi.mock("resend", () => ({
  Resend: class {
    emails = resend;
  },
}));

const to = "user@example.com";
const name = "Maria";
const code = "123456";

describe("links in the emails", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    resend.send.mockReset().mockResolvedValue({ data: { id: "1" } });
  });

  it.each([
    ["welcome", () => ResendService.sendWelcomeEmail({ to, name })],
    ["verification", () => ResendService.sendVerificationEmail({ to, name, code })],
    ["profile update", () => ResendService.sendProfileUpdateEmail({ to, name, code })],
    ["login code", () => ResendService.sendLoginCode({ to, name, code })],
  ])("%s uses NEXT_PUBLIC_BASE_URL and fills every placeholder", async (_name, send) => {
    await send();

    const { html } = resend.send.mock.calls[0][0];
    expect(html).toContain('href="https://site.example/terms"');
    expect(html).not.toContain("{{");
  });

  it("the welcome button opens the site", async () => {
    await ResendService.sendWelcomeEmail({ to, name });

    const { html } = resend.send.mock.calls[0][0];
    expect(html).toContain('href="https://site.example"');
  });
});
