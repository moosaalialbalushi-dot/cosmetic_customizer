import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import {
  getAllProducts,
  getProductById,
  getProductBySlug,
  getCartItemsByUserId,
  addToCart,
  updateCartItemQuantity,
  removeFromCart,
  clearCart,
} from "../db";
import { TRPCError } from "@trpc/server";

export const b2cRouter = router({
  // ============================================================================
  // PRODUCT CATALOG
  // ============================================================================
  
  getProducts: publicProcedure
    .query(async () => {
      const products = await getAllProducts();
      return products;
    }),

  getProduct: publicProcedure
    .input(z.object({ 
      id: z.number().optional(),
      slug: z.string().optional(),
    }))
    .query(async ({ input }) => {
      if (!input.id && !input.slug) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Either id or slug must be provided",
        });
      }

      const product = input.id 
        ? await getProductById(input.id)
        : await getProductBySlug(input.slug!);

      if (!product) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Product not found",
        });
      }

      return product;
    }),

  getFeaturedProducts: publicProcedure
    .query(async () => {
      const products = await getAllProducts();
      return products.filter(p => p.isFeatured).slice(0, 6);
    }),

  getProductsByCategory: publicProcedure
    .input(z.object({ 
      category: z.enum(["hair_care", "body_care", "home_care", "pain_relief"]),
    }))
    .query(async ({ input }) => {
      const products = await getAllProducts();
      return products.filter(p => p.category === input.category);
    }),

  // ============================================================================
  // SHOPPING CART
  // ============================================================================
  
  getCart: protectedProcedure
    .query(async ({ ctx }) => {
      const cartItems = await getCartItemsByUserId(ctx.user.id);
      
      // Enrich cart items with product details
      const enrichedItems = await Promise.all(
        cartItems.map(async (item) => {
          const product = await getProductById(item.productId);
          return {
            ...item,
            product,
          };
        })
      );

      // Calculate totals
      const subtotal = enrichedItems.reduce((sum, item) => {
        if (!item.product) return sum;
        return sum + (parseFloat(item.product.basePrice) * item.quantity);
      }, 0);

      return {
        items: enrichedItems,
        subtotal,
        itemCount: enrichedItems.reduce((sum, item) => sum + item.quantity, 0),
      };
    }),

  addToCart: protectedProcedure
    .input(z.object({
      productId: z.number(),
      variantId: z.number().optional(),
      quantity: z.number().min(1).default(1),
    }))
    .mutation(async ({ ctx, input }) => {
      // Verify product exists
      const product = await getProductById(input.productId);
      if (!product) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Product not found",
        });
      }

      // Check stock
      if (product.stockQuantity < input.quantity) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Insufficient stock available",
        });
      }

      await addToCart({
        userId: ctx.user.id,
        productId: input.productId,
        variantId: input.variantId,
        quantity: input.quantity,
      });

      return { success: true, message: "Item added to cart" };
    }),

  updateCartItem: protectedProcedure
    .input(z.object({
      id: z.number(),
      quantity: z.number().min(0),
    }))
    .mutation(async ({ ctx, input }) => {
      await updateCartItemQuantity(input.id, input.quantity);
      return { success: true, message: "Cart updated" };
    }),

  removeFromCart: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await removeFromCart(input.id);
      return { success: true, message: "Item removed from cart" };
    }),

  clearCart: protectedProcedure
    .mutation(async ({ ctx }) => {
      await clearCart(ctx.user.id);
      return { success: true, message: "Cart cleared" };
    }),
});
