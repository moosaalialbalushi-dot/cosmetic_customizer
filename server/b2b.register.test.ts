import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createB2BContext(userRole: "user" | "b2b_client" = "user"): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: userRole,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

describe("b2b.registerBusinessAccount", () => {
  it("accepts valid business account registration", async () => {
    const { ctx } = createB2BContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.b2b.registerBusinessAccount({
      companyName: "Test Company Ltd",
      businessType: "distributor",
      country: "United Arab Emirates",
      phone: "+971501234567",
      estimatedMonthlyVolume: "1000-5000",
      companyAddress: "123 Business St, Dubai",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("submitted for review");
  });

  it("requires authenticated user", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: { clearCookie: () => {} } as any,
    };
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.b2b.registerBusinessAccount({
        companyName: "Test Company",
        businessType: "distributor",
        country: "UAE",
        phone: "+971501234567",
      })
    ).rejects.toThrow();
  });

  it("validates required fields", async () => {
    const { ctx } = createB2BContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.b2b.registerBusinessAccount({
        companyName: "",
        businessType: "distributor",
        country: "UAE",
        phone: "+971501234567",
      })
    ).rejects.toThrow();
  });
});

describe("b2b.getMyBusinessAccount", () => {
  it("returns business account for authenticated user", async () => {
    const { ctx } = createB2BContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.b2b.getMyBusinessAccount();
    
    // Should return undefined or account data, not throw
    expect(result === undefined || typeof result === "object").toBe(true);
  });

  it("requires authentication", async () => {
    const ctx: TrpcContext = {
      user: null,
      req: { protocol: "https", headers: {} } as any,
      res: { clearCookie: () => {} } as any,
    };
    const caller = appRouter.createCaller(ctx);

    await expect(caller.b2b.getMyBusinessAccount()).rejects.toThrow();
  });
});
