import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation & Common
      "home": "Home",
      "about": "About Us",
      "services": "Services",
      "facilities": "Facilities",
      "products": "Products",
      "contact": "Contact",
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
      
      // About Page
      "about.title": "About Us",
      "about.subtitle": "Leading the pharmaceutical cosmetics industry with Omani heritage and global standards",
      "about.overview.title": "Who We Are",
      "about.overview.p1": "Innovation Space Industry is a pioneering pharmaceutical cosmetics manufacturing company based in Oman. We specialize in creating high-quality, medically-approved cosmetic products that combine traditional Omani natural ingredients with modern pharmaceutical science.",
      "about.overview.p2": "Our state-of-the-art facility produces therapeutic soaps, medical lotions, shower gels, and body scrubs specifically designed for various skin conditions including eczema, psoriasis, and sensitive skin. All our products are licensed by the Ministry of Health and comply with international pharmaceutical standards.",
      "about.overview.p3": "We serve three distinct markets: B2B clients seeking custom formulations, B2C consumers looking for premium pharmaceutical cosmetics, and contract manufacturing partners requiring reliable production capabilities.",
      "about.vision.title": "Our Vision",
      "about.vision.content": "To become the leading pharmaceutical cosmetics manufacturer in the Middle East, recognized globally for our innovative formulations that blend Omani natural heritage with cutting-edge pharmaceutical science.",
      "about.mission.title": "Our Mission",
      "about.mission.content": "To provide safe, effective, and high-quality pharmaceutical cosmetic products that improve skin health and well-being, while preserving and promoting Oman's rich natural heritage through sustainable sourcing and manufacturing practices.",
      "about.values.title": "Our Core Values",
      "about.values.quality.title": "Quality Excellence",
      "about.values.quality.desc": "Uncompromising commitment to pharmaceutical-grade quality in every product",
      "about.values.innovation.title": "Innovation",
      "about.values.innovation.desc": "Continuous research and development to create breakthrough formulations",
      "about.values.sustainability.title": "Sustainability",
      "about.values.sustainability.desc": "Responsible sourcing and eco-friendly manufacturing processes",
      "about.values.customer.title": "Customer Focus",
      "about.values.customer.desc": "Dedicated to exceeding customer expectations with personalized solutions",
      "about.expertise.title": "Our Expertise",
      "about.expertise.ingredients": "Pharmaceutical Ingredients",
      "about.expertise.fragrances": "Omani Natural Fragrances",
      "about.expertise.countries": "Countries Compliance",
      "about.expertise.compliance.title": "Regulatory Compliance",
      "about.expertise.compliance.desc": "We maintain compliance with health ministry regulations across 17+ countries, ensuring our products meet the highest international standards for safety, efficacy, and quality.",
      "about.heritage.title": "Omani Natural Heritage",
      "about.heritage.content": "We are proud to incorporate Oman's finest natural ingredients into our pharmaceutical formulations. These treasured ingredients have been used for centuries and are now validated by modern science.",
    }
  },
  ar: {
    translation: {
      // Navigation & Common
      "home": "الرئيسية",
      "about": "من نحن",
      "services": "الخدمات",
      "facilities": "المرافق",
      "products": "المنتجات",
      "contact": "اتصل بنا",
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
      
      // About Page
      "about.title": "من نحن",
      "about.subtitle": "نقود صناعة مستحضرات التجميل الصيدلانية بتراث عماني ومعايير عالمية",
      "about.overview.title": "من نحن",
      "about.overview.p1": "صناعة الفضاء للابتكار هي شركة رائدة في تصنيع مستحضرات التجميل الصيدلانية مقرها في عمان. نحن متخصصون في إنتاج منتجات تجميلية عالية الجودة ومعتمدة طبياً تجمع بين المكونات الطبيعية العمانية التقليدية والعلوم الصيدلانية الحديثة.",
      "about.overview.p2": "ينتج مصنعنا الحديث صابون علاجي، لوشن طبي، جل استحمام، ومقشرات جسم مصممة خصيصاً لمختلف حالات البشرة بما في ذلك الأكزيما، الصدفية، والبشرة الحساسة. جميع منتجاتنا مرخصة من وزارة الصحة وتتوافق مع المعايير الصيدلانية الدولية.",
      "about.overview.p3": "نخدم ثلاثة أسواق متميزة: عملاء B2B الباحثين عن تركيبات مخصصة، مستهلكي B2C الباحثين عن مستحضرات تجميل صيدلانية متميزة، وشركاء التصنيع التعاقدي الذين يحتاجون إلى قدرات إنتاج موثوقة.",
      "about.vision.title": "رؤيتنا",
      "about.vision.content": "أن نصبح الشركة الرائدة في تصنيع مستحضرات التجميل الصيدلانية في الشرق الأوسط، ومعترف بها عالمياً لتركيباتنا المبتكرة التي تمزج التراث الطبيعي العماني مع العلوم الصيدلانية المتطورة.",
      "about.mission.title": "مهمتنا",
      "about.mission.content": "توفير منتجات تجميل صيدلانية آمنة وفعالة وعالية الجودة تحسن صحة البشرة والرفاهية، مع الحفاظ على التراث الطبيعي الغني لعمان وتعزيزه من خلال ممارسات التوريد والتصنيع المستدامة.",
      "about.values.title": "قيمنا الأساسية",
      "about.values.quality.title": "التميز في الجودة",
      "about.values.quality.desc": "التزام لا هوادة فيه بالجودة الصيدلانية في كل منتج",
      "about.values.innovation.title": "الابتكار",
      "about.values.innovation.desc": "البحث والتطوير المستمر لإنشاء تركيبات رائدة",
      "about.values.sustainability.title": "الاستدامة",
      "about.values.sustainability.desc": "التوريد المسؤول وعمليات التصنيع الصديقة للبيئة",
      "about.values.customer.title": "التركيز على العملاء",
      "about.values.customer.desc": "ملتزمون بتجاوز توقعات العملاء بحلول شخصية",
      "about.expertise.title": "خبرتنا",
      "about.expertise.ingredients": "مكونات صيدلانية",
      "about.expertise.fragrances": "عطور عمانية طبيعية",
      "about.expertise.countries": "امتثال دولي",
      "about.expertise.compliance.title": "الامتثال التنظيمي",
      "about.expertise.compliance.desc": "نحافظ على الامتثال للوائح وزارة الصحة في أكثر من 17 دولة، مما يضمن أن منتجاتنا تلبي أعلى المعايير الدولية للسلامة والفعالية والجودة.",
      "about.heritage.title": "التراث الطبيعي العماني",
      "about.heritage.content": "نفخر بدمج أفضل المكونات الطبيعية العمانية في تركيباتنا الصيدلانية. هذه المكونات الثمينة استخدمت لقرون وهي الآن مدعومة بالعلم الحديث.",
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
