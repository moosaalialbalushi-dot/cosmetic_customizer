import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Building2, Beaker, Shield, Globe, FileCheck, Users } from 'lucide-react';

/**
 * Innovation Space Industry - Pharmaceutical Cosmetics Platform
 * Homepage showcasing B2B, B2C, and contract manufacturing capabilities
 */

export default function Home() {
  const { t, i18n } = useTranslation();
  const [, setLocation] = useLocation();
  
  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Company Logo/Name */}
            <div className="mb-8">
              <h1 className="font-display text-6xl md:text-7xl mb-4 text-foreground leading-tight">
                {t('companyName')}
              </h1>
              <p className="text-2xl md:text-3xl text-primary font-semibold mb-6">
                {t('tagline')}
              </p>
            </div>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6"
                onClick={() => setLocation('/b2b/register')}
              >
                {t('b2b.register')}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6"
                onClick={() => setLocation('/b2b/formulation-builder')}
              >
                {t('b2b.createFormula')}
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-20 relative">
            <img
              src="/images/hero-banner.jpg"
              alt="Pharmaceutical cosmetic products"
              className="w-full max-w-3xl mx-auto rounded-2xl shadow-luxury-lg"
            />
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="font-display text-4xl md:text-5xl text-center mb-16 text-foreground">
          {t('features.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
            <div className="flex justify-center mb-6">
              <Beaker className="w-16 h-16 text-primary" />
            </div>
            <h3 className="font-display text-2xl mb-4 text-foreground">{t('features.premium')}</h3>
            <p className="text-muted-foreground text-lg">{t('features.premium.desc')}</p>
          </Card>
          
          <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
            <div className="flex justify-center mb-6">
              <Building2 className="w-16 h-16 text-primary" />
            </div>
            <h3 className="font-display text-2xl mb-4 text-foreground">{t('features.personalized')}</h3>
            <p className="text-muted-foreground text-lg">{t('features.personalized.desc')}</p>
          </Card>
          
          <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
            <div className="flex justify-center mb-6">
              <Shield className="w-16 h-16 text-primary" />
            </div>
            <h3 className="font-display text-2xl mb-4 text-foreground">{t('features.signature')}</h3>
            <p className="text-muted-foreground text-lg">{t('features.signature.desc')}</p>
          </Card>
        </div>
      </section>

      {/* Pharmaceutical Specialization Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl text-center mb-12 text-foreground">
              {i18n.language === 'ar' ? 'تخصصنا الصيدلاني' : 'Our Pharmaceutical Specialization'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 shadow-luxury border-0">
                <div className="flex items-start gap-4 mb-4">
                  <FileCheck className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'ترخيص وزارة الصحة' : 'Health Ministry Licensing'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar' 
                        ? 'جميع منتجاتنا مرخصة من وزارة الصحة للاستخدام الطبي والعلاجي'
                        : 'All our products are licensed by the Ministry of Health for medical and therapeutic use'}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 shadow-luxury border-0">
                <div className="flex items-start gap-4 mb-4">
                  <Globe className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'مكونات عمانية طبيعية' : 'Omani Natural Ingredients'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar' 
                        ? 'نستخدم أفضل المكونات العمانية الطبيعية: الزعفران، اللبان، الورد، العود، المسك'
                        : 'We use the finest Omani natural ingredients: Saffron, Frankincense, Rose, Oud, Musk'}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 shadow-luxury border-0">
                <div className="flex items-start gap-4 mb-4">
                  <Users className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'تركيبات حسب الفئة العمرية' : 'Age-Specific Formulations'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar' 
                        ? 'تركيبات مخصصة للأطفال، البالغين، وكبار السن'
                        : 'Specialized formulations for children, adults, and elderly'}
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 shadow-luxury border-0">
                <div className="flex items-start gap-4 mb-4">
                  <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'أغراض علاجية متعددة' : 'Multiple Therapeutic Purposes'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar' 
                        ? 'منتجات علاجية، تجميلية، ووقائية للأمراض الجلدية'
                        : 'Therapeutic, cosmetic, and protective products for skin conditions'}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="font-display text-4xl md:text-5xl text-center mb-12 text-foreground">
          {i18n.language === 'ar' ? 'فئات المنتجات' : 'Product Categories'}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { name: i18n.language === 'ar' ? 'صابون علاجي' : 'Therapeutic Soaps', desc: i18n.language === 'ar' ? 'للأكزيما والأمراض الجلدية' : 'For eczema & skin conditions' },
            { name: i18n.language === 'ar' ? 'لوشن طبي' : 'Medical Lotions', desc: i18n.language === 'ar' ? 'ترطيب علاجي' : 'Therapeutic moisturization' },
            { name: i18n.language === 'ar' ? 'جل الاستحمام' : 'Shower Gels', desc: i18n.language === 'ar' ? 'تنظيف لطيف وعلاجي' : 'Gentle therapeutic cleansing' },
            { name: i18n.language === 'ar' ? 'مقشرات الجسم' : 'Body Scrubs', desc: i18n.language === 'ar' ? 'حبيبات تقشير طبيعية' : 'Natural exfoliating beads' },
          ].map((category, idx) => (
            <Card key={idx} className="p-6 shadow-luxury border-0 hover:shadow-luxury-lg transition-shadow text-center">
              <h3 className="font-display text-xl mb-2 text-foreground">{category.name}</h3>
              <p className="text-sm text-muted-foreground">{category.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Ingredients Showcase */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-12 text-foreground">
            {i18n.language === 'ar' ? 'مكتبة المكونات الصيدلانية' : 'Pharmaceutical Ingredient Library'}
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <img
              src="/images/ingredient-showcase.jpg"
              alt="Pharmaceutical ingredients"
              className="w-full rounded-2xl shadow-luxury-lg mb-12"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
              <div>
                <h3 className="font-display text-3xl mb-4 text-primary">43+</h3>
                <p className="text-lg text-muted-foreground">
                  {i18n.language === 'ar' ? 'مكون صيدلاني' : 'Pharmaceutical Ingredients'}
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl mb-4 text-primary">6</h3>
                <p className="text-lg text-muted-foreground">
                  {i18n.language === 'ar' ? 'عطور عمانية طبيعية' : 'Omani Natural Fragrances'}
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl mb-4 text-primary">7</h3>
                <p className="text-lg text-muted-foreground">
                  {i18n.language === 'ar' ? 'فيتامينات' : 'Vitamins'}
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl mb-4 text-primary">4</h3>
                <p className="text-lg text-muted-foreground">
                  {i18n.language === 'ar' ? 'معادن' : 'Minerals'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confidentiality Assurance Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Shield className="w-20 h-20 text-primary mx-auto mb-6" />
              <h2 className="font-display text-4xl md:text-5xl mb-6 text-foreground">
                {i18n.language === 'ar' ? 'حماية تركيباتك - ضمان كامل' : 'Your Formulations Protected - Full Guarantee'}
              </h2>
              <p className="text-xl text-muted-foreground">
                {i18n.language === 'ar'
                  ? 'نحن نفهم أن تركيباتك هي أصولك الأكثر قيمة. لهذا السبب نضمن الحماية الكاملة'
                  : 'We understand your formulations are your most valuable assets. That\'s why we guarantee complete protection'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-8 shadow-luxury border-2 border-primary/20">
                <div className="flex items-start gap-4">
                  <FileCheck className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'اتفاقية عدم الإفشاء (NDA)' : 'Non-Disclosure Agreement (NDA)'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'يتم توقيع اتفاقية عدم إفشاء ملزمة قانونياً مع كل عميل قبل البدء في أي مشروع'
                        : 'A legally binding NDA is signed with every client before starting any project'}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 shadow-luxury border-2 border-primary/20">
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'سرية كاملة' : 'Complete Confidentiality'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'جميع التركيبات والمكونات سرية تماماً ولن يتم مشاركتها أو الكشف عنها لأي طرف ثالث'
                        : 'All formulations and ingredients are completely confidential and will never be shared or disclosed to any third party'}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 shadow-luxury border-2 border-primary/20">
                <div className="flex items-start gap-4">
                  <FileCheck className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'حماية الملكية الفكرية' : 'Intellectual Property Protection'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'تركيباتك ملكك الحصري - نحن نحمي حقوقك الفكرية بالكامل'
                        : 'Your formulations are your exclusive property - we fully protect your intellectual property rights'}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 shadow-luxury border-2 border-primary/20">
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {i18n.language === 'ar' ? 'لا مشاركة - لا إفشاء' : 'No Sharing - No Disclosure'}
                    </h3>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'نضمن عدم استخدام أو مشاركة أي جزء من تركيباتك مع أي عميل آخر'
                        : 'We guarantee no part of your formulations will be used or shared with any other client'}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-12 p-8 bg-primary/10 rounded-2xl border-2 border-primary/30">
              <p className="text-center text-lg text-foreground font-semibold">
                {i18n.language === 'ar'
                  ? '🔒 ضمان 100%: جميع التركيبات غير قابلة للتفاوض وغير قابلة للإفشاء - محمية بموجب اتفاقية قانونية ملزمة'
                  : '🔒 100% Guarantee: All formulations are non-negotiable and non-disclosable - protected under legally binding agreement'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-8 text-foreground">
            {i18n.language === 'ar' ? 'ابدأ رحلتك معنا' : 'Start Your Journey With Us'}
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            {i18n.language === 'ar' 
              ? 'سجل حسابك التجاري اليوم وابدأ في إنشاء تركيبات صيدلانية مخصصة'
              : 'Register your business account today and start creating custom pharmaceutical formulations'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => setLocation('/b2b/register')}
            >
              {t('b2b.register')}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6"
              onClick={() => setLocation('/b2b/formulation-builder')}
            >
              {t('b2b.createFormula')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
