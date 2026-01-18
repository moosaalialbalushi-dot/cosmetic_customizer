import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Beaker, Factory, Cog, Package, Truck, Users, Award, CheckCircle2, Building2 } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Facilities Page - Comprehensive infrastructure and capabilities
 */

export default function Facilities() {
  const { i18n } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Building2 className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-display text-5xl md:text-6xl mb-6 text-foreground">
              {i18n.language === 'ar' ? 'مرافقنا وقدراتنا' : 'Our Facilities & Capabilities'}
            </h1>
            <p className="text-xl text-muted-foreground">
              {i18n.language === 'ar'
                ? 'منشأة معتمدة وفقاً للمعايير الصيدلانية مع فريق خبير وتقنيات متطورة'
                : 'Approved facility according to pharmaceutical guidelines with expert team and advanced technology'}
            </p>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <Card className="p-6 text-center shadow-luxury border-0">
            <p className="text-4xl font-bold text-primary mb-2">15+</p>
            <p className="text-sm text-muted-foreground">
              {i18n.language === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
            </p>
          </Card>
          <Card className="p-6 text-center shadow-luxury border-0">
            <p className="text-4xl font-bold text-primary mb-2">50+</p>
            <p className="text-sm text-muted-foreground">
              {i18n.language === 'ar' ? 'خبير متخصص' : 'Expert Staff'}
            </p>
          </Card>
          <Card className="p-6 text-center shadow-luxury border-0">
            <p className="text-4xl font-bold text-primary mb-2">5000m²</p>
            <p className="text-sm text-muted-foreground">
              {i18n.language === 'ar' ? 'مساحة الإنتاج' : 'Production Area'}
            </p>
          </Card>
          <Card className="p-6 text-center shadow-luxury border-0">
            <p className="text-4xl font-bold text-primary mb-2">17+</p>
            <p className="text-sm text-muted-foreground">
              {i18n.language === 'ar' ? 'دولة نصدر إليها' : 'Export Countries'}
            </p>
          </Card>
        </div>
      </section>

      {/* Main Capabilities */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* R&D Lab */}
          <Card className="p-8 shadow-luxury border-0">
            <div className="flex items-start gap-6">
              <Beaker className="w-12 h-12 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-3xl mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'مختبر البحث والتطوير (R&D)' : 'Research & Development Lab'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {i18n.language === 'ar'
                    ? 'مختبر حديث مجهز بأحدث التقنيات لتطوير تركيبات مبتكرة وآمنة تلبي أعلى المعايير الصيدلانية العالمية'
                    : 'Modern lab equipped with latest technology to develop innovative and safe formulations meeting highest pharmaceutical standards'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'فريق علمي متخصص' : 'Specialized Scientific Team'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'كيميائيين صيدلانيين وباحثين' : 'Pharmaceutical chemists and researchers'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'معدات تحليل متقدمة' : 'Advanced Analytical Equipment'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'معدات تحليل متقدمة واختبارات الاستقرار' : 'Advanced analytical equipment and stability testing'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'تطوير تركيبات مخصصة' : 'Custom Formulation Development'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'حسب احتياجات العميل' : 'Tailored to client needs'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'اختبارات السلامة' : 'Safety Testing'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'اختبارات حساسية وفعالية' : 'Sensitivity and efficacy tests'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* R&D Lab Image */}
            <div className="mt-6 rounded-lg overflow-hidden">
              <img
                src="/images/facility/cleanroom.jpg"
                alt={i18n.language === 'ar' ? 'مختبر البحث والتطوير' : 'Research & Development Lab'}
                className="w-full h-64 object-cover"
              />
            </div>
          </Card>

          {/* Production Capacity */}
          <Card className="p-8 shadow-luxury border-0">
            <div className="flex items-start gap-6">
              <Factory className="w-12 h-12 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-3xl mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'القدرة الإنتاجية' : 'Production Capacity'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {i18n.language === 'ar'
                    ? 'خطوط إنتاج عالية الكفاءة قادرة على تلبية الطلبات من الكميات الصغيرة إلى الإنتاج الضخم'
                    : 'High-efficiency production lines capable of meeting orders from small batches to large-scale production'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary mb-1">500K+</p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'وحدة/شهر' : 'Units/Month'}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary mb-1">24/7</p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'تشغيل مستمر' : 'Continuous Operation'}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary mb-1">100%</p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'مراقبة جودة' : 'Quality Control'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Production Facility Image */}
            <div className="mt-6 rounded-lg overflow-hidden">
              <img
                src="/images/facility/manufacturing.jpg"
                alt={i18n.language === 'ar' ? 'مرافق الإنتاج' : 'Manufacturing Facility'}
                className="w-full h-64 object-cover"
              />
            </div>
          </Card>

          {/* Pharmaceutical Machinery */}
          <Card className="p-8 shadow-luxury border-0">
            <div className="flex items-start gap-6">
              <Cog className="w-12 h-12 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-3xl mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'الآلات والمعدات الصيدلانية' : 'Pharmaceutical Machinery & Equipment'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {i18n.language === 'ar'
                    ? 'معدات صيدلانية متطورة تلبي معايير GMP (ممارسات التصنيع الجيدة) لضمان أعلى جودة'
                    : 'Advanced pharmaceutical equipment meeting GMP (Good Manufacturing Practices) standards to ensure highest quality'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'أعلى معايير الجودة' : 'Highest Quality Standards'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'تقنية متقدمة وحديثة' : 'State-of-the-Art Technology'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'معايير صيدلانية عالمية' : 'International Pharmaceutical Standards'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'أنظمة تحكم آلية متطورة' : 'Advanced Automation Systems'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'مراقبة جودة صارمة' : 'Rigorous Quality Control'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'التزام كامل بمعايير GMP' : 'Full GMP Compliance'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Material Handling */}
          <Card className="p-8 shadow-luxury border-0">
            <div className="flex items-start gap-6">
              <Package className="w-12 h-12 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-3xl mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'معالجة المواد' : 'Material Handling'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {i18n.language === 'ar'
                    ? 'أنظمة متطورة لتخزين ومعالجة المواد الخام وفق المعايير الصيدلانية الصارمة'
                    : 'Advanced systems for storing and handling raw materials according to strict pharmaceutical standards'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'مخازن مكيفة' : 'Climate-Controlled Storage'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'تحكم دقيق بالحرارة والرطوبة' : 'Precise temperature and humidity control'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'أنظمة تتبع المواد' : 'Material Tracking Systems'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'تتبع كامل من الاستلام للإنتاج' : 'Full tracking from receipt to production'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'فحص جودة المواد الخام' : 'Raw Material Quality Inspection'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'فحص كل دفعة قبل الاستخدام' : 'Every batch tested before use'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? 'معايير صيدلانية صارمة' : 'Strict Pharmaceutical Standards'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {i18n.language === 'ar' ? 'امتثال كامل لـ GMP' : 'Full GMP compliance'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Supply Chain Solutions */}
          <Card className="p-8 shadow-luxury border-0">
            <div className="flex items-start gap-6">
              <Truck className="w-12 h-12 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-3xl mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'حلول سلسلة التوريد' : 'Supply Chain Solutions'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {i18n.language === 'ar'
                    ? 'شبكة توريد عالمية موثوقة مع شحن دولي وتتبع في الوقت الفعلي'
                    : 'Reliable global supply network with international shipping and real-time tracking'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'شحن دولي لـ 17+ دولة' : 'International shipping to 17+ countries'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'تتبع الشحنات في الوقت الفعلي' : 'Real-time shipment tracking'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'شراكات مع شركات لوجستية عالمية' : 'Partnerships with global logistics companies'}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">
                      {i18n.language === 'ar' ? 'تغليف آمن للشحن الدولي' : 'Secure packaging for international shipping'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Expert Team */}
          <Card className="p-8 shadow-luxury border-0">
            <div className="flex items-start gap-6">
              <Users className="w-12 h-12 text-primary flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-3xl mb-4 text-foreground">
                  {i18n.language === 'ar' ? 'الفريق الخبير' : 'Expert Team'}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {i18n.language === 'ar'
                    ? 'فريق متعدد التخصصات من المحترفين ذوي الخبرة العالية في الصناعة الصيدلانية التجميلية'
                    : 'Multidisciplinary team of highly experienced professionals in pharmaceutical cosmetics industry'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Beaker className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'كيميائيين صيدلانيين' : 'Pharmaceutical Chemists'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'تطوير التركيبات' : 'Formulation development'}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Factory className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'مهندسي إنتاج' : 'Production Engineers'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'إدارة الإنتاج' : 'Production management'}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'خبراء مراقبة الجودة' : 'Quality Control Experts'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'ضمان الجودة' : 'Quality assurance'}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Truck className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'فريق لوجستي' : 'Logistics Team'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {i18n.language === 'ar' ? 'إدارة التوريد' : 'Supply management'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Certifications */}
          <Card className="p-8 shadow-luxury border-0 bg-primary/5">
            <div className="text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-display text-3xl mb-4 text-foreground">
                {i18n.language === 'ar' ? 'الشهادات والاعتمادات' : 'Certifications & Accreditations'}
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                {i18n.language === 'ar'
                  ? 'منشأة معتمدة وفقاً للمعايير الدولية لضمان أعلى جودة وسلامة'
                  : 'Approved facility according to international guidelines ensuring highest quality and safety'}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="px-6 py-3 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground">GMP Certified</p>
                </div>
                <div className="px-6 py-3 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground">ISO 22716</p>
                </div>
                <div className="px-6 py-3 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground">
                    {i18n.language === 'ar' ? 'وزارة الصحة العمانية' : 'Oman Ministry of Health'}
                  </p>
                </div>
                <div className="px-6 py-3 bg-background rounded-lg border border-border">
                  <p className="font-semibold text-foreground">Halal Certified</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl mb-6 text-foreground">
            {i18n.language === 'ar' ? 'جاهز للعمل معنا؟' : 'Ready to Work With Us?'}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {i18n.language === 'ar'
              ? 'استفد من مرافقنا المتطورة وفريقنا الخبير لتحقيق أهدافك'
              : 'Leverage our advanced facilities and expert team to achieve your goals'}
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
