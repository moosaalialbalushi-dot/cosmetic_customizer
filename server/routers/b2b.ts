import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import {
  createBusinessAccount,
  getBusinessAccountByUserId,
  getBusinessAccountById,
  getAllIngredients,
  createFormulation,
  getFormulationsByBusinessAccount,
  getFormulationById,
  updateFormulation,
  createNotification,
} from "../db";
import { TRPCError } from "@trpc/server";

export const b2bRouter = router({
  // ============================================================================
  // BUSINESS ACCOUNT MANAGEMENT
  // ============================================================================
  
  registerBusinessAccount: protectedProcedure
    .input(z.object({
      companyName: z.string().min(1),
      businessType: z.enum(["distributor", "retailer", "brand_owner", "other"]),
      country: z.string().min(1),
      phone: z.string().min(1),
      estimatedMonthlyVolume: z.string().optional(),
      tradeLicenseUrl: z.string().optional(),
      companyAddress: z.string().optional(),
      taxId: z.string().optional(),
      billingAddress: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Check if user already has a business account
      const existing = await getBusinessAccountByUserId(ctx.user.id);
      if (existing) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "You already have a business account registered",
        });
      }

      await createBusinessAccount({
        userId: ctx.user.id,
        ...input,
        status: "pending",
      });

      return { success: true, message: "Business account registration submitted for review" };
    }),

  getMyBusinessAccount: protectedProcedure
    .query(async ({ ctx }) => {
      const account = await getBusinessAccountByUserId(ctx.user.id);
      return account;
    }),

  // ============================================================================
  // INGREDIENT LIBRARY
  // ============================================================================
  
  getIngredients: protectedProcedure
    .query(async () => {
      const ingredients = await getAllIngredients();
      return ingredients;
    }),

  // ============================================================================
  // FORMULATION BUILDER
  // ============================================================================
  
  createFormulation: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      productType: z.enum([
        "detergent",
        "shampoo",
        "conditioner",
        "shower_gel",
        "soap",
        "pain_relief_lotion",
        "pain_relief_cream",
        "muscle_relaxer_cream",
        "body_lotion",
        "face_cream",
        "therapeutic_soap",
        "medical_lotion",
        "exfoliating_beads",
        "body_scrub",
      ]),
      ingredients: z.array(z.object({
        ingredientId: z.number().optional(),
        percentage: z.number().min(0).max(100),
        customName: z.string().optional(),
      })),
      targetCountry: z.string().min(1),
      phLevel: z.string().optional(),
      ageGroup: z.enum(["children", "adults", "elderly", "all_ages"]).optional(),
      therapeuticPurpose: z.enum(["therapeutic", "cosmetic", "protective"]).optional(),
      customFragrance: z.string().optional(),
      healthLicenseStatus: z.enum(["not_required", "pending", "approved", "rejected", "expired"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Check if user has an approved business account
      const businessAccount = await getBusinessAccountByUserId(ctx.user.id);
      if (!businessAccount) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You must have a business account to create formulations",
        });
      }

      if (businessAccount.status !== "approved") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Your business account must be approved before creating formulations",
        });
      }

      // Calculate total percentage
      const totalPercentage = input.ingredients.reduce((sum, ing) => sum + ing.percentage, 0);

      // Validate total percentage
      if (totalPercentage < 99 || totalPercentage > 101) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: `Total ingredient percentage must be close to 100% (currently ${totalPercentage.toFixed(2)}%)`,
        });
      }

      await createFormulation({
        businessAccountId: businessAccount.id,
        createdBy: ctx.user.id,
        name: input.name,
        productType: input.productType,
        ingredients: input.ingredients.map(ing => ({
          ingredientId: ing.ingredientId || 0,
          percentage: ing.percentage,
          customName: ing.customName,
        })),
        totalPercentage: totalPercentage.toString(),
        targetCountry: input.targetCountry,
        phLevel: input.phLevel,
        status: "draft",
        ageGroup: input.ageGroup,
        therapeuticPurpose: input.therapeuticPurpose,
        customFragrance: input.customFragrance,
        healthLicenseStatus: input.healthLicenseStatus,
      });

      return { success: true, message: "Formulation created successfully" };
    }),

  getMyFormulations: protectedProcedure
    .query(async ({ ctx }) => {
      const businessAccount = await getBusinessAccountByUserId(ctx.user.id);
      if (!businessAccount) {
        return [];
      }

      const formulations = await getFormulationsByBusinessAccount(businessAccount.id);
      return formulations;
    }),

  getFormulation: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const formulation = await getFormulationById(input.id);
      if (!formulation) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Formulation not found",
        });
      }

      // Check if user has access to this formulation
      const businessAccount = await getBusinessAccountByUserId(ctx.user.id);
      if (!businessAccount || formulation.businessAccountId !== businessAccount.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You don't have access to this formulation",
        });
      }

      return formulation;
    }),

  updateFormulation: protectedProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      ingredients: z.array(z.object({
        ingredientId: z.number(),
        percentage: z.number().min(0).max(100),
      })).optional(),
      phLevel: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const formulation = await getFormulationById(input.id);
      if (!formulation) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Formulation not found",
        });
      }

      // Check if user has access
      const businessAccount = await getBusinessAccountByUserId(ctx.user.id);
      if (!businessAccount || formulation.businessAccountId !== businessAccount.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You don't have access to this formulation",
        });
      }

      // Can only update draft formulations
      if (formulation.status !== "draft") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Only draft formulations can be updated",
        });
      }

      const updateData: any = {};
      if (input.name) updateData.name = input.name;
      if (input.phLevel) updateData.phLevel = input.phLevel.toString();
      
      if (input.ingredients) {
        const totalPercentage = input.ingredients.reduce((sum, ing) => sum + ing.percentage, 0);
        if (totalPercentage < 99 || totalPercentage > 101) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: `Total ingredient percentage must be close to 100% (currently ${totalPercentage.toFixed(2)}%)`,
          });
        }
        updateData.ingredients = input.ingredients;
        updateData.totalPercentage = totalPercentage.toString();
      }

      await updateFormulation(input.id, updateData);

      return { success: true, message: "Formulation updated successfully" };
    }),

  submitFormulationForReview: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const formulation = await getFormulationById(input.id);
      if (!formulation) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Formulation not found",
        });
      }

      // Check if user has access
      const businessAccount = await getBusinessAccountByUserId(ctx.user.id);
      if (!businessAccount || formulation.businessAccountId !== businessAccount.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You don't have access to this formulation",
        });
      }

      if (formulation.status !== "draft") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Only draft formulations can be submitted for review",
        });
      }

      await updateFormulation(input.id, { status: "pending_review" });

      // Notify pharmacists (in a real system, this would notify all pharmacist users)
      await createNotification({
        userId: ctx.user.id, // This should be pharmacist's ID in production
        type: "approval_required",
        title: "New Formulation Pending Review",
        message: `Formulation "${formulation.name}" has been submitted for pharmacist review`,
        actionUrl: `/admin/formulations/${input.id}`,
      });

      return { success: true, message: "Formulation submitted for pharmacist review" };
    }),

  deleteFormulation: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const formulation = await getFormulationById(input.id);
      if (!formulation) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Formulation not found",
        });
      }

      // Check if user has access
      const businessAccount = await getBusinessAccountByUserId(ctx.user.id);
      if (!businessAccount || formulation.businessAccountId !== businessAccount.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You don't have access to this formulation",
        });
      }

      // Can only delete draft formulations
      if (formulation.status !== "draft") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Only draft formulations can be deleted",
        });
      }

      await updateFormulation(input.id, { status: "archived" });

      return { success: true, message: "Formulation deleted successfully" };
    }),
});
