import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "pharmacist", "b2b_client", "partner"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============================================================================
// B2B BUSINESS ACCOUNTS
// ============================================================================

export const businessAccounts = mysqlTable("business_accounts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  companyName: varchar("companyName", { length: 255 }).notNull(),
  businessType: mysqlEnum("businessType", ["distributor", "retailer", "brand_owner", "other"]).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  estimatedMonthlyVolume: varchar("estimatedMonthlyVolume", { length: 100 }),
  tradeLicenseUrl: text("tradeLicenseUrl"),
  companyAddress: text("companyAddress"),
  taxId: varchar("taxId", { length: 100 }),
  billingAddress: text("billingAddress"),
  shippingAddresses: json("shippingAddresses").$type<Array<{ label: string; address: string; isDefault: boolean }>>(),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "suspended"]).default("pending").notNull(),
  approvedAt: timestamp("approvedAt"),
  approvedBy: int("approvedBy"),
  rejectionReason: text("rejectionReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BusinessAccount = typeof businessAccounts.$inferSelect;
export type InsertBusinessAccount = typeof businessAccounts.$inferInsert;

export const teamMembers = mysqlTable("team_members", {
  id: int("id").autoincrement().primaryKey(),
  businessAccountId: int("businessAccountId").notNull(),
  userId: int("userId").notNull(),
  role: mysqlEnum("role", ["owner", "manager", "member"]).notNull(),
  permissions: json("permissions").$type<{ canCreateFormulations: boolean; canPlaceOrders: boolean; canManageTeam: boolean; canViewBilling: boolean }>(),
  invitedBy: int("invitedBy"),
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TeamMember = typeof teamMembers.$inferSelect;
export type InsertTeamMember = typeof teamMembers.$inferInsert;

// ============================================================================
// INGREDIENT LIBRARY & FORMULATIONS
// ============================================================================

export const ingredients = mysqlTable("ingredients", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: mysqlEnum("category", ["base", "active", "texture", "preservative", "fragrance", "nutraceutical", "vitamin", "mineral", "omani_natural", "exfoliant"]).notNull(),
  description: text("description"),
  safeMinPercentage: decimal("safeMinPercentage", { precision: 5, scale: 2 }).notNull(),
  safeMaxPercentage: decimal("safeMaxPercentage", { precision: 5, scale: 2 }).notNull(),
  defaultPercentage: decimal("defaultPercentage", { precision: 5, scale: 2 }).notNull(),
  compatibilityNotes: text("compatibilityNotes"),
  regulatoryInfo: json("regulatoryInfo").$type<{ bannedCountries?: string[]; restrictedCountries?: string[]; requiresApproval?: boolean }>(),
  isCosmeticGrade: boolean("isCosmeticGrade").default(true).notNull(),
  isPharmaceuticalGrade: boolean("isPharmaceuticalGrade").default(false).notNull(),
  ageGroups: json("ageGroups").$type<Array<"children" | "adults" | "elderly">>(),
  therapeuticPurpose: json("therapeuticPurpose").$type<Array<"therapeutic" | "cosmetic" | "protective">>(),
  isOmaniOrigin: boolean("isOmaniOrigin").default(false).notNull(),
  isCustom: boolean("isCustom").default(false).notNull(),
  customName: text("customName"),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Ingredient = typeof ingredients.$inferSelect;
export type InsertIngredient = typeof ingredients.$inferInsert;

export const formulations = mysqlTable("formulations", {
  id: int("id").autoincrement().primaryKey(),
  businessAccountId: int("businessAccountId").notNull(),
  createdBy: int("createdBy").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  productType: mysqlEnum("productType", ["detergent", "shampoo", "conditioner", "shower_gel", "soap", "pain_relief_lotion", "pain_relief_cream", "muscle_relaxer_cream", "body_lotion", "face_cream", "therapeutic_soap", "medical_lotion", "exfoliating_beads", "body_scrub"]).notNull(),
  ingredients: json("ingredients").$type<Array<{ ingredientId: number; percentage: number; customName?: string }>>().notNull(),
  totalPercentage: decimal("totalPercentage", { precision: 5, scale: 2 }).notNull(),
  targetCountry: varchar("targetCountry", { length: 100 }).notNull(),
  phLevel: decimal("phLevel", { precision: 4, scale: 2 }),
  status: mysqlEnum("status", ["draft", "pending_review", "pending_quote", "quoted", "approved", "rejected", "archived"]).default("draft").notNull(),
  reviewedBy: int("reviewedBy"),
  reviewedAt: timestamp("reviewedAt"),
  reviewNotes: text("reviewNotes"),
  digitalSignature: text("digitalSignature"),
  isTemplate: boolean("isTemplate").default(false).notNull(),
  ageGroup: mysqlEnum("ageGroup", ["children", "adults", "elderly", "all_ages"]).default("all_ages"),
  therapeuticPurpose: mysqlEnum("therapeuticPurpose", ["therapeutic", "cosmetic", "protective"]).default("cosmetic"),
  healthLicenseNumber: varchar("healthLicenseNumber", { length: 255 }),
  healthLicenseStatus: mysqlEnum("healthLicenseStatus", ["not_required", "pending", "approved", "rejected", "expired"]).default("not_required"),
  healthLicenseApprovedAt: timestamp("healthLicenseApprovedAt"),
  healthLicenseExpiryAt: timestamp("healthLicenseExpiryAt"),
  healthLicenseDocumentUrl: text("healthLicenseDocumentUrl"),
  quotationPrice: decimal("quotationPrice", { precision: 10, scale: 2 }),
  quotationCurrency: varchar("quotationCurrency", { length: 10 }).default("OMR"),
  quotationNotes: text("quotationNotes"),
  quotationProvidedAt: timestamp("quotationProvidedAt"),
  quotationProvidedBy: int("quotationProvidedBy"),
  estimatedProductionDays: int("estimatedProductionDays"),
  feasibilityStatus: mysqlEnum("feasibilityStatus", ["feasible", "not_feasible", "pending_review"]).default("pending_review"),
  customFragrance: text("customFragrance"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Formulation = typeof formulations.$inferSelect;
export type InsertFormulation = typeof formulations.$inferInsert;

// ============================================================================
// ORDERS
// ============================================================================

export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  orderNumber: varchar("orderNumber", { length: 50 }).notNull().unique(),
  orderType: mysqlEnum("orderType", ["b2b", "b2c", "partner"]).notNull(),
  businessAccountId: int("businessAccountId"),
  userId: int("userId").notNull(),
  formulationId: int("formulationId"),
  items: json("items").$type<Array<{ type: string; productId?: number; formulationId?: number; quantity: number; unitPrice: number; subtotal: number }>>().notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  shippingCost: decimal("shippingCost", { precision: 10, scale: 2 }).notNull(),
  taxAmount: decimal("taxAmount", { precision: 10, scale: 2 }).default("0.00").notNull(),
  discountAmount: decimal("discountAmount", { precision: 10, scale: 2 }).default("0.00").notNull(),
  totalAmount: decimal("totalAmount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("USD").notNull(),
  shippingAddress: json("shippingAddress").$type<{ fullName: string; phone: string; street: string; city: string; state?: string; postalCode: string; country: string }>().notNull(),
  billingAddress: json("billingAddress").$type<{ fullName: string; phone: string; street: string; city: string; state?: string; postalCode: string; country: string }>().notNull(),
  shippingMethod: varchar("shippingMethod", { length: 100 }).notNull(),
  estimatedDeliveryDate: timestamp("estimatedDeliveryDate"),
  status: mysqlEnum("status", ["pending_approval", "approved", "in_production", "quality_control", "ready_for_shipment", "shipped", "delivered", "cancelled", "refunded"]).default("pending_approval").notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "paid", "failed", "refunded"]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 100 }),
  paymentIntentId: varchar("paymentIntentId", { length: 255 }),
  trackingNumber: varchar("trackingNumber", { length: 255 }),
  productionStartedAt: timestamp("productionStartedAt"),
  productionCompletedAt: timestamp("productionCompletedAt"),
  shippedAt: timestamp("shippedAt"),
  deliveredAt: timestamp("deliveredAt"),
  cancelledAt: timestamp("cancelledAt"),
  cancellationReason: text("cancellationReason"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

// ============================================================================
// B2C PRODUCTS
// ============================================================================

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  sku: varchar("sku", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  category: mysqlEnum("category", ["hair_care", "body_care", "home_care", "pain_relief"]).notNull(),
  productType: mysqlEnum("productType", ["detergent", "shampoo", "conditioner", "shower_gel", "soap", "pain_relief_lotion", "pain_relief_cream", "muscle_relaxer_cream", "body_lotion", "face_cream", "therapeutic_soap", "medical_lotion", "exfoliating_beads", "body_scrub"]).notNull(),
  shortDescription: text("shortDescription"),
  longDescription: text("longDescription"),
  ingredients: text("ingredients").notNull(),
  benefits: json("benefits").$type<string[]>(),
  howToUse: text("howToUse"),
  basePrice: decimal("basePrice", { precision: 10, scale: 2 }).notNull(),
  compareAtPrice: decimal("compareAtPrice", { precision: 10, scale: 2 }),
  images: json("images").$type<Array<{ url: string; alt: string; isPrimary: boolean }>>().notNull(),
  certifications: json("certifications").$type<string[]>(),
  isActive: boolean("isActive").default(true).notNull(),
  isFeatured: boolean("isFeatured").default(false).notNull(),
  stockQuantity: int("stockQuantity").default(0).notNull(),
  lowStockThreshold: int("lowStockThreshold").default(10).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

export const productVariants = mysqlTable("product_variants", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("productId").notNull(),
  sku: varchar("sku", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  size: varchar("size", { length: 50 }),
  fragrance: varchar("fragrance", { length: 100 }),
  color: varchar("color", { length: 50 }),
  priceAdjustment: decimal("priceAdjustment", { precision: 10, scale: 2 }).default("0.00").notNull(),
  stockQuantity: int("stockQuantity").default(0).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProductVariant = typeof productVariants.$inferSelect;
export type InsertProductVariant = typeof productVariants.$inferInsert;

// ============================================================================
// SHOPPING CART
// ============================================================================

export const cartItems = mysqlTable("cart_items", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  productId: int("productId").notNull(),
  variantId: int("variantId"),
  quantity: int("quantity").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

export const wishlistItems = mysqlTable("wishlist_items", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  productId: int("productId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WishlistItem = typeof wishlistItems.$inferSelect;
export type InsertWishlistItem = typeof wishlistItems.$inferInsert;

// ============================================================================
// NOTIFICATIONS
// ============================================================================

export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["order_status", "approval_required", "document_expiry", "system_announcement", "promotion"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  actionUrl: text("actionUrl"),
  isRead: boolean("isRead").default(false).notNull(),
  readAt: timestamp("readAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;