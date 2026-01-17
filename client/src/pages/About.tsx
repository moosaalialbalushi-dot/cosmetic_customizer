import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Target, Eye, Award, Users, Globe, Leaf, Shield, FileCheck } from 'lucide-react';

/**
 * About Us Page - Innovation Space Industry
 * Company information, vision, mission, and values
 */

export default function About() {
  const { t, i18n } = useTranslation();
  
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

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            
            <h1 className="font-display text-5xl md:text-6xl mb-6 text-foreground leading-tight">
              {t('about.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 shadow-luxury border-0 mb-12">
            <h2 className="font-display text-3xl md:text-4xl mb-6 text-foreground text-center">
              {t('about.overview.title')}
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-4">
                {t('about.overview.p1')}
              </p>
              <p className="text-lg leading-relaxed mb-4">
                {t('about.overview.p2')}
              </p>
              <p className="text-lg leading-relaxed">
                {t('about.overview.p3')}
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vision */}
              <Card className="p-10 shadow-luxury border-0">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <Eye className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="font-display text-3xl text-foreground">
                    {t('about.vision.title')}
                  </h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t('about.vision.content')}
                </p>
              </Card>

              {/* Mission */}
              <Card className="p-10 shadow-luxury border-0">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <Target className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="font-display text-3xl text-foreground">
                    {t('about.mission.title')}
                  </h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t('about.mission.content')}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-16 text-foreground">
            {t('about.values.title')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Quality */}
            <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Award className="w-12 h-12 text-primary" />
                </div>
              </div>
              <h3 className="font-display text-xl mb-4 text-foreground">
                {t('about.values.quality.title')}
              </h3>
              <p className="text-muted-foreground">
                {t('about.values.quality.desc')}
              </p>
            </Card>

            {/* Innovation */}
            <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Target className="w-12 h-12 text-primary" />
                </div>
              </div>
              <h3 className="font-display text-xl mb-4 text-foreground">
                {t('about.values.innovation.title')}
              </h3>
              <p className="text-muted-foreground">
                {t('about.values.innovation.desc')}
              </p>
            </Card>

            {/* Sustainability */}
            <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Leaf className="w-12 h-12 text-primary" />
                </div>
              </div>
              <h3 className="font-display text-xl mb-4 text-foreground">
                {t('about.values.sustainability.title')}
              </h3>
              <p className="text-muted-foreground">
                {t('about.values.sustainability.desc')}
              </p>
            </Card>

            {/* Customer Focus */}
            <Card className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Users className="w-12 h-12 text-primary" />
                </div>
              </div>
              <h3 className="font-display text-xl mb-4 text-foreground">
                {t('about.values.customer.title')}
              </h3>
              <p className="text-muted-foreground">
                {t('about.values.customer.desc')}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl text-center mb-12 text-foreground">
              {t('about.expertise.title')}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="font-display text-5xl text-primary mb-3">43+</div>
                <p className="text-lg text-muted-foreground">
                  {t('about.expertise.ingredients')}
                </p>
              </div>
              <div className="text-center">
                <div className="font-display text-5xl text-primary mb-3">6</div>
                <p className="text-lg text-muted-foreground">
                  {t('about.expertise.fragrances')}
                </p>
              </div>
              <div className="text-center">
                <div className="font-display text-5xl text-primary mb-3">17+</div>
                <p className="text-lg text-muted-foreground">
                  {t('about.expertise.countries')}
                </p>
              </div>
            </div>

            <Card className="p-10 shadow-luxury border-0">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-primary/10 rounded-full flex-shrink-0">
                  <Globe className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-2xl mb-4 text-foreground">
                    {t('about.expertise.compliance.title')}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {t('about.expertise.compliance.desc')}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Confidentiality & NDA Policy */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block p-6 bg-primary/10 rounded-full mb-6">
                <Shield className="w-16 h-16 text-primary" />
              </div>
              <h2 className="font-display text-4xl md:text-5xl mb-6 text-foreground">
                {i18n.language === 'ar' ? 'سياسة السرية وعدم الإفشاء' : 'Confidentiality & NDA Policy'}
              </h2>
              <p className="text-xl text-muted-foreground">
                {i18n.language === 'ar'
                  ? 'التزامنا بحماية ملكيتك الفكرية وسرية تركيباتك'
                  : 'Our Commitment to Protecting Your Intellectual Property and Formulation Confidentiality'}
              </p>
            </div>

            <Card className="p-10 shadow-luxury border-2 border-primary/20 mb-8">
              <h3 className="font-display text-2xl mb-6 text-foreground text-center">
                {i18n.language === 'ar' ? 'ضماناتنا لك' : 'Our Guarantees to You'}
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-full flex-shrink-0 mt-1">
                    <FileCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-foreground mb-2">
                      {i18n.language === 'ar' ? '1. اتفاقية عدم إفشاء ملزمة قانونياً' : '1. Legally Binding Non-Disclosure Agreement'}
                    </h4>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'يتم توقيع اتفاقية عدم إفشاء (NDA) مع كل عميل قبل البدء في أي مشروع تصنيع. هذه الاتفاقية ملزمة قانونياً وتضمن عدم مشاركة أو استخدام أي جزء من تركيباتك مع أي طرف آخر.'
                        : 'A Non-Disclosure Agreement (NDA) is signed with every client before starting any manufacturing project. This agreement is legally binding and ensures that no part of your formulations will be shared or used with any other party.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-full flex-shrink-0 mt-1">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-foreground mb-2">
                      {i18n.language === 'ar' ? '2. جميع التركيبات غير قابلة للتفاوض' : '2. All Formulations Are Non-Negotiable'}
                    </h4>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'تركيباتك ملكك الحصري. لن نناقش أو نشارك أي تفاصيل عن تركيباتك مع أي عميل آخر أو منافس. كل تركيبة فريدة ومحمية بالكامل.'
                        : 'Your formulations are your exclusive property. We will never discuss or share any details about your formulations with any other client or competitor. Each formulation is unique and fully protected.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-full flex-shrink-0 mt-1">
                    <FileCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-foreground mb-2">
                      {i18n.language === 'ar' ? '3. لا إفشاء للمكونات' : '3. No Ingredient Disclosure'}
                    </h4>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'لن يتم الكشف عن أي مكون أو نسبة أو طريقة تحضير مستخدمة في تركيباتك. جميع المعلومات الفنية والتركيبات محفوظة بسرية تامة.'
                        : 'No ingredient, percentage, or preparation method used in your formulations will be disclosed. All technical information and formulations are kept in complete confidentiality.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-full flex-shrink-0 mt-1">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-foreground mb-2">
                      {i18n.language === 'ar' ? '4. حماية الملكية الفكرية' : '4. Intellectual Property Protection'}
                    </h4>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'نحن نحترم ونحمي حقوق الملكية الفكرية لجميع عملائنا. تركيباتك هي أصولك الفكرية ونحن نضمن عدم استخدامها أو نسخها أو تعديلها دون إذنك الكتابي.'
                        : 'We respect and protect the intellectual property rights of all our clients. Your formulations are your intellectual assets and we guarantee they will not be used, copied, or modified without your written permission.'}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
              <h3 className="font-display text-2xl mb-4">
                {i18n.language === 'ar' ? '🔒 ضمان 100%' : '🔒 100% Guarantee'}
              </h3>
              <p className="text-lg">
                {i18n.language === 'ar'
                  ? 'جميع التركيبات غير قابلة للتفاوض وغير قابلة للإفشاء • محمية بموجب اتفاقية قانونية ملزمة'
                  : 'All Formulations Are Non-Negotiable and Non-Disclosable • Protected Under Legally Binding Agreement'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Omani Heritage */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 shadow-luxury border-0 bg-gradient-to-br from-card to-muted">
            <h2 className="font-display text-3xl md:text-4xl mb-6 text-foreground text-center">
              {t('about.heritage.title')}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-8">
              {t('about.heritage.content')}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                { name: i18n.language === 'ar' ? 'الزعفران' : 'Saffron', icon: '🌺' },
                { name: i18n.language === 'ar' ? 'اللبان' : 'Frankincense', icon: '🌿' },
                { name: i18n.language === 'ar' ? 'الورد' : 'Rose', icon: '🌹' },
                { name: i18n.language === 'ar' ? 'العود' : 'Oud', icon: '🪵' },
                { name: i18n.language === 'ar' ? 'المسك' : 'Musk', icon: '✨' },
                { name: i18n.language === 'ar' ? 'إكليل الجبل' : 'Rosemary', icon: '🌿' },
              ].map((ingredient, idx) => (
                <div key={idx} className="bg-background/50 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">{ingredient.icon}</div>
                  <p className="text-sm font-medium text-foreground">{ingredient.name}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
