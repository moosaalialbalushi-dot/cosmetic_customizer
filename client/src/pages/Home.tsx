import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Building2, Beaker, Shield, Globe, FileCheck, Users, ArrowRight, Factory, Package, Phone } from 'lucide-react';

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
        {/* Background Image */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/ingredients/herbs.jpg"
            alt="Natural ingredients"
            className="w-full h-full object-cover"
          />
        </div>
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
              {i18n.language === 'ar' 
                ? 'نقدم حلولاً متكاملة لتصنيع مستحضرات التجميل الصيدلانية: من التركيبات المخصصة إلى العلامات التجارية الخاصة والتصنيع بالعقد. نجمع بين التراث العماني الطبيعي والمعايير الصيدلانية العالمية.'
                : 'We provide comprehensive pharmaceutical cosmetics manufacturing solutions: from custom formulations to white label and contract manufacturing. Combining Omani natural heritage with global pharmaceutical standards.'}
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

      {/* Quick Links Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="font-display text-4xl md:text-5xl text-center mb-16 text-foreground">
          {i18n.language === 'ar' ? 'استكشف خدماتنا' : 'Explore Our Services'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {/* Services Card */}
          <Card 
            className="p-6 shadow-luxury border-0 hover:shadow-luxury-lg transition-all cursor-pointer group"
            onClick={() => setLocation('/services')}
          >
            <div className="flex justify-center mb-4">
              <Building2 className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-display text-xl mb-2 text-foreground text-center">
              {i18n.language === 'ar' ? 'خدماتنا' : 'Our Services'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              {i18n.language === 'ar' 
                ? 'العلامات التجارية الخاصة، التصنيع بالعقد، وتطوير العلامات التجارية'
                : 'White Label, OEM, and Brand Development'}
            </p>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
            </div>
          </Card>

          {/* Facilities Card */}
          <Card 
            className="p-6 shadow-luxury border-0 hover:shadow-luxury-lg transition-all cursor-pointer group"
            onClick={() => setLocation('/facilities')}
          >
            <div className="flex justify-center mb-4">
              <Factory className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-display text-xl mb-2 text-foreground text-center">
              {i18n.language === 'ar' ? 'مرافقنا' : 'Our Facilities'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              {i18n.language === 'ar' 
                ? 'مختبرات البحث والتطوير، خطوط الإنتاج، والفريق الخبير'
                : 'R&D Labs, Production Lines, and Expert Team'}
            </p>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
            </div>
          </Card>

          {/* Products Card */}
          <Card 
            className="p-6 shadow-luxury border-0 hover:shadow-luxury-lg transition-all cursor-pointer group"
            onClick={() => setLocation('/products')}
          >
            <div className="flex justify-center mb-4">
              <Package className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-display text-xl mb-2 text-foreground text-center">
              {i18n.language === 'ar' ? 'منتجاتنا' : 'Our Products'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              {i18n.language === 'ar' 
                ? '7 فئات من المنتجات الصيدلانية التجميلية'
                : '7 Categories of Pharmaceutical Cosmetics'}
            </p>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
            </div>
          </Card>

          {/* Contact Card */}
          <Card 
            className="p-6 shadow-luxury border-0 hover:shadow-luxury-lg transition-all cursor-pointer group"
            onClick={() => setLocation('/contact')}
          >
            <div className="flex justify-center mb-4">
              <Phone className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-display text-xl mb-2 text-foreground text-center">
              {i18n.language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
            </h3>
            <p className="text-muted-foreground text-center mb-4">
              {i18n.language === 'ar' 
                ? 'تواصل معنا لمناقشة مشروعك'
                : 'Get in touch to discuss your project'}
            </p>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
            </div>
          </Card>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-16 text-foreground">
            {i18n.language === 'ar' ? 'لماذا تختارنا' : 'Why Choose Us'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 shadow-luxury border-0 text-center">
              <div className="flex justify-center mb-6">
                <Beaker className="w-16 h-16 text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-4 text-foreground">
                {i18n.language === 'ar' ? '43+ مكون صيدلاني' : '43+ Pharmaceutical Ingredients'}
              </h3>
              <p className="text-muted-foreground text-lg">
                {i18n.language === 'ar' 
                  ? 'مكتبة شاملة من المكونات الصيدلانية والطبيعية'
                  : 'Comprehensive library of pharmaceutical and natural ingredients'}
              </p>
            </Card>
            
            <Card className="p-8 shadow-luxury border-0 text-center">
              <div className="flex justify-center mb-6">
                <Shield className="w-16 h-16 text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-4 text-foreground">
                {i18n.language === 'ar' ? 'سرية تامة' : '100% Confidentiality'}
              </h3>
              <p className="text-muted-foreground text-lg">
                {i18n.language === 'ar' 
                  ? 'حماية كاملة لتركيباتك باتفاقيات عدم الإفصاح'
                  : 'Complete protection of your formulations with NDA'}
              </p>
            </Card>
            
            <Card className="p-8 shadow-luxury border-0 text-center">
              <div className="flex justify-center mb-6">
                <Globe className="w-16 h-16 text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-4 text-foreground">
                {i18n.language === 'ar' ? 'امتثال دولي' : 'International Compliance'}
              </h3>
              <p className="text-muted-foreground text-lg">
                {i18n.language === 'ar' 
                  ? 'متوافق مع معايير 17+ دولة'
                  : 'Compliant with 17+ countries standards'}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Confidentiality Guarantee Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-12 text-center">
            <Shield className="w-20 h-20 text-primary mx-auto mb-6" />
            <h2 className="font-display text-4xl mb-6 text-foreground">
              {i18n.language === 'ar' ? 'تركيباتك محمية 100%' : 'Your Formulations Protected 100%'}
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              {i18n.language === 'ar' 
                ? 'نضمن حماية كاملة لتركيباتك المخصصة من خلال اتفاقيات عدم الإفصاح القانونية، حماية الملكية الفكرية، وسياسات السرية الصارمة.'
                : 'We guarantee complete protection of your custom formulations through legal non-disclosure agreements, intellectual property protection, and strict confidentiality policies.'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
              <div className="bg-background rounded-lg p-6">
                <FileCheck className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">
                  {i18n.language === 'ar' ? 'اتفاقية عدم الإفصاح' : 'NDA Agreement'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {i18n.language === 'ar' ? 'ملزمة قانونياً' : 'Legally Binding'}
                </p>
              </div>
              <div className="bg-background rounded-lg p-6">
                <Shield className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">
                  {i18n.language === 'ar' ? 'سرية تامة' : 'Complete Confidentiality'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {i18n.language === 'ar' ? 'لا نشارك أبداً' : 'Never Shared'}
                </p>
              </div>
              <div className="bg-background rounded-lg p-6">
                <Users className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">
                  {i18n.language === 'ar' ? 'حماية الملكية الفكرية' : 'IP Protection'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {i18n.language === 'ar' ? 'ملكيتك الكاملة' : 'Your Full Ownership'}
                </p>
              </div>
              <div className="bg-background rounded-lg p-6">
                <Building2 className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">
                  {i18n.language === 'ar' ? 'لا مشاركة' : 'No Sharing'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {i18n.language === 'ar' ? 'غير قابل للتفاوض' : 'Non-Negotiable'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-6 text-foreground">
            {i18n.language === 'ar' ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {i18n.language === 'ar' 
              ? 'سجل حساب تجاري اليوم وابدأ في إنشاء تركيباتك المخصصة'
              : 'Register a business account today and start creating your custom formulations'}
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
              onClick={() => setLocation('/contact')}
            >
              {i18n.language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
