import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation & Common
      "home": "Home",
      "login": "Login",
      "logout": "Logout",
      "register": "Register",
      "save": "Save",
      "cancel": "Cancel",
      "submit": "Submit",
      "back": "Back",
      "next": "Next",
      "loading": "Loading...",
      "error": "Error",
      "success": "Success",
      
      // Company
      "companyName": "Innovation Space Industry",
      "tagline": "Pharmaceutical Cosmetics Manufacturing",
      
      // Home Page
      "hero.title": "Create Your Perfect Formula",
      "hero.subtitle": "Customize every aspect of your pharmaceutical cosmetic product. Choose ingredients, select perfumes, and adjust intensities to create your signature blend.",
      "features.title": "Why Choose Custom Formulas",
      "features.premium": "Premium Ingredients",
      "features.premium.desc": "Handpicked natural ingredients for optimal results",
      "features.personalized": "Personalized Blends",
      "features.personalized.desc": "Create formulas tailored to your unique needs",
      "features.signature": "Signature Scents",
      "features.signature.desc": "Choose from luxury Omani fragrances or go unscented",
      
      // B2B Portal
      "b2b.title": "B2B Portal",
      "b2b.register": "Register Business Account",
      "b2b.formulations": "My Formulations",
      "b2b.createFormula": "Create New Formula",
      "b2b.pharmaceuticalFormula": "Pharmaceutical Formula",
      "b2b.standardFormula": "Standard Formula",
      
      // Formulation Builder
      "formulation.name": "Formula Name",
      "formulation.productType": "Product Type",
      "formulation.ageGroup": "Age Group",
      "formulation.therapeuticPurpose": "Therapeutic Purpose",
      "formulation.ingredients": "Ingredients",
      "formulation.fragrance": "Fragrance",
      "formulation.targetCountry": "Target Country",
      "formulation.phLevel": "pH Level",
      "formulation.healthLicense": "Health License Status",
      
      // Age Groups
      "age.children": "Children",
      "age.adults": "Adults",
      "age.elderly": "Elderly",
      "age.allAges": "All Ages",
      
      // Therapeutic Purposes
      "therapeutic.therapeutic": "Therapeutic",
      "therapeutic.cosmetic": "Cosmetic",
      "therapeutic.protective": "Protective",
      
      // Product Types
      "product.therapeuticSoap": "Therapeutic Soap",
      "product.medicalLotion": "Medical Lotion",
      "product.exfoliatingBeads": "Exfoliating Beads",
      "product.bodyScrub": "Body Scrub",
      "product.showerGel": "Shower Gel",
      "product.shampoo": "Shampoo",
      "product.conditioner": "Conditioner",
      
      // Ingredient Categories
      "category.base": "Base Ingredients",
      "category.active": "Active Ingredients",
      "category.texture": "Texture Enhancers",
      "category.fragrance": "Fragrances",
      "category.vitamin": "Vitamins",
      "category.mineral": "Minerals",
      "category.nutraceutical": "Nutraceuticals",
      "category.exfoliant": "Exfoliants",
      
      // Omani Ingredients
      "omani.saffron": "Omani Saffron",
      "omani.frankincense": "Omani Frankincense",
      "omani.rose": "Omani Rose",
      "omani.oud": "Omani Oud",
      "omani.musk": "Omani Musk",
      "omani.rosemary": "Rosemary",
    }
  },
  ar: {
    translation: {
      // Navigation & Common
      "home": "الرئيسية",
      "login": "تسجيل الدخول",
      "logout": "تسجيل الخروج",
      "register": "التسجيل",
      "save": "حفظ",
      "cancel": "إلغاء",
      "submit": "إرسال",
      "back": "رجوع",
      "next": "التالي",
      "loading": "جاري التحميل...",
      "error": "خطأ",
      "success": "نجح",
      
      // Company
      "companyName": "صناعة الفضاء للابتكار",
      "tagline": "تصنيع المستحضرات الصيدلانية التجميلية",
      
      // Home Page
      "hero.title": "أنشئ تركيبتك المثالية",
      "hero.subtitle": "خصص كل جانب من جوانب منتجك التجميلي الصيدلاني. اختر المكونات، واختر العطور، واضبط الكثافة لإنشاء مزيجك المميز.",
      "features.title": "لماذا تختار التركيبات المخصصة",
      "features.premium": "مكونات متميزة",
      "features.premium.desc": "مكونات طبيعية مختارة بعناية للحصول على أفضل النتائج",
      "features.personalized": "مزيج شخصي",
      "features.personalized.desc": "أنشئ تركيبات مصممة خصيصاً لاحتياجاتك الفريدة",
      "features.signature": "عطور مميزة",
      "features.signature.desc": "اختر من العطور العمانية الفاخرة أو بدون عطر",
      
      // B2B Portal
      "b2b.title": "بوابة الأعمال",
      "b2b.register": "تسجيل حساب تجاري",
      "b2b.formulations": "تركيباتي",
      "b2b.createFormula": "إنشاء تركيبة جديدة",
      "b2b.pharmaceuticalFormula": "تركيبة صيدلانية",
      "b2b.standardFormula": "تركيبة قياسية",
      
      // Formulation Builder
      "formulation.name": "اسم التركيبة",
      "formulation.productType": "نوع المنتج",
      "formulation.ageGroup": "الفئة العمرية",
      "formulation.therapeuticPurpose": "الغرض العلاجي",
      "formulation.ingredients": "المكونات",
      "formulation.fragrance": "العطر",
      "formulation.targetCountry": "البلد المستهدف",
      "formulation.phLevel": "مستوى الحموضة",
      "formulation.healthLicense": "حالة الترخيص الصحي",
      
      // Age Groups
      "age.children": "الأطفال",
      "age.adults": "البالغون",
      "age.elderly": "كبار السن",
      "age.allAges": "جميع الأعمار",
      
      // Therapeutic Purposes
      "therapeutic.therapeutic": "علاجي",
      "therapeutic.cosmetic": "تجميلي",
      "therapeutic.protective": "وقائي",
      
      // Product Types
      "product.therapeuticSoap": "صابون علاجي",
      "product.medicalLotion": "لوشن طبي",
      "product.exfoliatingBeads": "حبيبات التقشير",
      "product.bodyScrub": "مقشر الجسم",
      "product.showerGel": "جل الاستحمام",
      "product.shampoo": "شامبو",
      "product.conditioner": "بلسم",
      
      // Ingredient Categories
      "category.base": "المكونات الأساسية",
      "category.active": "المكونات النشطة",
      "category.texture": "محسنات الملمس",
      "category.fragrance": "العطور",
      "category.vitamin": "الفيتامينات",
      "category.mineral": "المعادن",
      "category.nutraceutical": "المكملات الغذائية",
      "category.exfoliant": "مواد التقشير",
      
      // Omani Ingredients
      "omani.saffron": "الزعفران العماني",
      "omani.frankincense": "اللبان العماني",
      "omani.rose": "الورد العماني",
      "omani.oud": "العود العماني",
      "omani.musk": "المسك العماني",
      "omani.rosemary": "إكليل الجبل",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

export default i18n;
