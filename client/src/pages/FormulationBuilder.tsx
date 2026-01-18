import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle2, Beaker, Droplet, Wind, Save, Download, Sparkles, ShieldCheck, Wand2 } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Formulation Builder - Comprehensive pharmaceutical cosmetic formula creator
 * With ingredient filtering by product type and ready-made formula templates
 */

interface Ingredient {
  id: string;
  name: string;
  nameAr: string;
  category: 'base' | 'active' | 'vitamin' | 'mineral' | 'pharmaceutical' | 'exfoliant' | 'clay' | 'surfactant';
  percentage: number;
  description: string;
  descriptionAr: string;
  isCustom?: boolean;
  // Product type compatibility
  productTypes: string[];
}

interface Fragrance {
  id: string;
  name: string;
  nameAr: string;
  notes: string;
  notesAr: string;
  intensity: number;
  isOmani?: boolean;
  origin?: string;
  originAr?: string;
  isCustom?: boolean;
}

interface Specification {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  isCustom?: boolean;
}

interface ProductType {
  id: string;
  name: string;
  nameAr: string;
  image: string;
  description: string;
  descriptionAr: string;
}

interface ReadyMadeFormula {
  id: string;
  name: string;
  nameAr: string;
  productType: string;
  description: string;
  descriptionAr: string;
  ingredients: { id: string; percentage: number }[];
  fragrance: string;
  specifications: string[];
}

const PRODUCT_TYPES: ProductType[] = [
  { id: 'soap', name: 'Therapeutic Soap', nameAr: 'صابون علاجي', image: '/images/products/soap.jpg', description: 'Medicated cleansing bars', descriptionAr: 'قوالب تنظيف طبية' },
  { id: 'lotion', name: 'Medical Lotion', nameAr: 'لوشن طبي', image: '/images/products/lotion.jpg', description: 'Therapeutic body care', descriptionAr: 'عناية علاجية بالجسم' },
  { id: 'shower-gel', name: 'Shower Gel', nameAr: 'جل استحمام', image: '/images/products/shower-gel.jpg', description: 'Gentle cleansing gel', descriptionAr: 'جل تنظيف لطيف' },
  { id: 'scrub', name: 'Exfoliating Scrub', nameAr: 'مقشر', image: '/images/products/scrub.jpg', description: 'Natural exfoliation', descriptionAr: 'تقشير طبيعي' },
  { id: 'shampoo', name: 'Shampoo', nameAr: 'شامبو', image: '/images/products/shampoo.jpg', description: 'Hair care formula', descriptionAr: 'تركيبة العناية بالشعر' },
  { id: 'conditioner', name: 'Conditioner', nameAr: 'بلسم', image: '/images/products/conditioner.jpg', description: 'Deep conditioning', descriptionAr: 'ترطيب عميق' },
  { id: 'detergent', name: 'Detergent', nameAr: 'منظف', image: '/images/products/detergent.jpg', description: 'Eco-friendly cleaning', descriptionAr: 'تنظيف صديق للبيئة' },
];

// Ingredients with product type compatibility
const INGREDIENTS: Ingredient[] = [
  // Base Ingredients - Most are universal
  { id: 'shea-butter', name: 'Shea Butter', nameAr: 'زبدة الشيا', category: 'base', percentage: 30, description: 'Rich moisturizing base', descriptionAr: 'قاعدة مرطبة غنية', productTypes: ['soap', 'lotion', 'scrub'] },
  { id: 'jojoba-oil', name: 'Jojoba Oil', nameAr: 'زيت الجوجوبا', category: 'base', percentage: 25, description: 'Lightweight hydration', descriptionAr: 'ترطيب خفيف', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner'] },
  { id: 'coconut-oil', name: 'Coconut Oil', nameAr: 'زيت جوز الهند', category: 'base', percentage: 20, description: 'Deep nourishment', descriptionAr: 'تغذية عميقة', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner'] },
  { id: 'argan-oil', name: 'Argan Oil', nameAr: 'زيت الأرغان', category: 'base', percentage: 20, description: 'Anti-aging properties', descriptionAr: 'خصائص مضادة للشيخوخة', productTypes: ['soap', 'lotion', 'shampoo', 'conditioner'] },
  { id: 'olive-oil', name: 'Olive Oil', nameAr: 'زيت الزيتون', category: 'base', percentage: 18, description: 'Mediterranean nourishment', descriptionAr: 'تغذية متوسطية', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub'] },
  { id: 'castor-oil', name: 'Castor Oil', nameAr: 'زيت الخروع', category: 'base', percentage: 15, description: 'Cleansing & conditioning', descriptionAr: 'تنظيف وترطيب', productTypes: ['soap', 'shampoo', 'conditioner'] },
  { id: 'glycerin', name: 'Glycerin', nameAr: 'الجليسرين', category: 'base', percentage: 10, description: 'Humectant moisturizer', descriptionAr: 'مرطب مرطب', productTypes: ['soap', 'lotion', 'shower-gel', 'shampoo', 'conditioner', 'detergent'] },
  { id: 'other-base', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'base', percentage: 10, description: 'Custom base ingredient', descriptionAr: 'مكون قاعدة مخصص', isCustom: true, productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner', 'detergent'] },
  
  // Active Ingredients
  { id: 'rose-extract', name: 'Rose Extract', nameAr: 'مستخلص الورد', category: 'active', percentage: 15, description: 'Antioxidant & soothing', descriptionAr: 'مضاد أكسدة ومهدئ', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub'] },
  { id: 'green-tea', name: 'Green Tea Extract', nameAr: 'مستخلص الشاي الأخضر', category: 'active', percentage: 12, description: 'Protective & refreshing', descriptionAr: 'حماية وانتعاش', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo'] },
  { id: 'aloe-vera', name: 'Aloe Vera', nameAr: 'الصبار', category: 'active', percentage: 10, description: 'Healing & calming', descriptionAr: 'شفاء وتهدئة', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner'] },
  { id: 'chamomile', name: 'Chamomile Extract', nameAr: 'مستخلص البابونج', category: 'active', percentage: 10, description: 'Soothing & anti-inflammatory', descriptionAr: 'مهدئ ومضاد للالتهابات', productTypes: ['soap', 'lotion', 'shower-gel', 'shampoo'] },
  { id: 'hyaluronic-acid', name: 'Hyaluronic Acid', nameAr: 'حمض الهيالورونيك', category: 'active', percentage: 8, description: 'Deep hydration', descriptionAr: 'ترطيب عميق', productTypes: ['lotion', 'shower-gel'] },
  { id: 'niacinamide', name: 'Niacinamide', nameAr: 'نياسيناميد', category: 'active', percentage: 8, description: 'Brightening & pore refining', descriptionAr: 'تفتيح وتنقية المسام', productTypes: ['soap', 'lotion'] },
  { id: 'keratin', name: 'Keratin', nameAr: 'كيراتين', category: 'active', percentage: 10, description: 'Hair strengthening', descriptionAr: 'تقوية الشعر', productTypes: ['shampoo', 'conditioner'] },
  { id: 'biotin', name: 'Biotin', nameAr: 'بيوتين', category: 'active', percentage: 5, description: 'Hair growth support', descriptionAr: 'دعم نمو الشعر', productTypes: ['shampoo', 'conditioner'] },
  { id: 'other-active', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'active', percentage: 10, description: 'Custom active ingredient', descriptionAr: 'مكون نشط مخصص', isCustom: true, productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner', 'detergent'] },
  
  // Vitamins
  { id: 'vitamin-a', name: 'Vitamin A', nameAr: 'فيتامين A', category: 'vitamin', percentage: 7, description: 'Skin renewal', descriptionAr: 'تجديد البشرة', productTypes: ['soap', 'lotion', 'shower-gel'] },
  { id: 'vitamin-b3', name: 'Vitamin B3 (Niacin)', nameAr: 'فيتامين B3', category: 'vitamin', percentage: 6, description: 'Barrier support', descriptionAr: 'دعم الحاجز', productTypes: ['soap', 'lotion', 'shower-gel'] },
  { id: 'vitamin-b5', name: 'Vitamin B5 (Panthenol)', nameAr: 'فيتامين B5', category: 'vitamin', percentage: 6, description: 'Hydration boost', descriptionAr: 'تعزيز الترطيب', productTypes: ['soap', 'lotion', 'shower-gel', 'shampoo', 'conditioner'] },
  { id: 'vitamin-c', name: 'Vitamin C', nameAr: 'فيتامين C', category: 'vitamin', percentage: 7, description: 'Brightening', descriptionAr: 'تفتيح', productTypes: ['soap', 'lotion', 'shower-gel'] },
  { id: 'vitamin-e', name: 'Vitamin E', nameAr: 'فيتامين E', category: 'vitamin', percentage: 8, description: 'Antioxidant protection', descriptionAr: 'حماية مضادة للأكسدة', productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner'] },
  { id: 'other-vitamin', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'vitamin', percentage: 5, description: 'Custom vitamin', descriptionAr: 'فيتامين مخصص', isCustom: true, productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner', 'detergent'] },
  
  // Minerals
  { id: 'zinc-oxide', name: 'Zinc Oxide', nameAr: 'أكسيد الزنك', category: 'mineral', percentage: 5, description: 'UV protection', descriptionAr: 'حماية من الأشعة فوق البنفسجية', productTypes: ['soap', 'lotion'] },
  { id: 'magnesium', name: 'Magnesium', nameAr: 'المغنيسيوم', category: 'mineral', percentage: 4, description: 'Skin repair', descriptionAr: 'إصلاح البشرة', productTypes: ['soap', 'lotion', 'shower-gel'] },
  { id: 'selenium', name: 'Selenium', nameAr: 'السيلينيوم', category: 'mineral', percentage: 3, description: 'Antioxidant mineral', descriptionAr: 'معدن مضاد للأكسدة', productTypes: ['soap', 'lotion', 'shampoo'] },
  { id: 'other-mineral', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'mineral', percentage: 3, description: 'Custom mineral', descriptionAr: 'معدن مخصص', isCustom: true, productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner', 'detergent'] },
  
  // Pharmaceutical Grade
  { id: 'salicylic-acid', name: 'Salicylic Acid', nameAr: 'حمض الساليسيليك', category: 'pharmaceutical', percentage: 2, description: 'Acne treatment', descriptionAr: 'علاج حب الشباب', productTypes: ['soap', 'lotion', 'shower-gel', 'shampoo'] },
  { id: 'glycolic-acid', name: 'Glycolic Acid', nameAr: 'حمض الجليكوليك', category: 'pharmaceutical', percentage: 5, description: 'Chemical exfoliation', descriptionAr: 'تقشير كيميائي', productTypes: ['soap', 'lotion', 'scrub'] },
  { id: 'lactic-acid', name: 'Lactic Acid', nameAr: 'حمض اللاكتيك', category: 'pharmaceutical', percentage: 4, description: 'Gentle exfoliation', descriptionAr: 'تقشير لطيف', productTypes: ['soap', 'lotion', 'scrub'] },
  { id: 'ceramides', name: 'Ceramides', nameAr: 'سيراميد', category: 'pharmaceutical', percentage: 6, description: 'Barrier repair', descriptionAr: 'إصلاح الحاجز', productTypes: ['soap', 'lotion', 'shower-gel', 'shampoo', 'conditioner'] },
  { id: 'collagen', name: 'Hydrolyzed Collagen', nameAr: 'كولاجين محلل', category: 'pharmaceutical', percentage: 7, description: 'Firmness & elasticity', descriptionAr: 'صلابة ومرونة', productTypes: ['soap', 'lotion', 'shower-gel'] },
  { id: 'other-pharma', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'pharmaceutical', percentage: 5, description: 'Custom pharmaceutical ingredient', descriptionAr: 'مكون صيدلاني مخصص', isCustom: true, productTypes: ['soap', 'lotion', 'shower-gel', 'scrub', 'shampoo', 'conditioner', 'detergent'] },
  
  // Natural Exfoliating Beads - Scrub specific
  { id: 'jojoba-beads', name: 'Jojoba Beads', nameAr: 'حبيبات الجوجوبا', category: 'exfoliant', percentage: 5, description: 'Biodegradable, gentle, round beads', descriptionAr: 'قابلة للتحلل، لطيفة، حبيبات مستديرة', productTypes: ['scrub', 'soap'] },
  { id: 'rice-powder', name: 'Rice Powder', nameAr: 'مسحوق الأرز', category: 'exfoliant', percentage: 4, description: 'Gentle for sensitive skin', descriptionAr: 'لطيف للبشرة الحساسة', productTypes: ['scrub', 'soap'] },
  { id: 'oatmeal-powder', name: 'Colloidal Oatmeal', nameAr: 'مسحوق الشوفان', category: 'exfoliant', percentage: 5, description: 'Soothing & exfoliating', descriptionAr: 'مهدئ ومقشر', productTypes: ['scrub', 'soap'] },
  { id: 'sugar-scrub', name: 'Sugar Crystals', nameAr: 'بلورات السكر', category: 'exfoliant', percentage: 10, description: 'Natural, dissolves easily', descriptionAr: 'طبيعي، يذوب بسهولة', productTypes: ['scrub'] },
  { id: 'salt-scrub', name: 'Sea Salt Crystals', nameAr: 'بلورات ملح البحر', category: 'exfoliant', percentage: 10, description: 'Mineral-rich exfoliation', descriptionAr: 'تقشير غني بالمعادن', productTypes: ['scrub'] },
  { id: 'coffee-grounds', name: 'Coffee Grounds', nameAr: 'مسحوق القهوة', category: 'exfoliant', percentage: 6, description: 'Energizing, antioxidant', descriptionAr: 'منشط، مضاد أكسدة', productTypes: ['scrub'] },
  { id: 'microbeads', name: 'Polyethylene Microbeads', nameAr: 'حبيبات البولي إيثيلين الدقيقة', category: 'exfoliant', percentage: 5, description: 'Smooth exfoliating beads for deep cleansing', descriptionAr: 'حبيبات تقشير ناعمة للتنظيف العميق', productTypes: ['scrub', 'shower-gel', 'soap'] },
  { id: 'other-exfoliant', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'exfoliant', percentage: 5, description: 'Custom exfoliating ingredient', descriptionAr: 'مكون تقشير مخصص', isCustom: true, productTypes: ['scrub', 'soap'] },
  
  // Charcoal & Natural Clays
  { id: 'activated-charcoal', name: 'Activated Charcoal', nameAr: 'فحم نشط', category: 'clay', percentage: 3, description: 'Deep pore cleansing, detoxifying', descriptionAr: 'تنظيف عميق، إزالة السموم', productTypes: ['soap', 'scrub', 'shampoo'] },
  { id: 'bentonite-clay', name: 'Bentonite Clay', nameAr: 'طين البنتونيت', category: 'clay', percentage: 5, description: 'Oil absorption, deep cleansing', descriptionAr: 'امتصاص الزيوت، تنظيف عميق', productTypes: ['soap', 'scrub', 'shampoo'] },
  { id: 'kaolin-clay', name: 'Kaolin Clay (White)', nameAr: 'طين الكاولين (أبيض)', category: 'clay', percentage: 5, description: 'Gentle for sensitive skin', descriptionAr: 'لطيف للبشرة الحساسة', productTypes: ['soap', 'scrub'] },
  { id: 'dead-sea-mud', name: 'Dead Sea Mud', nameAr: 'طين البحر الميت', category: 'clay', percentage: 6, description: 'Mineral-rich, therapeutic', descriptionAr: 'غني بالمعادن، علاجي', productTypes: ['soap', 'scrub'] },
  { id: 'other-clay', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'clay', percentage: 4, description: 'Custom clay ingredient', descriptionAr: 'مكون طين مخصص', isCustom: true, productTypes: ['soap', 'scrub', 'shampoo'] },
  
  // Surfactants - For cleaning products (detergent, shampoo, shower gel)
  { id: 'sls-alternative', name: 'Sodium Coco Sulfate', nameAr: 'كبريتات جوز الهند الصوديوم', category: 'surfactant', percentage: 15, description: 'Gentle foaming agent', descriptionAr: 'عامل رغوة لطيف', productTypes: ['shampoo', 'shower-gel', 'detergent'] },
  { id: 'cocamidopropyl', name: 'Cocamidopropyl Betaine', nameAr: 'كوكاميدوبروبيل بيتين', category: 'surfactant', percentage: 10, description: 'Mild surfactant', descriptionAr: 'منظف لطيف', productTypes: ['shampoo', 'shower-gel', 'detergent'] },
  { id: 'decyl-glucoside', name: 'Decyl Glucoside', nameAr: 'ديسيل جلوكوسيد', category: 'surfactant', percentage: 12, description: 'Plant-derived cleanser', descriptionAr: 'منظف نباتي المصدر', productTypes: ['shampoo', 'shower-gel', 'detergent'] },
  { id: 'sodium-lauryl', name: 'Sodium Lauryl Sulfoacetate', nameAr: 'لوريل سلفوأسيتات الصوديوم', category: 'surfactant', percentage: 15, description: 'Eco-friendly surfactant', descriptionAr: 'منظف صديق للبيئة', productTypes: ['detergent'] },
  { id: 'enzymes', name: 'Cleaning Enzymes', nameAr: 'إنزيمات التنظيف', category: 'surfactant', percentage: 5, description: 'Stain removal enzymes', descriptionAr: 'إنزيمات إزالة البقع', productTypes: ['detergent'] },
  { id: 'citric-acid', name: 'Citric Acid', nameAr: 'حمض الستريك', category: 'surfactant', percentage: 3, description: 'Natural descaler', descriptionAr: 'مزيل طبيعي للكلس', productTypes: ['detergent'] },
  { id: 'other-surfactant', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', category: 'surfactant', percentage: 10, description: 'Custom surfactant', descriptionAr: 'منظف مخصص', isCustom: true, productTypes: ['shampoo', 'shower-gel', 'detergent'] },
];

const FRAGRANCES: Fragrance[] = [
  // Omani Fragrances (Locally Sourced - Premium Purity)
  { id: 'saffron', name: 'Omani Saffron', nameAr: 'الزعفران العماني', notes: 'Luxurious, warm', notesAr: 'فاخر، دافئ', intensity: 4, isOmani: true, origin: 'Locally sourced - Premium purity', originAr: 'محلي المصدر - نقاء فائق' },
  { id: 'frankincense', name: 'Omani Frankincense', nameAr: 'اللبان العماني', notes: 'Woody, spiritual', notesAr: 'خشبي، روحاني', intensity: 3, isOmani: true, origin: 'Locally sourced - Premium purity', originAr: 'محلي المصدر - نقاء فائق' },
  { id: 'rose', name: 'Omani Rose', nameAr: 'الورد العماني', notes: 'Floral, elegant', notesAr: 'زهري، أنيق', intensity: 3, isOmani: true, origin: 'Locally sourced - Premium purity', originAr: 'محلي المصدر - نقاء فائق' },
  { id: 'oud', name: 'Omani Oud', nameAr: 'العود العماني', notes: 'Rich, deep', notesAr: 'غني، عميق', intensity: 5, isOmani: true, origin: 'Locally sourced - Premium purity', originAr: 'محلي المصدر - نقاء فائق' },
  { id: 'musk', name: 'Omani Musk', nameAr: 'المسك العماني', notes: 'Soft, sensual', notesAr: 'ناعم، حسي', intensity: 2, isOmani: true, origin: 'Locally sourced - Premium purity', originAr: 'محلي المصدر - نقاء فائق' },
  { id: 'rosemary', name: 'Omani Rosemary', nameAr: 'إكليل الجبل العماني', notes: 'Herbal, refreshing', notesAr: 'عشبي، منعش', intensity: 3, isOmani: true, origin: 'Locally sourced - Premium purity', originAr: 'محلي المصدر - نقاء فائق' },
  
  // International Fragrances
  { id: 'lavender', name: 'French Lavender', nameAr: 'الخزامى الفرنسي', notes: 'Calming, floral', notesAr: 'مهدئ، زهري', intensity: 3, origin: 'France', originAr: 'فرنسا' },
  { id: 'jasmine', name: 'Egyptian Jasmine', nameAr: 'الياسمين المصري', notes: 'Sweet, exotic', notesAr: 'حلو، غريب', intensity: 4, origin: 'Egypt', originAr: 'مصر' },
  { id: 'sandalwood', name: 'Indian Sandalwood', nameAr: 'خشب الصندل الهندي', notes: 'Woody, warm', notesAr: 'خشبي، دافئ', intensity: 4, origin: 'India', originAr: 'الهند' },
  { id: 'vanilla', name: 'Madagascar Vanilla', nameAr: 'الفانيليا المدغشقرية', notes: 'Sweet, comforting', notesAr: 'حلو، مريح', intensity: 3, origin: 'Madagascar', originAr: 'مدغشقر' },
  { id: 'citrus', name: 'Italian Citrus', nameAr: 'الحمضيات الإيطالية', notes: 'Fresh, energizing', notesAr: 'منعش، منشط', intensity: 4, origin: 'Italy', originAr: 'إيطاليا' },
  { id: 'bergamot', name: 'Calabrian Bergamot', nameAr: 'البرغموت الكالابري', notes: 'Citrus, floral', notesAr: 'حمضي، زهري', intensity: 3, origin: 'Italy', originAr: 'إيطاليا' },
  { id: 'patchouli', name: 'Indonesian Patchouli', nameAr: 'الباتشولي الإندونيسي', notes: 'Earthy, musky', notesAr: 'ترابي، مسكي', intensity: 4, origin: 'Indonesia', originAr: 'إندونيسيا' },
  { id: 'tea-tree', name: 'Australian Tea Tree', nameAr: 'شجرة الشاي الأسترالية', notes: 'Medicinal, fresh', notesAr: 'طبي، منعش', intensity: 3, origin: 'Australia', originAr: 'أستراليا' },
  { id: 'eucalyptus', name: 'Australian Eucalyptus', nameAr: 'الأوكالبتوس الأسترالي', notes: 'Cooling, clean', notesAr: 'منعش، نظيف', intensity: 3, origin: 'Australia', originAr: 'أستراليا' },
  { id: 'mint', name: 'Moroccan Mint', nameAr: 'النعناع المغربي', notes: 'Cool, refreshing', notesAr: 'بارد، منعش', intensity: 4, origin: 'Morocco', originAr: 'المغرب' },
  { id: 'lemon', name: 'Fresh Lemon', nameAr: 'ليمون منعش', notes: 'Clean, fresh', notesAr: 'نظيف، منعش', intensity: 4, origin: 'Mediterranean', originAr: 'البحر المتوسط' },
  { id: 'unscented', name: 'Unscented', nameAr: 'بدون عطر', notes: 'Pure & natural', notesAr: 'نقي وطبيعي', intensity: 0, origin: 'N/A', originAr: 'غير متاح' },
  { id: 'other-fragrance', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', notes: 'Custom fragrance', notesAr: 'عطر مخصص', intensity: 3, origin: 'Custom', originAr: 'مخصص', isCustom: true },
];

const SPECIFICATIONS: Specification[] = [
  { id: 'baby-safe', name: 'Baby-Safe Formula', nameAr: 'تركيبة آمنة للأطفال', description: 'Gentle ingredients suitable for babies and sensitive skin', descriptionAr: 'مكونات لطيفة مناسبة للأطفال والبشرة الحساسة' },
  { id: 'sulfate-free', name: 'Sulfate-Free', nameAr: 'خالي من الكبريتات', description: 'No harsh sulfates (SLS/SLES)', descriptionAr: 'خالي من الكبريتات القاسية' },
  { id: 'paraben-free', name: 'Paraben-Free', nameAr: 'خالي من البارابين', description: 'No parabens preservatives', descriptionAr: 'خالي من مواد البارابين الحافظة' },
  { id: 'phosphate-free', name: 'Phosphate-Free', nameAr: 'خالي من الفوسفات', description: 'Environmentally friendly formula', descriptionAr: 'تركيبة صديقة للبيئة' },
  { id: 'silicone-free', name: 'Silicone-Free', nameAr: 'خالي من السيليكون', description: 'No silicones or dimethicones', descriptionAr: 'خالي من السيليكون والديميثيكون' },
  { id: 'hypoallergenic', name: 'Hypoallergenic', nameAr: 'مضاد للحساسية', description: 'Minimizes allergic reactions', descriptionAr: 'يقلل من ردود الفعل التحسسية' },
  { id: 'dermatologist-tested', name: 'Dermatologist Tested', nameAr: 'مختبر من قبل أطباء الجلد', description: 'Clinically tested for safety', descriptionAr: 'مختبر سريرياً للسلامة' },
  { id: 'vegan', name: 'Vegan', nameAr: 'نباتي', description: 'No animal-derived ingredients', descriptionAr: 'خالي من المكونات الحيوانية' },
  { id: 'cruelty-free', name: 'Cruelty-Free', nameAr: 'غير مختبر على الحيوانات', description: 'Not tested on animals', descriptionAr: 'غير مختبر على الحيوانات' },
  { id: 'organic', name: 'Organic Certified', nameAr: 'عضوي معتمد', description: 'Certified organic ingredients', descriptionAr: 'مكونات عضوية معتمدة' },
  { id: 'biodegradable', name: 'Biodegradable', nameAr: 'قابل للتحلل', description: 'Environmentally safe formula', descriptionAr: 'تركيبة آمنة بيئياً' },
  { id: 'ph-balanced', name: 'pH-Balanced', nameAr: 'متوازن الحموضة', description: 'Balanced pH for skin health', descriptionAr: 'حموضة متوازنة لصحة البشرة' },
  { id: 'lanolin-free', name: 'Lanolin-Free', nameAr: 'خالي من اللانولين', description: 'No lanolin for sensitive skin', descriptionAr: 'خالي من اللانولين للبشرة الحساسة' },
  { id: 'propylene-glycol-free', name: 'Propylene Glycol-Free', nameAr: 'خالي من بروبيلين جلايكول', description: 'No propylene glycol', descriptionAr: 'خالي من بروبيلين جلايكول' },
  { id: 'fragrance-free', name: 'Fragrance-Free', nameAr: 'خالي من العطور', description: 'No added fragrance', descriptionAr: 'خالي من العطور المضافة' },
  { id: 'colour-free', name: 'Colour-Free', nameAr: 'خالي من الألوان', description: 'No artificial colors', descriptionAr: 'خالي من الألوان الصناعية' },
  { id: 'phthalate-free', name: 'Phthalate-Free', nameAr: 'خالي من الفثالات', description: 'No phthalates', descriptionAr: 'خالي من الفثالات' },
  { id: 'gluten-free', name: 'Gluten-Free', nameAr: 'خالي من الجلوتين', description: 'No gluten ingredients', descriptionAr: 'خالي من مكونات الجلوتين' },
  { id: 'alcohol-free', name: 'Alcohol-Free', nameAr: 'خالي من الكحول', description: 'No drying alcohols', descriptionAr: 'خالي من الكحول المجففة' },
  { id: 'other-spec', name: 'Other (Specify)', nameAr: 'أخرى (حدد)', description: 'Custom specification', descriptionAr: 'مواصفة مخصصة', isCustom: true },
];

// Ready-made formula templates for each product type
const READY_MADE_FORMULAS: ReadyMadeFormula[] = [
  // Soap Templates
  {
    id: 'moisturizing-soap',
    name: 'Moisturizing Soap',
    nameAr: 'صابون مرطب',
    productType: 'soap',
    description: 'Rich, creamy soap with deep moisturizing properties',
    descriptionAr: 'صابون غني وكريمي مع خصائص ترطيب عميقة',
    ingredients: [
      { id: 'shea-butter', percentage: 25 },
      { id: 'coconut-oil', percentage: 20 },
      { id: 'olive-oil', percentage: 15 },
      { id: 'glycerin', percentage: 10 },
      { id: 'vitamin-e', percentage: 5 },
    ],
    fragrance: 'rose',
    specifications: ['paraben-free', 'sulfate-free'],
  },
  {
    id: 'acne-soap',
    name: 'Anti-Acne Soap',
    nameAr: 'صابون مضاد لحب الشباب',
    productType: 'soap',
    description: 'Therapeutic soap for acne-prone skin',
    descriptionAr: 'صابون علاجي للبشرة المعرضة لحب الشباب',
    ingredients: [
      { id: 'coconut-oil', percentage: 15 },
      { id: 'salicylic-acid', percentage: 2 },
      { id: 'green-tea', percentage: 10 },
      { id: 'activated-charcoal', percentage: 3 },
      { id: 'aloe-vera', percentage: 8 },
    ],
    fragrance: 'tea-tree',
    specifications: ['dermatologist-tested', 'paraben-free'],
  },
  
  // Lotion Templates
  {
    id: 'daily-lotion',
    name: 'Daily Moisturizing Lotion',
    nameAr: 'لوشن ترطيب يومي',
    productType: 'lotion',
    description: 'Lightweight daily moisturizer for all skin types',
    descriptionAr: 'مرطب يومي خفيف لجميع أنواع البشرة',
    ingredients: [
      { id: 'jojoba-oil', percentage: 20 },
      { id: 'shea-butter', percentage: 15 },
      { id: 'hyaluronic-acid', percentage: 5 },
      { id: 'vitamin-e', percentage: 5 },
      { id: 'aloe-vera', percentage: 10 },
    ],
    fragrance: 'lavender',
    specifications: ['hypoallergenic', 'paraben-free'],
  },
  {
    id: 'anti-aging-lotion',
    name: 'Anti-Aging Lotion',
    nameAr: 'لوشن مضاد للشيخوخة',
    productType: 'lotion',
    description: 'Premium anti-aging formula with collagen',
    descriptionAr: 'تركيبة فاخرة مضادة للشيخوخة مع الكولاجين',
    ingredients: [
      { id: 'argan-oil', percentage: 15 },
      { id: 'collagen', percentage: 7 },
      { id: 'vitamin-c', percentage: 5 },
      { id: 'hyaluronic-acid', percentage: 5 },
      { id: 'ceramides', percentage: 5 },
    ],
    fragrance: 'rose',
    specifications: ['dermatologist-tested', 'cruelty-free'],
  },
  
  // Shower Gel Templates
  {
    id: 'refreshing-shower',
    name: 'Refreshing Shower Gel',
    nameAr: 'جل استحمام منعش',
    productType: 'shower-gel',
    description: 'Energizing shower gel with natural extracts',
    descriptionAr: 'جل استحمام منشط مع مستخلصات طبيعية',
    ingredients: [
      { id: 'cocamidopropyl', percentage: 15 },
      { id: 'glycerin', percentage: 10 },
      { id: 'aloe-vera', percentage: 8 },
      { id: 'green-tea', percentage: 5 },
      { id: 'vitamin-e', percentage: 3 },
    ],
    fragrance: 'citrus',
    specifications: ['sulfate-free', 'paraben-free'],
  },
  
  // Scrub Templates
  {
    id: 'coffee-scrub',
    name: 'Energizing Coffee Scrub',
    nameAr: 'مقشر القهوة المنشط',
    productType: 'scrub',
    description: 'Invigorating body scrub with coffee grounds',
    descriptionAr: 'مقشر جسم منشط مع مسحوق القهوة',
    ingredients: [
      { id: 'coffee-grounds', percentage: 15 },
      { id: 'coconut-oil', percentage: 20 },
      { id: 'sugar-scrub', percentage: 10 },
      { id: 'vitamin-e', percentage: 3 },
      { id: 'olive-oil', percentage: 10 },
    ],
    fragrance: 'vanilla',
    specifications: ['vegan', 'cruelty-free'],
  },
  {
    id: 'dead-sea-scrub',
    name: 'Dead Sea Salt Scrub',
    nameAr: 'مقشر ملح البحر الميت',
    productType: 'scrub',
    description: 'Mineral-rich therapeutic scrub',
    descriptionAr: 'مقشر علاجي غني بالمعادن',
    ingredients: [
      { id: 'salt-scrub', percentage: 20 },
      { id: 'dead-sea-mud', percentage: 10 },
      { id: 'jojoba-oil', percentage: 15 },
      { id: 'shea-butter', percentage: 10 },
      { id: 'magnesium', percentage: 3 },
    ],
    fragrance: 'eucalyptus',
    specifications: ['organic', 'paraben-free'],
  },
  
  // Shampoo Templates
  {
    id: 'strengthening-shampoo',
    name: 'Hair Strengthening Shampoo',
    nameAr: 'شامبو تقوية الشعر',
    productType: 'shampoo',
    description: 'Keratin-enriched formula for stronger hair',
    descriptionAr: 'تركيبة غنية بالكيراتين لشعر أقوى',
    ingredients: [
      { id: 'sls-alternative', percentage: 15 },
      { id: 'keratin', percentage: 8 },
      { id: 'biotin', percentage: 3 },
      { id: 'argan-oil', percentage: 10 },
      { id: 'vitamin-b5', percentage: 5 },
    ],
    fragrance: 'rosemary',
    specifications: ['sulfate-free', 'paraben-free'],
  },
  {
    id: 'dandruff-shampoo',
    name: 'Anti-Dandruff Shampoo',
    nameAr: 'شامبو مضاد للقشرة',
    productType: 'shampoo',
    description: 'Therapeutic shampoo for dandruff control',
    descriptionAr: 'شامبو علاجي للتحكم في القشرة',
    ingredients: [
      { id: 'sls-alternative', percentage: 12 },
      { id: 'salicylic-acid', percentage: 2 },
      { id: 'selenium', percentage: 2 },
      { id: 'aloe-vera', percentage: 8 },
      { id: 'green-tea', percentage: 5 },
    ],
    fragrance: 'tea-tree',
    specifications: ['dermatologist-tested', 'paraben-free'],
  },
  
  // Conditioner Templates
  {
    id: 'deep-conditioner',
    name: 'Deep Conditioning Treatment',
    nameAr: 'علاج ترطيب عميق',
    productType: 'conditioner',
    description: 'Intensive moisture for dry, damaged hair',
    descriptionAr: 'ترطيب مكثف للشعر الجاف والتالف',
    ingredients: [
      { id: 'argan-oil', percentage: 15 },
      { id: 'coconut-oil', percentage: 15 },
      { id: 'keratin', percentage: 8 },
      { id: 'vitamin-e', percentage: 5 },
      { id: 'glycerin', percentage: 8 },
    ],
    fragrance: 'jasmine',
    specifications: ['silicone-free', 'paraben-free'],
  },
  
  // Detergent Templates
  {
    id: 'eco-detergent',
    name: 'Eco-Friendly Detergent',
    nameAr: 'منظف صديق للبيئة',
    productType: 'detergent',
    description: 'Plant-based cleaning formula',
    descriptionAr: 'تركيبة تنظيف نباتية المصدر',
    ingredients: [
      { id: 'sodium-lauryl', percentage: 20 },
      { id: 'decyl-glucoside', percentage: 15 },
      { id: 'enzymes', percentage: 5 },
      { id: 'citric-acid', percentage: 3 },
      { id: 'glycerin', percentage: 5 },
    ],
    fragrance: 'lemon',
    specifications: ['biodegradable', 'phosphate-free', 'vegan'],
  },
  {
    id: 'sensitive-detergent',
    name: 'Sensitive Skin Detergent',
    nameAr: 'منظف للبشرة الحساسة',
    productType: 'detergent',
    description: 'Gentle formula for sensitive skin',
    descriptionAr: 'تركيبة لطيفة للبشرة الحساسة',
    ingredients: [
      { id: 'decyl-glucoside', percentage: 20 },
      { id: 'cocamidopropyl', percentage: 10 },
      { id: 'glycerin', percentage: 8 },
      { id: 'aloe-vera', percentage: 5 },
    ],
    fragrance: 'unscented',
    specifications: ['hypoallergenic', 'baby-safe', 'biodegradable'],
  },
];

export default function FormulationBuilder() {
  const { t, i18n } = useTranslation();
  const [selectedIngredients, setSelectedIngredients] = useState<Set<string>>(
    new Set(['shea-butter', 'jojoba-oil', 'rose-extract', 'vitamin-e'])
  );
  const [selectedFragrance, setSelectedFragrance] = useState<string>('frankincense');
  const [selectedSpecs, setSelectedSpecs] = useState<Set<string>>(new Set());
  const [formulaName, setFormulaName] = useState<string>('My Custom Formula');
  const [intensities, setIntensities] = useState<Record<string, number>>({
    'shea-butter': 30,
    'jojoba-oil': 25,
    'rose-extract': 15,
    'vitamin-e': 8,
  });
  const [customIngredients, setCustomIngredients] = useState<Record<string, string>>({});
  const [productType, setProductType] = useState<string>('soap');

  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  // Filter ingredients based on selected product type
  const filteredIngredients = useMemo(
    () => INGREDIENTS.filter((ing) => ing.productTypes.includes(productType)),
    [productType]
  );

  // Get available categories for the selected product type
  const availableCategories = useMemo(() => {
    const categories = new Set(filteredIngredients.map(ing => ing.category));
    return Array.from(categories);
  }, [filteredIngredients]);

  // Get ready-made formulas for the selected product type
  const availableFormulas = useMemo(
    () => READY_MADE_FORMULAS.filter((f) => f.productType === productType),
    [productType]
  );

  const selectedIngredientsData = useMemo(
    () => INGREDIENTS.filter((ing) => selectedIngredients.has(ing.id)),
    [selectedIngredients]
  );

  const selectedFragranceData = useMemo(
    () => FRAGRANCES.find((f) => f.id === selectedFragrance),
    [selectedFragrance]
  );

  const totalPercentage = useMemo(
    () => selectedIngredientsData.reduce((sum, ing) => sum + (intensities[ing.id] || ing.percentage), 0),
    [selectedIngredientsData, intensities]
  );

  const toggleIngredient = (id: string) => {
    const newSelected = new Set(selectedIngredients);
    if (newSelected.has(id)) {
      newSelected.delete(id);
      const newIntensities = { ...intensities };
      delete newIntensities[id];
      setIntensities(newIntensities);
    } else {
      newSelected.add(id);
      const ingredient = INGREDIENTS.find((ing) => ing.id === id);
      if (ingredient) {
        setIntensities({ ...intensities, [id]: ingredient.percentage });
      }
    }
    setSelectedIngredients(newSelected);
  };

  const toggleSpec = (id: string) => {
    const newSpecs = new Set(selectedSpecs);
    if (newSpecs.has(id)) {
      newSpecs.delete(id);
    } else {
      newSpecs.add(id);
    }
    setSelectedSpecs(newSpecs);
  };

  const updateIntensity = (id: string, value: number) => {
    setIntensities({ ...intensities, [id]: value });
  };

  const handleCustomIngredient = (id: string, value: string) => {
    setCustomIngredients({ ...customIngredients, [id]: value });
  };

  // Apply ready-made formula
  const applyReadyMadeFormula = (formula: ReadyMadeFormula) => {
    // Clear current selections
    const newSelected = new Set<string>();
    const newIntensities: Record<string, number> = {};
    
    // Apply formula ingredients
    formula.ingredients.forEach(ing => {
      newSelected.add(ing.id);
      newIntensities[ing.id] = ing.percentage;
    });
    
    setSelectedIngredients(newSelected);
    setIntensities(newIntensities);
    setSelectedFragrance(formula.fragrance);
    setSelectedSpecs(new Set(formula.specifications));
    setFormulaName(i18n.language === 'ar' ? formula.nameAr : formula.name);
    
    toast.success(
      i18n.language === 'ar' 
        ? `تم تطبيق تركيبة "${formula.nameAr}" - يمكنك تعديلها حسب رغبتك!`
        : `Applied "${formula.name}" formula - customize it as you like!`
    );
  };

  // Reset when product type changes
  const handleProductTypeChange = (newType: string) => {
    setProductType(newType);
    // Clear selections that are not compatible with new product type
    const compatibleIngredients = INGREDIENTS.filter(ing => ing.productTypes.includes(newType));
    const compatibleIds = new Set(compatibleIngredients.map(ing => ing.id));
    
    const newSelected = new Set<string>();
    const newIntensities: Record<string, number> = {};
    
    selectedIngredients.forEach(id => {
      if (compatibleIds.has(id)) {
        newSelected.add(id);
        newIntensities[id] = intensities[id];
      }
    });
    
    setSelectedIngredients(newSelected);
    setIntensities(newIntensities);
  };

  const handleSave = () => {
    toast.success(
      i18n.language === 'ar' 
        ? 'تم حفظ التركيبة بنجاح!' 
        : 'Formula saved successfully!'
    );
  };

  const handleExport = () => {
    const formula = {
      name: formulaName,
      productType,
      ingredients: selectedIngredientsData.map(ing => ({
        name: i18n.language === 'ar' ? ing.nameAr : ing.name,
        percentage: intensities[ing.id] || ing.percentage,
        custom: ing.isCustom ? customIngredients[ing.id] : undefined,
      })),
      fragrance: {
        name: i18n.language === 'ar' ? selectedFragranceData?.nameAr : selectedFragranceData?.name,
        origin: i18n.language === 'ar' ? selectedFragranceData?.originAr : selectedFragranceData?.origin,
      },
      specifications: Array.from(selectedSpecs).map(id => {
        const spec = SPECIFICATIONS.find(s => s.id === id);
        return i18n.language === 'ar' ? spec?.nameAr : spec?.name;
      }),
      totalPercentage,
    };
    
    const blob = new Blob([JSON.stringify(formula, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formulaName.replace(/\s+/g, '_')}.json`;
    a.click();
    
    toast.success(
      i18n.language === 'ar' 
        ? 'تم تصدير التركيبة بنجاح!' 
        : 'Formula exported successfully!'
    );
  };

  const omaniFragrances = FRAGRANCES.filter(f => f.isOmani);
  const internationalFragrances = FRAGRANCES.filter(f => !f.isOmani);

  // Get category display info
  const getCategoryInfo = (category: string) => {
    const categoryMap: Record<string, { name: string; nameAr: string }> = {
      base: { name: 'Base', nameAr: 'قاعدة' },
      active: { name: 'Active', nameAr: 'نشط' },
      vitamin: { name: 'Vitamins', nameAr: 'فيتامينات' },
      mineral: { name: 'Minerals', nameAr: 'معادن' },
      pharmaceutical: { name: 'Pharma', nameAr: 'صيدلاني' },
      exfoliant: { name: 'Exfoliant', nameAr: 'مقشر' },
      clay: { name: 'Clay', nameAr: 'طين' },
      surfactant: { name: 'Surfactant', nameAr: 'منظف' },
    };
    return categoryMap[category] || { name: category, nameAr: category };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-muted py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Beaker className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
              {i18n.language === 'ar' ? 'بناء التركيبة' : 'Formulation Builder'}
            </h1>
            <p className="text-lg text-muted-foreground">
              {i18n.language === 'ar' 
                ? 'أنشئ تركيبتك الصيدلانية المخصصة من 50+ مكون طبيعي و12+ عطر عالمي'
                : 'Create your custom pharmaceutical formulation from 50+ natural ingredients & 12+ international fragrances'}
            </p>
          </div>
        </div>
      </section>

      {/* Confidentiality Notice */}
      <section className="bg-primary/5 border-y border-primary/20 py-6">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex items-center gap-4 justify-center text-center flex-wrap">
            <ShieldCheck className="w-8 h-8 text-primary flex-shrink-0" />
            <p className="text-base font-semibold text-foreground">
              {i18n.language === 'ar'
                ? '🔒 جميع التركيبات محمية بالكامل • غير قابلة للإفشاء • غير قابلة للتفاوض • محمية باتفاقية NDA قانونية'
                : '🔒 All Formulations Fully Protected • Non-Disclosable • Non-Negotiable • Protected Under Legal NDA'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Builder Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Builder Controls */}
          <div className="lg:col-span-2 space-y-8">
            {/* Formula Name */}
            <Card className="p-6 shadow-luxury border-0">
              <Label htmlFor="formulaName" className="text-lg font-semibold mb-3 block">
                {i18n.language === 'ar' ? 'اسم التركيبة' : 'Formula Name'}
              </Label>
              <Input
                id="formulaName"
                value={formulaName}
                onChange={(e) => setFormulaName(e.target.value)}
                placeholder={i18n.language === 'ar' ? 'أدخل اسم التركيبة' : 'Enter formula name'}
                className="text-lg"
              />
            </Card>

            {/* Product Type Selector with Images */}
            <Card className="p-6 shadow-luxury border-0">
              <Label className="text-lg font-semibold mb-3 block">
                {i18n.language === 'ar' ? 'نوع المنتج' : 'Product Type'}
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {PRODUCT_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleProductTypeChange(type.id)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-center ${
                      productType === type.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50 bg-card'
                    }`}
                  >
                    <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                      <img 
                        src={type.image} 
                        alt={type.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg class="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg></div>';
                        }}
                      />
                    </div>
                    <p className={`font-semibold text-sm ${productType === type.id ? 'text-primary' : 'text-foreground'}`}>
                      {i18n.language === 'ar' ? type.nameAr : type.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {i18n.language === 'ar' ? type.descriptionAr : type.description}
                    </p>
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                {i18n.language === 'ar'
                  ? '✓ يتم عرض المكونات المناسبة لنوع المنتج المختار فقط'
                  : '✓ Only ingredients suitable for the selected product type are shown'}
              </p>
            </Card>

            {/* Ready-Made Formula Templates */}
            {availableFormulas.length > 0 && (
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-center gap-3 mb-4">
                  <Wand2 className="w-6 h-6 text-primary" />
                  <h2 className="font-display text-xl text-foreground">
                    {i18n.language === 'ar' ? 'تركيبات جاهزة' : 'Ready-Made Formulas'}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {i18n.language === 'ar'
                    ? 'اختر تركيبة جاهزة كنقطة بداية ثم عدّلها حسب رغبتك'
                    : 'Choose a ready-made formula as a starting point, then customize it as you like'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableFormulas.map((formula) => (
                    <button
                      key={formula.id}
                      onClick={() => applyReadyMadeFormula(formula)}
                      className="p-4 rounded-lg border-2 border-border hover:border-primary/50 bg-card text-left transition-all hover:shadow-md"
                    >
                      <h3 className="font-semibold text-foreground mb-1">
                        {i18n.language === 'ar' ? formula.nameAr : formula.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {i18n.language === 'ar' ? formula.descriptionAr : formula.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {formula.specifications.slice(0, 2).map(specId => {
                          const spec = SPECIFICATIONS.find(s => s.id === specId);
                          return (
                            <Badge key={specId} variant="secondary" className="text-xs">
                              {i18n.language === 'ar' ? spec?.nameAr : spec?.name}
                            </Badge>
                          );
                        })}
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            )}

            {/* Ingredients Section */}
            <Card className="p-6 shadow-luxury border-0">
              <div className="flex items-center gap-3 mb-6">
                <Droplet className="w-6 h-6 text-primary" />
                <h2 className="font-display text-2xl text-foreground">
                  {i18n.language === 'ar' ? 'المكونات' : 'Ingredients'}
                </h2>
                <Badge variant="outline" className="ml-auto">
                  {filteredIngredients.length} {i18n.language === 'ar' ? 'مكون متاح' : 'available'}
                </Badge>
              </div>

              <Tabs defaultValue={availableCategories[0]} className="w-full">
                <TabsList className="flex flex-wrap gap-1 mb-6 h-auto">
                  {availableCategories.map((category) => (
                    <TabsTrigger key={category} value={category} className="text-xs md:text-sm">
                      {i18n.language === 'ar' ? getCategoryInfo(category).nameAr : getCategoryInfo(category).name}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {availableCategories.map((category) => (
                  <TabsContent key={category} value={category} className="space-y-4">
                    {filteredIngredients.filter((ing) => ing.category === category).map((ingredient) => (
                      <div key={ingredient.id} className="space-y-3 pb-4 border-b last:border-0">
                        <div className="flex items-center justify-between">
                          <label className="flex items-center gap-3 cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={selectedIngredients.has(ingredient.id)}
                              onChange={() => toggleIngredient(ingredient.id)}
                              className="w-5 h-5 rounded border-border cursor-pointer accent-primary"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-foreground">
                                {i18n.language === 'ar' ? ingredient.nameAr : ingredient.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {i18n.language === 'ar' ? ingredient.descriptionAr : ingredient.description}
                              </p>
                            </div>
                          </label>
                          {selectedIngredients.has(ingredient.id) && (
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          )}
                        </div>

                        {selectedIngredients.has(ingredient.id) && (
                          <div className="ml-8 space-y-3">
                            {ingredient.isCustom && (
                              <Input
                                placeholder={i18n.language === 'ar' ? 'حدد اسم المكون' : 'Specify ingredient name'}
                                value={customIngredients[ingredient.id] || ''}
                                onChange={(e) => handleCustomIngredient(ingredient.id, e.target.value)}
                                className="mb-2"
                              />
                            )}
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-muted-foreground">
                                {i18n.language === 'ar' ? 'الكثافة' : 'Intensity'}
                              </span>
                              <span className="text-sm font-semibold text-primary">
                                {intensities[ingredient.id] || ingredient.percentage}%
                              </span>
                            </div>
                            <Slider
                              value={[intensities[ingredient.id] || ingredient.percentage]}
                              onValueChange={(value) => updateIntensity(ingredient.id, value[0])}
                              min={0}
                              max={100}
                              step={1}
                              className="w-full"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </TabsContent>
                ))}
              </Tabs>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  {i18n.language === 'ar' ? 'إجمالي التركيبة: ' : 'Total Formula: '}
                  <span className="font-semibold text-foreground">{totalPercentage}%</span>
                </p>
              </div>
            </Card>

            {/* Fragrance Section */}
            <Card className="p-6 shadow-luxury border-0">
              <div className="flex items-center gap-3 mb-6">
                <Wind className="w-6 h-6 text-primary" />
                <h2 className="font-display text-2xl text-foreground">
                  {i18n.language === 'ar' ? 'العطر' : 'Fragrance'}
                </h2>
              </div>

              {/* Omani Fragrances - Preferred */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">
                    {i18n.language === 'ar' ? 'العطور العمانية (مفضلة محلياً)' : 'Omani Fragrances (Locally Preferred)'}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {i18n.language === 'ar' 
                    ? 'محلية المصدر لتعزيز الإنتاج المحلي • نقاء فائق • جودة مضمونة'
                    : 'Locally sourced to boost local production • Premium purity • Guaranteed quality'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {omaniFragrances.map((fragrance) => (
                    <button
                      key={fragrance.id}
                      onClick={() => setSelectedFragrance(fragrance.id)}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                        selectedFragrance === fragrance.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50 bg-card'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">
                            {i18n.language === 'ar' ? fragrance.nameAr : fragrance.name}
                          </h4>
                          <p className="text-xs text-primary font-medium mt-1">
                            {i18n.language === 'ar' ? fragrance.originAr : fragrance.origin}
                          </p>
                        </div>
                        {selectedFragrance === fragrance.id && (
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {i18n.language === 'ar' ? fragrance.notesAr : fragrance.notes}
                      </p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-2 w-2 rounded-full ${
                              i < fragrance.intensity ? 'bg-primary' : 'bg-border'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* International Fragrances */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">
                  {i18n.language === 'ar' ? 'العطور العالمية' : 'International Fragrances'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {internationalFragrances.map((fragrance) => (
                    <button
                      key={fragrance.id}
                      onClick={() => setSelectedFragrance(fragrance.id)}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                        selectedFragrance === fragrance.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50 bg-card'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">
                            {i18n.language === 'ar' ? fragrance.nameAr : fragrance.name}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {i18n.language === 'ar' ? fragrance.originAr : fragrance.origin}
                          </p>
                        </div>
                        {selectedFragrance === fragrance.id && (
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {i18n.language === 'ar' ? fragrance.notesAr : fragrance.notes}
                      </p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-2 w-2 rounded-full ${
                              i < fragrance.intensity ? 'bg-primary' : 'bg-border'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Special Specifications */}
            <Card className="p-6 shadow-luxury border-0">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <h2 className="font-display text-2xl text-foreground">
                  {i18n.language === 'ar' ? 'المواصفات الخاصة' : 'Special Specifications'}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SPECIFICATIONS.map((spec) => (
                  <div
                    key={spec.id}
                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      selectedSpecs.has(spec.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => toggleSpec(spec.id)}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedSpecs.has(spec.id)}
                        onCheckedChange={() => toggleSpec(spec.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1">
                          {i18n.language === 'ar' ? spec.nameAr : spec.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {i18n.language === 'ar' ? spec.descriptionAr : spec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right - Preview & Actions */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Preview Card */}
              <Card className="p-8 shadow-luxury-lg border-0 bg-gradient-to-br from-card to-muted">
                <div className="flex flex-col items-center justify-center">
                  <div className="relative w-32 h-32 mb-6">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 shadow-luxury flex items-center justify-center">
                      <Beaker className="w-12 h-12 text-primary" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl text-center text-foreground mb-2">
                    {formulaName}
                  </h3>

                  <Badge variant="outline" className="mb-2">
                    {PRODUCT_TYPES.find(t => t.id === productType)?.[i18n.language === 'ar' ? 'nameAr' : 'name']}
                  </Badge>

                  <p className="text-sm text-muted-foreground text-center mb-4">
                    {selectedIngredientsData.length} {i18n.language === 'ar' ? 'مكونات' : 'ingredients'}
                  </p>

                  {/* Fragrance badge */}
                  {selectedFragranceData && (
                    <Badge variant={selectedFragranceData.isOmani ? "default" : "secondary"} className="mb-4">
                      {i18n.language === 'ar' ? selectedFragranceData.nameAr : selectedFragranceData.name}
                      {selectedFragranceData.isOmani && ' ⭐'}
                    </Badge>
                  )}

                  {/* Specifications badges */}
                  {selectedSpecs.size > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center mb-6">
                      {Array.from(selectedSpecs).slice(0, 3).map((specId) => {
                        const spec = SPECIFICATIONS.find(s => s.id === specId);
                        return (
                          <Badge key={specId} variant="outline" className="text-xs">
                            {i18n.language === 'ar' ? spec?.nameAr : spec?.name}
                          </Badge>
                        );
                      })}
                      {selectedSpecs.size > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{selectedSpecs.size - 3} {i18n.language === 'ar' ? 'المزيد' : 'more'}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="w-full space-y-3">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                      onClick={handleSave}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {i18n.language === 'ar' ? 'حفظ التركيبة' : 'Save Formula'}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleExport}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {i18n.language === 'ar' ? 'تصدير' : 'Export'}
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Summary Card */}
              <Card className="p-6 shadow-luxury border-0">
                <h3 className="font-display text-lg mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'ملخص التركيبة' : 'Formula Summary'}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {i18n.language === 'ar' ? 'إجمالي المكونات' : 'Total Ingredients'}
                    </span>
                    <span className="font-semibold text-foreground">{selectedIngredientsData.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {i18n.language === 'ar' ? 'اكتمال التركيبة' : 'Formula Completeness'}
                    </span>
                    <span className="font-semibold text-foreground">{Math.min(100, totalPercentage)}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {i18n.language === 'ar' ? 'المواصفات' : 'Specifications'}
                    </span>
                    <span className="font-semibold text-foreground">{selectedSpecs.size}</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-2 mt-4">
                    <div
                      className="bg-gradient-to-r from-primary to-primary/60 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, totalPercentage)}%` }}
                    ></div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
