import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(role: "user" | "admin" = "user"): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role,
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
    res: {} as TrpcContext["res"],
  };

  return ctx;
}

describe("B2B Pharmaceutical Formulation", () => {
  it("accepts pharmaceutical product types", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // This test validates that the pharmaceutical product types are accepted by the schema
    const pharmaceuticalTypes = [
      "therapeutic_soap",
      "medical_lotion",
      "exfoliating_beads",
      "body_scrub",
    ];

    for (const productType of pharmaceuticalTypes) {
      // We're testing the schema validation, not the full mutation
      // The mutation would fail due to missing business account, but schema should accept the type
      try {
        await caller.b2b.createFormulation({
          name: `Test ${productType}`,
          productType: productType as any,
          ingredients: [
            { ingredientId: 1, percentage: 50 },
            { ingredientId: 2, percentage: 50 },
          ],
          targetCountry: "Oman",
        });
      } catch (error: any) {
        // Expected to fail due to missing business account
        // But should NOT fail due to invalid product type
        expect(error.message).not.toContain("productType");
      }
    }
  });

  it("accepts age group and therapeutic purpose fields", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.b2b.createFormulation({
        name: "Therapeutic Eczema Soap",
        productType: "therapeutic_soap",
        ageGroup: "children",
        therapeuticPurpose: "therapeutic",
        ingredients: [
          { ingredientId: 1, percentage: 50 },
          { ingredientId: 2, percentage: 50 },
        ],
        targetCountry: "Oman",
        healthLicenseStatus: "pending",
      });
    } catch (error: any) {
      // Expected to fail due to missing business account
      // But should NOT fail due to invalid age group or therapeutic purpose
      expect(error.message).not.toContain("ageGroup");
      expect(error.message).not.toContain("therapeuticPurpose");
      expect(error.message).not.toContain("healthLicenseStatus");
    }
  });

  it("accepts custom ingredients with customName field", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.b2b.createFormulation({
        name: "Custom Omani Formula",
        productType: "therapeutic_soap",
        ingredients: [
          { ingredientId: 1, percentage: 40 },
          { ingredientId: 2, percentage: 40 },
          { customName: "Custom Omani Herb", percentage: 20 },
        ],
        targetCountry: "Oman",
        customFragrance: "Omani Mountain Breeze",
      });
    } catch (error: any) {
      // Expected to fail due to missing business account
      // But should NOT fail due to custom ingredient or custom fragrance
      expect(error.message).not.toContain("customName");
      expect(error.message).not.toContain("customFragrance");
    }
  });

  it("validates all age group options", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const ageGroups = ["children", "adults", "elderly", "all_ages"];

    for (const ageGroup of ageGroups) {
      try {
        await caller.b2b.createFormulation({
          name: `Formula for ${ageGroup}`,
          productType: "therapeutic_soap",
          ageGroup: ageGroup as any,
          ingredients: [
            { ingredientId: 1, percentage: 50 },
            { ingredientId: 2, percentage: 50 },
          ],
          targetCountry: "Oman",
        });
      } catch (error: any) {
        expect(error.message).not.toContain("ageGroup");
      }
    }
  });

  it("validates all therapeutic purpose options", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const purposes = ["therapeutic", "cosmetic", "protective"];

    for (const purpose of purposes) {
      try {
        await caller.b2b.createFormulation({
          name: `${purpose} Formula`,
          productType: "medical_lotion",
          therapeuticPurpose: purpose as any,
          ingredients: [
            { ingredientId: 1, percentage: 50 },
            { ingredientId: 2, percentage: 50 },
          ],
          targetCountry: "Oman",
        });
      } catch (error: any) {
        expect(error.message).not.toContain("therapeuticPurpose");
      }
    }
  });
});
