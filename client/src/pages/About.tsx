import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Card } from '@/components/ui/card';
import { Target, Eye, Award, Users, Globe, Leaf } from 'lucide-react';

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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <LanguageSwitcher />
            </div>
            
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
