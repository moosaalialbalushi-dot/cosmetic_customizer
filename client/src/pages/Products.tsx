import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Products Page - Gallery of all 7 product categories with images
 */

export default function Products() {
  const { i18n } = useTranslation();

  const products = [
    {
      id: 'therapeutic-soap',
      image: '/images/products/soap.jpg',
      nameEn: 'Therapeutic Soap',
      nameAr: 'صابون علاجي',
      descEn: 'Medicated soaps with pharmaceutical-grade ingredients for various skin conditions',
      descAr: 'صابون طبي بمكونات صيدلانية لعلاج مختلف حالات البشرة',
      features: [
        { en: 'Anti-acne formulations', ar: 'تركيبات مضادة لحب الشباب' },
        { en: 'Moisturizing therapy', ar: 'علاج مرطب' },
        { en: 'Antibacterial properties', ar: 'خصائص مضادة للبكتيريا' },
      ],
    },
    {
      id: 'medical-lotion',
      image: '/images/products/lotion.jpg',
      nameEn: 'Medical Lotion',
      nameAr: 'لوشن طبي',
      descEn: 'Pharmaceutical-grade body and face lotions with active therapeutic ingredients',
      descAr: 'لوشن للجسم والوجه بدرجة صيدلانية مع مكونات علاجية نشطة',
      features: [
        { en: 'Deep hydration', ar: 'ترطيب عميق' },
        { en: 'Skin barrier repair', ar: 'إصلاح حاجز البشرة' },
        { en: 'Anti-aging formulas', ar: 'تركيبات مضادة للشيخوخة' },
      ],
    },
    {
      id: 'shower-gel',
      image: '/images/products/shower-gel.jpg',
      nameEn: 'Shower Gel',
      nameAr: 'جل استحمام',
      descEn: 'Gentle cleansing gels with natural extracts and pharmaceutical-grade ingredients',
      descAr: 'جل تنظيف لطيف بمستخلصات طبيعية ومكونات صيدلانية',
      features: [
        { en: 'pH-balanced formulas', ar: 'تركيبات متوازنة الحموضة' },
        { en: 'Refreshing fragrances', ar: 'عطور منعشة' },
        { en: 'Suitable for sensitive skin', ar: 'مناسب للبشرة الحساسة' },
      ],
    },
    {
      id: 'scrubs',
      image: '/images/products/scrub.jpg',
      nameEn: 'Exfoliating Scrubs',
      nameAr: 'مقشرات',
      descEn: 'Natural exfoliating scrubs with biodegradable beads and therapeutic ingredients',
      descAr: 'مقشرات طبيعية بحبيبات قابلة للتحلل ومكونات علاجية',
      features: [
        { en: 'Natural exfoliating beads', ar: 'حبيبات تقشير طبيعية' },
        { en: 'Deep pore cleansing', ar: 'تنظيف عميق للمسام' },
        { en: 'Skin renewal', ar: 'تجديد البشرة' },
      ],
    },
    {
      id: 'shampoo',
      image: '/images/products/shampoo.jpg',
      nameEn: 'Shampoo',
      nameAr: 'شامبو',
      descEn: 'Pharmaceutical-grade hair care shampoos for various hair types and conditions',
      descAr: 'شامبو عناية بالشعر بدرجة صيدلانية لمختلف أنواع الشعر',
      features: [
        { en: 'Anti-dandruff formulas', ar: 'تركيبات مضادة للقشرة' },
        { en: 'Hair strengthening', ar: 'تقوية الشعر' },
        { en: 'Scalp therapy', ar: 'علاج فروة الرأس' },
      ],
    },
    {
      id: 'conditioner',
      image: '/images/products/conditioner.jpg',
      nameEn: 'Conditioner',
      nameAr: 'بلسم',
      descEn: 'Deep conditioning treatments with natural oils and pharmaceutical-grade ingredients',
      descAr: 'علاجات تكييف عميقة بزيوت طبيعية ومكونات صيدلانية',
      features: [
        { en: 'Deep moisture restoration', ar: 'استعادة الرطوبة العميقة' },
        { en: 'Frizz control', ar: 'التحكم في التجعد' },
        { en: 'Shine enhancement', ar: 'تعزيز اللمعان' },
      ],
    },
    {
      id: 'detergent',
      image: '/images/products/detergent.jpg',
      nameEn: 'Detergent',
      nameAr: 'منظفات',
      descEn: 'Eco-friendly cleaning detergents with pharmaceutical-grade safety standards',
      descAr: 'منظفات صديقة للبيئة بمعايير سلامة صيدلانية',
      features: [
        { en: 'Biodegradable formulas', ar: 'تركيبات قابلة للتحلل' },
        { en: 'Powerful cleaning', ar: 'تنظيف قوي' },
        { en: 'Gentle on fabrics', ar: 'لطيف على الأقمشة' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Package className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-display text-5xl md:text-6xl mb-6 text-foreground">
              {i18n.language === 'ar' ? 'منتجاتنا' : 'Our Products'}
            </h1>
            <p className="text-xl text-muted-foreground">
              {i18n.language === 'ar'
                ? 'مجموعة شاملة من المستحضرات الصيدلانية التجميلية بأعلى معايير الجودة'
                : 'Comprehensive range of pharmaceutical cosmetics with highest quality standards'}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-luxury border-0 hover:shadow-luxury-lg transition-shadow">
              {/* Product Image */}
              <div className="aspect-square bg-muted overflow-hidden">
                <img
                  src={product.image}
                  alt={i18n.language === 'ar' ? product.nameAr : product.nameEn}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Product Info */}
              <div className="p-6">
                <h2 className="font-display text-2xl mb-3 text-foreground">
                  {i18n.language === 'ar' ? product.nameAr : product.nameEn}
                </h2>
                <p className="text-muted-foreground mb-4 text-sm">
                  {i18n.language === 'ar' ? product.descAr : product.descEn}
                </p>
                <div className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? feature.ar : feature.en}
                      </span>
                    </div>
                  ))}
                </div>
                <Link href="/b2b/formulation-builder">
                  <Button variant="outline" className="w-full">
                    {i18n.language === 'ar' ? 'خصص تركيبتك' : 'Customize Formula'}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl text-center mb-12 text-foreground">
              {i18n.language === 'ar' ? 'لماذا تختار منتجاتنا؟' : 'Why Choose Our Products?'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-6 shadow-luxury border-0">
                <h3 className="font-semibold text-lg mb-2 text-foreground">
                  {i18n.language === 'ar' ? 'مكونات صيدلانية' : 'Pharmaceutical-Grade Ingredients'}
                </h3>
                <p className="text-muted-foreground">
                  {i18n.language === 'ar'
                    ? 'جميع منتجاتنا تستخدم مكونات بدرجة صيدلانية تلبي أعلى معايير الجودة والسلامة'
                    : 'All our products use pharmaceutical-grade ingredients meeting highest quality and safety standards'}
                </p>
              </Card>
              <Card className="p-6 shadow-luxury border-0">
                <h3 className="font-semibold text-lg mb-2 text-foreground">
                  {i18n.language === 'ar' ? 'مكونات طبيعية عمانية' : 'Omani Natural Ingredients'}
                </h3>
                <p className="text-muted-foreground">
                  {i18n.language === 'ar'
                    ? 'نستخدم أفضل المكونات الطبيعية العمانية مثل اللبان والورد والزعفران'
                    : 'We use finest Omani natural ingredients like frankincense, rose, and saffron'}
                </p>
              </Card>
              <Card className="p-6 shadow-luxury border-0">
                <h3 className="font-semibold text-lg mb-2 text-foreground">
                  {i18n.language === 'ar' ? 'اختبارات سريرية' : 'Clinical Testing'}
                </h3>
                <p className="text-muted-foreground">
                  {i18n.language === 'ar'
                    ? 'جميع المنتجات تخضع لاختبارات سريرية صارمة لضمان الفعالية والسلامة'
                    : 'All products undergo rigorous clinical testing to ensure efficacy and safety'}
                </p>
              </Card>
              <Card className="p-6 shadow-luxury border-0">
                <h3 className="font-semibold text-lg mb-2 text-foreground">
                  {i18n.language === 'ar' ? 'قابلة للتخصيص' : 'Fully Customizable'}
                </h3>
                <p className="text-muted-foreground">
                  {i18n.language === 'ar'
                    ? 'يمكنك تخصيص كل جانب من جوانب المنتج ليناسب احتياجات علامتك التجارية'
                    : 'Customize every aspect of the product to match your brand needs'}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl mb-6 text-foreground">
            {i18n.language === 'ar' ? 'جاهز لإنشاء منتجك المخصص؟' : 'Ready to Create Your Custom Product?'}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {i18n.language === 'ar'
              ? 'ابدأ بتخصيص تركيبتك الخاصة أو سجل حساب تجاري للحصول على خدمات شاملة'
              : 'Start customizing your own formula or register a business account for comprehensive services'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/b2b/formulation-builder">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                {i18n.language === 'ar' ? 'ابدأ التخصيص' : 'Start Customizing'}
              </Button>
            </Link>
            <Link href="/b2b/register">
              <Button size="lg" variant="outline">
                {i18n.language === 'ar' ? 'سجل حساب تجاري' : 'Register Business Account'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
