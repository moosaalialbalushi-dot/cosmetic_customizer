import { useState, useMemo, useEffect } from 'react';
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { CheckCircle2, Droplet, Flower2, Wind } from 'lucide-react';

/**
 * Design System: Luxury Minimalism with Interactive Depth
 * - Playfair Display for headings (serif, elegant)
 * - Poppins for body text (clean, modern)
 * - Rose gold accent color (oklch 0.7 0.15 35)
 * - Soft cream background (oklch 0.98 0.01 65)
 * - Subtle shadows and smooth transitions
 */

interface Ingredient {
  id: string;
  name: string;
  category: 'base' | 'active' | 'texture';
  percentage: number;
  description: string;
  color: string;
}

interface Perfume {
  id: string;
  name: string;
  notes: string;
  intensity: number;
  color: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    id: 'shea-butter',
    name: 'Shea Butter',
    category: 'base',
    percentage: 30,
    description: 'Rich moisturizing base',
    color: 'bg-amber-100',
  },
  {
    id: 'jojoba-oil',
    name: 'Jojoba Oil',
    category: 'base',
    percentage: 25,
    description: 'Lightweight hydration',
    color: 'bg-yellow-100',
  },
  {
    id: 'rose-extract',
    name: 'Rose Extract',
    category: 'active',
    percentage: 15,
    description: 'Antioxidant & soothing',
    color: 'bg-rose-100',
  },
  {
    id: 'green-tea',
    name: 'Green Tea Extract',
    category: 'active',
    percentage: 12,
    description: 'Protective & refreshing',
    color: 'bg-green-100',
  },
  {
    id: 'vitamin-e',
    name: 'Vitamin E',
    category: 'active',
    percentage: 8,
    description: 'Antioxidant protection',
    color: 'bg-orange-100',
  },
  {
    id: 'silk-powder',
    name: 'Silk Powder',
    category: 'texture',
    percentage: 5,
    description: 'Silky smooth finish',
    color: 'bg-slate-100',
  },
  {
    id: 'mica',
    name: 'Natural Mica',
    category: 'texture',
    percentage: 5,
    description: 'Subtle shimmer',
    color: 'bg-zinc-100',
  },
];

const PERFUMES: Perfume[] = [
  {
    id: 'rose-lavender',
    name: 'Rose & Lavender',
    notes: 'Floral, calming',
    intensity: 3,
    color: 'from-rose-300 to-purple-300',
  },
  {
    id: 'citrus-bloom',
    name: 'Citrus Bloom',
    notes: 'Fresh, energizing',
    intensity: 4,
    color: 'from-yellow-300 to-orange-300',
  },
  {
    id: 'vanilla-musk',
    name: 'Vanilla Musk',
    notes: 'Warm, sensual',
    intensity: 2,
    color: 'from-amber-200 to-amber-300',
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    notes: 'Clean, crisp',
    intensity: 3,
    color: 'from-cyan-200 to-blue-300',
  },
  {
    id: 'unscented',
    name: 'Unscented',
    notes: 'Pure & natural',
    intensity: 0,
    color: 'from-slate-200 to-slate-300',
  },
];

export default function Home() {
  const { t, i18n } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  
  const [selectedIngredients, setSelectedIngredients] = useState<Set<string>>(
    new Set(['shea-butter', 'jojoba-oil', 'rose-extract', 'green-tea'])
  );
  const [selectedPerfume, setSelectedPerfume] = useState<string>('rose-lavender');
  const [customName, setCustomName] = useState<string>('My Custom Formula');
  const [intensities, setIntensities] = useState<Record<string, number>>({
    'shea-butter': 30,
    'jojoba-oil': 25,
    'rose-extract': 15,
    'green-tea': 12,
  });

  const selectedIngredientsData = useMemo(
    () => INGREDIENTS.filter((ing) => selectedIngredients.has(ing.id)),
    [selectedIngredients]
  );

  const selectedPerfumeData = useMemo(
    () => PERFUMES.find((p) => p.id === selectedPerfume),
    [selectedPerfume]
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

  const updateIntensity = (id: string, value: number) => {
    setIntensities({ ...intensities, [id]: value });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <LanguageSwitcher />
            </div>
            <h1 className="font-display text-5xl md:text-6xl mb-6 text-foreground leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Hero Image */}
          <div className="mt-16 relative">
            <img
              src="/images/hero-banner.jpg"
              alt="Luxury cosmetic product"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-luxury-lg"
            />
          </div>
        </div>
      </section>

      {/* Main Customizer Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Customization Controls */}
          <div className="lg:col-span-2 space-y-8">
            {/* Product Name */}
            <Card className="p-6 shadow-luxury border-0">
              <h2 className="font-display text-2xl mb-4 text-foreground">Product Name</h2>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                placeholder="Enter product name"
              />
            </Card>

            {/* Ingredients Section */}
            <Card className="p-6 shadow-luxury border-0">
              <div className="flex items-center gap-3 mb-6">
                <Droplet className="w-6 h-6 text-primary" />
                <h2 className="font-display text-2xl text-foreground">Ingredients</h2>
              </div>

              <Tabs defaultValue="base" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="base">Base</TabsTrigger>
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="texture">Texture</TabsTrigger>
                </TabsList>

                {['base', 'active', 'texture'].map((category) => (
                  <TabsContent key={category} value={category} className="space-y-4">
                    {INGREDIENTS.filter((ing) => ing.category === category).map((ingredient) => (
                      <div key={ingredient.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="flex items-center gap-3 cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={selectedIngredients.has(ingredient.id)}
                              onChange={() => toggleIngredient(ingredient.id)}
                              className="w-5 h-5 rounded border-border cursor-pointer accent-primary"
                            />
                            <div>
                              <p className="font-semibold text-foreground">{ingredient.name}</p>
                              <p className="text-sm text-muted-foreground">{ingredient.description}</p>
                            </div>
                          </label>
                          {selectedIngredients.has(ingredient.id) && (
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          )}
                        </div>

                        {selectedIngredients.has(ingredient.id) && (
                          <div className="ml-8 space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-muted-foreground">Intensity</span>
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
                  Total Formula: <span className="font-semibold text-foreground">{totalPercentage}%</span>
                </p>
              </div>
            </Card>

            {/* Perfume Section */}
            <Card className="p-6 shadow-luxury border-0">
              <div className="flex items-center gap-3 mb-6">
                <Wind className="w-6 h-6 text-primary" />
                <h2 className="font-display text-2xl text-foreground">Fragrance</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PERFUMES.map((perfume) => (
                  <button
                    key={perfume.id}
                    onClick={() => setSelectedPerfume(perfume.id)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                      selectedPerfume === perfume.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50 bg-card'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{perfume.name}</h3>
                      {selectedPerfume === perfume.id && (
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{perfume.notes}</p>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 w-2 rounded-full ${
                            i < perfume.intensity ? 'bg-primary' : 'bg-border'
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Sidebar - Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Product Preview */}
              <Card className="p-8 shadow-luxury-lg border-0 bg-gradient-to-br from-card to-muted">
                <div className="flex flex-col items-center justify-center">
                  <div className="relative w-40 h-40 mb-6">
                    {/* Circular product display */}
                    <div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${
                        selectedPerfumeData?.color || 'from-slate-200 to-slate-300'
                      } shadow-luxury flex items-center justify-center`}
                    >
                      <Flower2 className="w-16 h-16 text-foreground/30" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl text-center text-foreground mb-2">
                    {customName}
                  </h3>

                  <p className="text-sm text-muted-foreground text-center mb-6">
                    {selectedIngredientsData.length} ingredients • {selectedPerfumeData?.name}
                  </p>

                  {/* Ingredient badges */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {selectedIngredientsData.slice(0, 3).map((ing) => (
                      <Badge key={ing.id} variant="secondary" className="text-xs">
                        {ing.name}
                      </Badge>
                    ))}
                    {selectedIngredientsData.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{selectedIngredientsData.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="w-full space-y-3">
                    {isAuthenticated ? (
                      <>
                        <div className="space-y-2">
                          <Button 
                            className="w-full bg-gradient-accent text-white font-semibold"
                            onClick={() => setLocation('/b2b/formulations/pharmaceutical')}
                          >
                            {t('b2b.pharmaceuticalFormula')}
                          </Button>
                          <Button 
                            className="w-full" 
                            variant="outline"
                            onClick={() => setLocation('/b2b/formulations/new')}
                          >
                            {t('b2b.standardFormula')}
                          </Button>
                        </div>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => setLocation('/b2b/formulations')}
                        >
                          {t('b2b.formulations')}
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                          onClick={() => window.location.href = '/api/oauth/login'}
                        >
                          Sign In to Create
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => setLocation('/b2b/register')}
                        >
                          Register B2B Account
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>

              {/* Formula Summary */}
              <Card className="p-6 shadow-luxury border-0">
                <h3 className="font-display text-lg mb-4 text-foreground">Formula Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Ingredients</span>
                    <span className="font-semibold text-foreground">{selectedIngredientsData.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Formula Completeness</span>
                    <span className="font-semibold text-foreground">{Math.min(100, totalPercentage)}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Fragrance</span>
                    <span className="font-semibold text-foreground">{selectedPerfumeData?.name}</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-2 mt-4">
                    <div
                      className="bg-gradient-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, totalPercentage)}%` }}
                    ></div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-center mb-12 text-foreground">Why Choose Custom Formulas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Droplet className="w-8 h-8" />,
                title: 'Premium Ingredients',
                description: 'Handpicked natural ingredients for optimal results',
              },
              {
                icon: <Flower2 className="w-8 h-8" />,
                title: 'Personalized Blends',
                description: 'Create formulas tailored to your unique needs',
              },
              {
                icon: <Wind className="w-8 h-8" />,
                title: 'Signature Scents',
                description: 'Choose from luxury fragrances or go unscented',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 shadow-luxury border-0 text-center hover:shadow-luxury-lg transition-shadow">
                <div className="flex justify-center mb-4 text-primary">{feature.icon}</div>
                <h3 className="font-display text-xl mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients Showcase */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="font-display text-4xl text-center mb-12 text-foreground">Our Ingredient Library</h2>
        <img
          src="/images/ingredient-showcase.jpg"
          alt="Natural cosmetic ingredients"
          className="w-full max-w-2xl mx-auto rounded-2xl shadow-luxury-lg mb-12"
        />
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg text-muted-foreground mb-4">
            We source only the finest natural ingredients from sustainable suppliers around the world.
          </p>
          <p className="text-muted-foreground">
            Each ingredient is carefully selected for its purity, efficacy, and environmental impact.
          </p>
        </div>
      </section>

      {/* Perfume Showcase */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-center mb-12 text-foreground">Signature Fragrances</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <img
              src="/images/perfume-essence.jpg"
              alt="Luxury perfume bottle"
              className="rounded-2xl shadow-luxury-lg"
            />
            <div>
              <h3 className="font-display text-3xl mb-6 text-foreground">Crafted Aromas</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our collection of premium fragrances is designed to complement your custom formulas perfectly.
              </p>
              <ul className="space-y-3">
                {PERFUMES.map((perfume) => (
                  <li key={perfume.id} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="text-foreground font-medium">{perfume.name}</span>
                    <span className="text-muted-foreground text-sm">— {perfume.notes}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
