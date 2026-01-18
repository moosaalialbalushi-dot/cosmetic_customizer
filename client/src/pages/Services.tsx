import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, Factory, TrendingUp, CheckCircle2, Globe, FileCheck, DollarSign, Truck, Award, Users, Beaker, Sparkles } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Services Page - Comprehensive business model (White Label, OEM, B2C Brand Development)
 */

export default function Services() {
  const { i18n } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl mb-6 text-foreground">
              {i18n.language === 'ar' ? 'خدماتنا' : 'Our Services'}
            </h1>
            <p className="text-xl text-muted-foreground">
              {i18n.language === 'ar'
                ? 'حلول شاملة للتصنيع الصيدلاني التجميلي - من الفكرة إلى الأسواق العالمية'
                : 'Comprehensive pharmaceutical cosmetics manufacturing solutions - from concept to global markets'}
            </p>
          </div>
        </div>
      </section>

      {/* Three Main Services */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* White Label */}
          <Card className="p-8 shadow-luxury border-0 hover:shadow-luxury-lg transition-all">
            <Package className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-display text-2xl mb-3 text-foreground">
              {i18n.language === 'ar' ? 'العلامة البيضاء' : 'White Label'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {i18n.language === 'ar'
                ? 'نصنع منتجك بتركيبتك الخاصة وتضع علامتك التجارية عليه'
                : 'We manufacture your product with your custom formulation and you brand it'}
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{i18n.language === 'ar' ? 'تركيبتك المخصصة' : 'Your custom formulation'}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{i18n.language === 'ar' ? 'علامتك التجارية' : 'Your brand identity'}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{i18n.language === 'ar' ? 'تعبئة مخصصة' : 'Custom packaging'}</span>
              </li>
            </ul>
          </Card>

          {/* OEM */}
          <Card className="p-8 shadow-luxury border-0 hover:shadow-luxury-lg transition-all">
            <Factory className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-display text-2xl mb-3 text-foreground">
              {i18n.language === 'ar' ? 'التصنيع للغير (OEM)' : 'OEM Manufacturing'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {i18n.language === 'ar'
                ? 'نطور ونصنع المنتج كاملاً وتأخذه جاهزاً بعلامتك'
                : 'We develop and manufacture the complete product ready with your brand'}
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{i18n.language === 'ar' ? 'تطوير كامل من فريقنا' : 'Full development by our team'}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{i18n.language === 'ar' ? 'منتج جاهز للسوق' : 'Market-ready product'}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{i18n.language === 'ar' ? 'توفير الوقت والموارد' : 'Save time and resources'}</span>
              </li>
            </ul>
          </Card>

          {/* B2C Brand Development */}
          <Card className="p-8 shadow-luxury border-0 hover:shadow-luxury-lg transition-all border-2 border-primary">
            <TrendingUp className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-display text-2xl mb-3 text-foreground">
              {i18n.language === 'ar' ? 'تطوير العلامات التجارية' : 'B2C Brand Development'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {i18n.language === 'ar'
                ? 'خدمة 360° لنقل علامتك من السوق المحلي إلى الأسواق العالمية'
                : '360° service to take your brand from local to global markets'}
            </p>
            <p className="text-sm font-semibold text-primary">
              {i18n.language === 'ar' ? '↓ الخدمة الأكثر شمولاً' : '↓ Most Comprehensive Service'}
            </p>
          </Card>
        </div>
      </section>

      {/* B2C Brand Development - Detailed Breakdown */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
                {i18n.language === 'ar' ? 'خدمة تطوير العلامات التجارية 360°' : 'B2C Brand Development 360° Service'}
              </h2>
              <p className="text-lg text-muted-foreground">
                {i18n.language === 'ar'
                  ? 'نأخذ علامتك التجارية المحلية ونوصلها للأسواق العالمية بخدمة شاملة متكاملة'
                  : 'We take your local brand and bring it to global markets with a complete integrated service'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Development */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <Beaker className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'تطوير المنتج' : 'Product Development'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'تحسين التركيبة، التعبئة، والجودة لتلبية المعايير العالمية'
                        : 'Improve formulation, packaging, and quality to meet global standards'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* International Registration */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <FileCheck className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'التسجيل الدولي' : 'International Registration'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'التسجيل في الجهات الخارجية (FDA، CE، ISO، وزارات الصحة)'
                        : 'Registration with external authorities (FDA, CE, ISO, Health Ministries)'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Strategic Pricing */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <DollarSign className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'التسعير الاستراتيجي' : 'Strategic Pricing'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'دراسة السوق وتحديد الأسعار التنافسية لكل سوق'
                        : 'Market research and competitive pricing for each market'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Product Derivatives */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'تطوير مشتقات المنتج' : 'Product Derivatives'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'نكهات جديدة، أحجام مختلفة، خطوط إنتاج متنوعة'
                        : 'New flavors, different sizes, diverse product lines'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Shipping & Distribution */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <Truck className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'الشحن والتوزيع' : 'Shipping & Distribution'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'لوجستيات دولية، شحن لعدة دول، تتبع الشحنات'
                        : 'International logistics, multi-country shipping, shipment tracking'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Market Registration */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <Globe className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'التسجيل في الأسواق' : 'Market Registration'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'تسجيل العلامة التجارية في دول مختلفة وحماية الملكية الفكرية'
                        : 'Trademark registration in different countries and IP protection'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Capability Development */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <Users className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'تطوير القدرات' : 'Capability Development'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'تدريب فريقك وتطوير قدراتهم للمنافسة عالمياً'
                        : 'Train your team and develop their capabilities to compete globally'}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Quality Assurance */}
              <Card className="p-6 shadow-luxury border-0">
                <div className="flex items-start gap-4">
                  <Award className="w-10 h-10 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">
                      {i18n.language === 'ar' ? 'ضمان الجودة' : 'Quality Assurance'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'معايير GMP، اختبارات مستقلة، شهادات دولية'
                        : 'GMP standards, independent testing, international certifications'}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl mb-6 text-foreground">
            {i18n.language === 'ar' ? 'جاهز للبدء؟' : 'Ready to Get Started?'}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {i18n.language === 'ar'
              ? 'سواء كنت تبحث عن تصنيع بسيط أو خدمة شاملة، نحن هنا لمساعدتك'
              : 'Whether you need simple manufacturing or comprehensive service, we\'re here to help'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/b2b/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                {i18n.language === 'ar' ? 'سجل حساب تجاري' : 'Register Business Account'}
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                {i18n.language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
