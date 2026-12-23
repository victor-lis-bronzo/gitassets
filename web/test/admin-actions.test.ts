import { getServerSession } from "next-auth";
import { beforeEach, describe, expect, it, vi } from "vitest";

const core = vi.hoisted(() => {
  const service = (...methods: string[]) =>
    Object.fromEntries(methods.map((method) => [method, vi.fn()]));

  return {
    NotAuthorizedError: class NotAuthorizedError extends Error {},
    UserService: service("findById", "delete", "update_ADMIN"),
    CardTemplateCategoryService: service("create", "update", "delete"),
    CardTemplateService: service("create", "update", "delete"),
    CreditPackageService: service("create", "update", "delete"),
    PaymentService: service("update_ADMIN"),
  };
});

vi.mock("@gitassets/core", () => core);
vi.mock("next-auth", () => ({ getServerSession: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/app/api/auth/[...nextauth]/auth", () => ({ nextAuthOptions: {} }));

// Provided by Vite, which has no type entry point visible to this workspace.
declare global {
  interface ImportMeta {
    glob<T>(pattern: string, options: { eager: true }): Record<string, T>;
  }
}

type Action = (data: unknown) => Promise<unknown>;

// Found by path, so a new action under admin/ is covered without editing this.
const modules = import.meta.glob<Record<string, Action>>(
  "../src/app/*/admin/**/_actions/*.ts",
  { eager: true },
);
const actions = Object.entries(modules).flatMap(([path, module]) =>
  Object.values(module)
    .filter((value) => typeof value === "function")
    .map((action) => [path.split("/").at(-1) as string, action] as const),
);

const ID = "cjld2cjxh0000qzrmn831i7rn";

const validInput: Record<string, unknown> = {
  "delete-category.ts": { id: ID },
  "upsert-category.ts": { id: ID, name: "Frontend" },
  "delete-package.ts": { id: ID },
  "upsert-package.ts": { id: ID, name: "Small", price: 5, credits: 50 },
  "update-payment.ts": { id: ID, status: "REJECTED" },
  "delete-template.ts": { id: ID },
  "upsert-template.ts": {
    id: ID,
    name: "Template",
    description: "Description",
    visibility: "PUBLIC",
    svgContent: "<svg></svg>",
    creditCost: 0,
    fieldsJson: "{}",
  },
  "delete-user.ts": { id: ID },
  "update-user.ts": {
    id: ID,
    name: "User",
    email: "user@example.com",
    credits: 0,
    role: "USER",
    isVerified: true,
  },
};

const { NotAuthorizedError, UserService, ...otherServices } = core;
const writes = [
  UserService.delete,
  UserService.update_ADMIN,
  ...Object.values(otherServices).flatMap((service) => Object.values(service)),
];

function signIn(sessionRole: string, databaseRole = sessionRole) {
  vi.mocked(getServerSession).mockResolvedValue({
    user: { id: "u1", role: sessionRole },
  });
  UserService.findById.mockResolvedValue({ id: "u1", role: databaseRole });
}

describe("admin server actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    for (const write of writes) write.mockResolvedValue({});
  });

  it("covers all of them", () => {
    expect(actions.map(([name]) => name).sort()).toEqual(
      Object.keys(validInput).sort(),
    );
  });

  describe.each(actions)("%s", (name: string, action: Action) => {
    async function expectRefused() {
      await expect(action(validInput[name])).rejects.toThrow(
        NotAuthorizedError,
      );
      for (const write of writes) expect(write).not.toHaveBeenCalled();
    }

    it("refuses anonymous callers", async () => {
      vi.mocked(getServerSession).mockResolvedValue(null);
      await expectRefused();
    });

    it("refuses regular users", async () => {
      signIn("USER");
      await expectRefused();
    });

    it("refuses a session whose user is no longer an admin", async () => {
      signIn("ADMIN", "USER");
      await expectRefused();
    });

    it("refuses a session whose user was deleted", async () => {
      signIn("ADMIN");
      UserService.findById.mockRejectedValue(new Error("User not found"));
      await expectRefused();
    });

    it("runs for admins", async () => {
      signIn("ADMIN");
      await action(validInput[name]);
      expect(writes.filter((write) => write.mock.calls.length > 0)).toHaveLength(
        1,
      );
    });
  });
});
