import { drizzle } from "drizzle-orm/mysql2";
import { ingredients } from "../drizzle/schema.js";
import dotenv from "dotenv";

dotenv.config();

const db = drizzle(process.env.DATABASE_URL);

const pharmaceuticalIngredients = [
  // ============================================================================
  // OMANI NATURAL FRAGRANCES
  // ============================================================================
  {
    name: "Omani Saffron (الزعفران العماني)",
    category: "omani_natural",
    description: "Premium Omani saffron with rich, luxurious aroma and therapeutic properties",
    defaultPercentage: "0.5",
    safeMinPercentage: "0.1",
    safeMaxPercentage: "2.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isOmaniOrigin: true,
    isActive: true,
  },
  {
    name: "Omani Frankincense / اللبان العماني (Boswellia Sacra)",
    category: "omani_natural",
    description: "Authentic Omani frankincense with anti-inflammatory and healing properties",
    defaultPercentage: "2.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "protective"],
    isOmaniOrigin: true,
    isActive: true,
  },
  {
    name: "Rosemary / إكليل الجبل (Rosmarinus Officinalis)",
    category: "omani_natural",
    description: "Natural rosemary with stimulating and antioxidant properties",
    defaultPercentage: "1.5",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "3.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isOmaniOrigin: true,
    isActive: true,
  },
  {
    name: "Omani Rose (الورد العماني)",
    category: "omani_natural",
    description: "Delicate Omani rose with soothing and moisturizing benefits",
    defaultPercentage: "2.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "4.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["cosmetic", "protective"],
    isOmaniOrigin: true,
    isActive: true,
  },
  {
    name: "Omani Oud / العود العماني (Agarwood)",
    category: "omani_natural",
    description: "Precious Omani oud with deep, woody aroma and calming properties",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.3",
    safeMaxPercentage: "2.5",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: false,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isOmaniOrigin: true,
    isActive: true,
  },
  {
    name: "Omani Musk / المسك العماني",
    category: "omani_natural",
    description: "Natural Omani musk with long-lasting, elegant fragrance",
    defaultPercentage: "0.8",
    safeMinPercentage: "0.2",
    safeMaxPercentage: "2.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: false,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isOmaniOrigin: true,
    isActive: true,
  },

  // ============================================================================
  // VITAMINS (Nutraceuticals)
  // ============================================================================
  {
    name: "Vitamin A (Retinol)",
    category: "vitamin",
    description: "Essential for skin cell renewal and anti-aging benefits",
    defaultPercentage: "0.5",
    safeMinPercentage: "0.1",
    safeMaxPercentage: "1.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isActive: true,
  },
  {
    name: "Vitamin B3 (Niacinamide)",
    category: "vitamin",
    description: "Brightening and pore-minimizing properties, reduces inflammation",
    defaultPercentage: "5.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isActive: true,
  },
  {
    name: "Vitamin B5 (Panthenol)",
    category: "vitamin",
    description: "Deep hydration and skin barrier repair",
    defaultPercentage: "3.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "protective"],
    isActive: true,
  },
  {
    name: "Vitamin C (Ascorbic Acid)",
    category: "vitamin",
    description: "Powerful antioxidant for brightening and collagen synthesis",
    defaultPercentage: "5.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "15.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isActive: true,
  },
  {
    name: "Vitamin D3 (Cholecalciferol)",
    category: "vitamin",
    description: "Supports skin health and immune function",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "2.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic"],
    isActive: true,
  },
  {
    name: "Vitamin E (Tocopherol)",
    category: "vitamin",
    description: "Antioxidant protection and skin moisturization",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "protective"],
    isActive: true,
  },
  {
    name: "Vitamin K",
    category: "vitamin",
    description: "Reduces dark circles and supports wound healing",
    defaultPercentage: "0.5",
    safeMinPercentage: "0.1",
    safeMaxPercentage: "1.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic"],
    isActive: true,
  },

  // ============================================================================
  // MINERALS
  // ============================================================================
  {
    name: "Zinc Oxide",
    category: "mineral",
    description: "UV protection and anti-inflammatory properties",
    defaultPercentage: "5.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "25.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "protective"],
    isActive: true,
  },
  {
    name: "Magnesium Sulfate (Epsom Salt)",
    category: "mineral",
    description: "Muscle relaxation and detoxification",
    defaultPercentage: "10.0",
    safeMinPercentage: "5.0",
    safeMaxPercentage: "30.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic"],
    isActive: true,
  },
  {
    name: "Calcium Carbonate",
    category: "mineral",
    description: "Gentle exfoliation and skin conditioning",
    defaultPercentage: "5.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "15.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isActive: true,
  },
  {
    name: "Iron Oxide (Pigment)",
    category: "mineral",
    description: "Natural colorant safe for cosmetic use",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.1",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: false,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isActive: true,
  },

  // ============================================================================
  // NUTRACEUTICALS (Amino Acids & Antioxidants)
  // ============================================================================
  {
    name: "Hyaluronic Acid",
    category: "nutraceutical",
    description: "Intense hydration and plumping effect",
    defaultPercentage: "2.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isActive: true,
  },
  {
    name: "Coenzyme Q10 (Ubiquinone)",
    category: "nutraceutical",
    description: "Powerful antioxidant for anti-aging",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "3.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "cosmetic"],
    isActive: true,
  },
  {
    name: "Alpha Lipoic Acid",
    category: "nutraceutical",
    description: "Universal antioxidant for skin protection",
    defaultPercentage: "1.0",
    safeMinPercentage: "0.5",
    safeMaxPercentage: "2.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["therapeutic"],
    isActive: true,
  },
  {
    name: "Omega-3 Fatty Acids",
    category: "nutraceutical",
    description: "Anti-inflammatory and skin barrier support",
    defaultPercentage: "2.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "protective"],
    isActive: true,
  },
  {
    name: "Omega-6 Fatty Acids",
    category: "nutraceutical",
    description: "Moisturizing and skin repair properties",
    defaultPercentage: "2.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "5.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["therapeutic", "protective"],
    isActive: true,
  },

  // ============================================================================
  // EXFOLIANTS (Beads/Pellets)
  // ============================================================================
  {
    name: "Jojoba Beads (Biodegradable)",
    category: "exfoliant",
    description: "Gentle, eco-friendly exfoliating beads for all skin types",
    defaultPercentage: "5.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["children", "adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isActive: true,
  },
  {
    name: "Bamboo Powder",
    category: "exfoliant",
    description: "Natural exfoliant with silica for skin smoothing",
    defaultPercentage: "3.0",
    safeMinPercentage: "1.0",
    safeMaxPercentage: "8.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isActive: true,
  },
  {
    name: "Pumice Powder (Fine)",
    category: "exfoliant",
    description: "Volcanic mineral for deep exfoliation",
    defaultPercentage: "5.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "12.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: false,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isActive: true,
  },
  {
    name: "Apricot Seed Powder",
    category: "exfoliant",
    description: "Natural fruit-based exfoliant",
    defaultPercentage: "4.0",
    safeMinPercentage: "2.0",
    safeMaxPercentage: "10.0",
    isCosmeticGrade: true,
    isPharmaceuticalGrade: true,
    ageGroups: ["adults", "elderly"],
    therapeuticPurpose: ["cosmetic"],
    isActive: true,
  },
];

async function seed() {
  try {
    console.log("🌱 Seeding pharmaceutical ingredients...\n");
    
    let omaniCount = 0;
    let vitaminCount = 0;
    let mineralCount = 0;
    let nutraceuticalCount = 0;
    let exfoliantCount = 0;
    
    for (const ingredient of pharmaceuticalIngredients) {
      await db.insert(ingredients).values(ingredient);
      console.log(`✓ Added: ${ingredient.name}`);
      
      if (ingredient.category === "omani_natural") omaniCount++;
      else if (ingredient.category === "vitamin") vitaminCount++;
      else if (ingredient.category === "mineral") mineralCount++;
      else if (ingredient.category === "nutraceutical") nutraceuticalCount++;
      else if (ingredient.category === "exfoliant") exfoliantCount++;
    }
    
    console.log("\n✅ Pharmaceutical seeding completed successfully!");
    console.log(`\n📊 Summary:`);
    console.log(`   Omani Natural Ingredients: ${omaniCount}`);
    console.log(`   Vitamins: ${vitaminCount}`);
    console.log(`   Minerals: ${mineralCount}`);
    console.log(`   Nutraceuticals: ${nutraceuticalCount}`);
    console.log(`   Exfoliants: ${exfoliantCount}`);
    console.log(`   Total: ${pharmaceuticalIngredients.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
