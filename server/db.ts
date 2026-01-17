import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users,
  businessAccounts,
  InsertBusinessAccount,
  ingredients,
  InsertIngredient,
  formulations,
  InsertFormulation,
  products,
  InsertProduct,
  orders,
  InsertOrder,
  cartItems,
  InsertCartItem,
  notifications,
  InsertNotification,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============================================================================
// BUSINESS ACCOUNTS
// ============================================================================

export async function createBusinessAccount(account: InsertBusinessAccount) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(businessAccounts).values(account);
  return result;
}

export async function getBusinessAccountByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(businessAccounts)
    .where(eq(businessAccounts.userId, userId))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function getBusinessAccountById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(businessAccounts)
    .where(eq(businessAccounts.id, id))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function updateBusinessAccountStatus(
  id: number, 
  status: "pending" | "approved" | "rejected" | "suspended",
  approvedBy?: number,
  rejectionReason?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: any = { status };
  
  if (status === "approved") {
    updateData.approvedAt = new Date();
    updateData.approvedBy = approvedBy;
  } else if (status === "rejected") {
    updateData.rejectionReason = rejectionReason;
  }

  await db
    .update(businessAccounts)
    .set(updateData)
    .where(eq(businessAccounts.id, id));
}

export async function getAllBusinessAccounts() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(businessAccounts).orderBy(desc(businessAccounts.createdAt));
}

// ============================================================================
// INGREDIENTS
// ============================================================================

export async function getAllIngredients() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(ingredients)
    .where(eq(ingredients.isActive, true))
    .orderBy(ingredients.category, ingredients.name);
}

export async function getIngredientById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(ingredients)
    .where(eq(ingredients.id, id))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function createIngredient(ingredient: InsertIngredient) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(ingredients).values(ingredient);
  return result;
}

// ============================================================================
// FORMULATIONS
// ============================================================================

export async function createFormulation(formulation: InsertFormulation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(formulations).values(formulation);
  return result;
}

export async function getFormulationsByBusinessAccount(businessAccountId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(formulations)
    .where(eq(formulations.businessAccountId, businessAccountId))
    .orderBy(desc(formulations.createdAt));
}

export async function getFormulationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(formulations)
    .where(eq(formulations.id, id))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function updateFormulation(id: number, data: Partial<InsertFormulation>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(formulations)
    .set(data)
    .where(eq(formulations.id, id));
}

export async function getAllPendingFormulations() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(formulations)
    .where(eq(formulations.status, "pending_review"))
    .orderBy(desc(formulations.createdAt));
}

// ============================================================================
// PRODUCTS (B2C)
// ============================================================================

export async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.isFeatured), products.name);
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function createProduct(product: InsertProduct) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(products).values(product);
  return result;
}

// ============================================================================
// CART
// ============================================================================

export async function getCartItemsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(cartItems)
    .where(eq(cartItems.userId, userId));
}

export async function addToCart(item: InsertCartItem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const whereConditions = [
    eq(cartItems.userId, item.userId),
    eq(cartItems.productId, item.productId),
  ];
  
  if (item.variantId) {
    whereConditions.push(eq(cartItems.variantId, item.variantId));
  }

  const existing = await db
    .select()
    .from(cartItems)
    .where(and(...whereConditions))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(cartItems)
      .set({ quantity: existing[0].quantity + item.quantity })
      .where(eq(cartItems.id, existing[0].id));
    return existing[0].id;
  } else {
    const result = await db.insert(cartItems).values(item);
    return result;
  }
}

export async function updateCartItemQuantity(id: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (quantity <= 0) {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  } else {
    await db
      .update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, id));
  }
}

export async function removeFromCart(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(cartItems).where(eq(cartItems.id, id));
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// ============================================================================
// ORDERS
// ============================================================================

export async function createOrder(order: InsertOrder) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(orders).values(order);
  return result;
}

export async function getOrdersByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt));
}

export async function getOrderById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.id, id))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function getOrderByNumber(orderNumber: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, orderNumber))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function updateOrderStatus(
  id: number,
  status: string,
  additionalData?: Record<string, any>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: any = { status, ...additionalData };

  await db
    .update(orders)
    .set(updateData)
    .where(eq(orders.id, id));
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(orders)
    .orderBy(desc(orders.createdAt));
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

export async function createNotification(notification: InsertNotification) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(notifications).values(notification);
  return result;
}

export async function getNotificationsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt));
}

export async function markNotificationAsRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(notifications)
    .set({ isRead: true, readAt: new Date() })
    .where(eq(notifications.id, id));
}

export async function markAllNotificationsAsRead(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(notifications)
    .set({ isRead: true, readAt: new Date() })
    .where(and(
      eq(notifications.userId, userId),
      eq(notifications.isRead, false)
    ));
}
