import { drizzle } from "drizzle-orm/mysql2";
import { ingredients } from "../drizzle/schema.js";
import dotenv from "dotenv";

dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

const sampleIngredients = [
  // Base Ingredients
  {
    name: "Shea Butter",
    category: "base",
    description: "Rich moisturizing base with vitamins A and E",
    defaultPercentage: "30.0",
    safeMinPercentage: "5.0",
    safeMaxPercentage: "50.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Jojoba Oil",
    category: "base",
    description: "Lightweight hydration similar to skin's natural oils",
    defaultPercentage: "25.0",
    safeMinPercentage: "5.0",
    safeMaxPercentage: "40.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Coconut Oil",
    category: "base",
    description: "Deep moisturizing with antimicrobial properties",
    defaultPercentage: "20.0",
    safeMinPercentage: "5.0",
    safeMaxPercentage: "40.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Glycerin",
    category: "base",
    description: "Humectant that attracts moisture to skin",
    defaultPercentage: "15.0",
    safeMinPercentage: "3.0",
    safeMaxPercentage: "30.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  
  // Active Ingredients
  {
    name: "Rose Extract",
    category: "active",
    description: "Antioxidant and soothing properties for sensitive skin",
    defaultPercentage: "15.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "20.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Green Tea Extract",
    category: "active",
    description: "Protective antioxidant with anti-aging benefits",
    defaultPercentage: "12.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "15.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Vitamin E (Tocopherol)",
    category: "active",
    description: "Powerful antioxidant for skin protection",
    defaultPercentage: "8.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Hyaluronic Acid",
    category: "active",
    description: "Intense hydration and plumping effect",
    defaultPercentage: "5.0",
    safeMinPercentage: "0.1",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Niacinamide (Vitamin B3)",
    category: "active",
    description: "Brightening and pore-minimizing properties",
    defaultPercentage: "5.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  
  // Texture Ingredients
  {
    name: "Silk Powder",
    category: "texture",
    description: "Silky smooth finish and soft touch",
    defaultPercentage: "5.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Natural Mica",
    category: "texture",
    description: "Subtle shimmer and light-reflecting properties",
    defaultPercentage: "5.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "8.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Kaolin Clay",
    category: "texture",
    description: "Gentle exfoliation and oil absorption",
    defaultPercentage: "10.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "20.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  
  // Preservatives
  {
    name: "Phenoxyethanol",
    category: "preservative",
    description: "Broad-spectrum preservative, widely accepted",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "1.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Vitamin E (as preservative)",
    category: "preservative",
    description: "Natural antioxidant preservative",
    defaultPercentage: "0.5",
    safeMinPercentage: "0.1",
    safeMaxPercentage: "1.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  
  // Fragrances
  {
    name: "Rose Essential Oil",
    category: "fragrance",
    description: "Elegant floral scent, calming",
    defaultPercentage: "2.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "3.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Lavender Essential Oil",
    category: "fragrance",
    description: "Relaxing herbal scent with aromatherapy benefits",
    defaultPercentage: "2.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "3.0",
    isCosmeticGrade: true,
    isActive: true,
  },
  {
    name: "Citrus Blend",
    category: "fragrance",
    description: "Fresh, energizing citrus notes",
    defaultPercentage: "2.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "3.0",
    isCosmeticGrade: true,
    isActive: true,
  },
];

async function seed() {
  try {
    console.log("🌱 Seeding ingredients...");
    
    for (const ingredient of sampleIngredients) {
      await db.insert(ingredients).values(ingredient);
      console.log(`✓ Added: ${ingredient.name}`);
    }
    
    console.log("\n✅ Seeding completed successfully!");
    console.log(`📊 Total ingredients added: ${sampleIngredients.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
