import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { CheckCircle2, Beaker, Droplet, Wind, Save, Download } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Formulation Builder - Interactive pharmaceutical cosmetic formula creator
 */

interface Ingredient {
  id: string;
  name: string;
  nameAr: string;
  category: 'base' | 'active' | 'vitamin' | 'mineral';
  percentage: number;
  description: string;
  descriptionAr: string;
}

interface Fragrance {
  id: string;
  name: string;
  nameAr: string;
  notes: string;
  notesAr: string;
  intensity: number;
}

const INGREDIENTS: Ingredient[] = [
  // Base Ingredients
  { id: 'shea-butter', name: 'Shea Butter', nameAr: 'زبدة الشيا', category: 'base', percentage: 30, description: 'Rich moisturizing base', descriptionAr: 'قاعدة مرطبة غنية' },
  { id: 'jojoba-oil', name: 'Jojoba Oil', nameAr: 'زيت الجوجوبا', category: 'base', percentage: 25, description: 'Lightweight hydration', descriptionAr: 'ترطيب خفيف' },
  { id: 'coconut-oil', name: 'Coconut Oil', nameAr: 'زيت جوز الهند', category: 'base', percentage: 20, description: 'Deep nourishment', descriptionAr: 'تغذية عميقة' },
  
  // Active Ingredients
  { id: 'rose-extract', name: 'Rose Extract', nameAr: 'مستخلص الورد', category: 'active', percentage: 15, description: 'Antioxidant & soothing', descriptionAr: 'مضاد أكسدة ومهدئ' },
  { id: 'green-tea', name: 'Green Tea Extract', nameAr: 'مستخلص الشاي الأخضر', category: 'active', percentage: 12, description: 'Protective & refreshing', descriptionAr: 'حماية وانتعاش' },
  { id: 'aloe-vera', name: 'Aloe Vera', nameAr: 'الصبار', category: 'active', percentage: 10, description: 'Healing & calming', descriptionAr: 'شفاء وتهدئة' },
  
  // Vitamins
  { id: 'vitamin-e', name: 'Vitamin E', nameAr: 'فيتامين E', category: 'vitamin', percentage: 8, description: 'Antioxidant protection', descriptionAr: 'حماية مضادة للأكسدة' },
  { id: 'vitamin-c', name: 'Vitamin C', nameAr: 'فيتامين C', category: 'vitamin', percentage: 7, description: 'Brightening', descriptionAr: 'تفتيح' },
  { id: 'vitamin-b5', name: 'Vitamin B5', nameAr: 'فيتامين B5', category: 'vitamin', percentage: 6, description: 'Hydration boost', descriptionAr: 'تعزيز الترطيب' },
  
  // Minerals
  { id: 'zinc-oxide', name: 'Zinc Oxide', nameAr: 'أكسيد الزنك', category: 'mineral', percentage: 5, description: 'UV protection', descriptionAr: 'حماية من الأشعة فوق البنفسجية' },
  { id: 'magnesium', name: 'Magnesium', nameAr: 'المغنيسيوم', category: 'mineral', percentage: 4, description: 'Skin repair', descriptionAr: 'إصلاح البشرة' },
];

const FRAGRANCES: Fragrance[] = [
  { id: 'saffron', name: 'Omani Saffron', nameAr: 'الزعفران العماني', notes: 'Luxurious, warm', notesAr: 'فاخر، دافئ', intensity: 4 },
  { id: 'frankincense', name: 'Omani Frankincense', nameAr: 'اللبان العماني', notes: 'Woody, spiritual', notesAr: 'خشبي، روحاني', intensity: 3 },
  { id: 'rose', name: 'Omani Rose', nameAr: 'الورد العماني', notes: 'Floral, elegant', notesAr: 'زهري، أنيق', intensity: 3 },
  { id: 'oud', name: 'Omani Oud', nameAr: 'العود العماني', notes: 'Rich, deep', notesAr: 'غني، عميق', intensity: 5 },
  { id: 'musk', name: 'Omani Musk', nameAr: 'المسك العماني', notes: 'Soft, sensual', notesAr: 'ناعم، حسي', intensity: 2 },
  { id: 'unscented', name: 'Unscented', nameAr: 'بدون عطر', notes: 'Pure & natural', notesAr: 'نقي وطبيعي', intensity: 0 },
];

export default function FormulationBuilder() {
  const { t, i18n } = useTranslation();
  const [selectedIngredients, setSelectedIngredients] = useState<Set<string>>(
    new Set(['shea-butter', 'jojoba-oil', 'rose-extract', 'vitamin-e'])
  );
  const [selectedFragrance, setSelectedFragrance] = useState<string>('frankincense');
  const [formulaName, setFormulaName] = useState<string>('My Custom Formula');
  const [intensities, setIntensities] = useState<Record<string, number>>({
    'shea-butter': 30,
    'jojoba-oil': 25,
    'rose-extract': 15,
    'vitamin-e': 8,
  });

  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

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

  const updateIntensity = (id: string, value: number) => {
    setIntensities({ ...intensities, [id]: value });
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
      ingredients: selectedIngredientsData.map(ing => ({
        name: i18n.language === 'ar' ? ing.nameAr : ing.name,
        percentage: intensities[ing.id] || ing.percentage,
      })),
      fragrance: i18n.language === 'ar' ? selectedFragranceData?.nameAr : selectedFragranceData?.name,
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
                ? 'أنشئ تركيبتك الصيدلانية المخصصة من 43+ مكون طبيعي'
                : 'Create your custom pharmaceutical formulation from 43+ natural ingredients'}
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

            {/* Ingredients Section */}
            <Card className="p-6 shadow-luxury border-0">
              <div className="flex items-center gap-3 mb-6">
                <Droplet className="w-6 h-6 text-primary" />
                <h2 className="font-display text-2xl text-foreground">
                  {i18n.language === 'ar' ? 'المكونات' : 'Ingredients'}
                </h2>
              </div>

              <Tabs defaultValue="base" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-6">
                  <TabsTrigger value="base">
                    {i18n.language === 'ar' ? 'قاعدة' : 'Base'}
                  </TabsTrigger>
                  <TabsTrigger value="active">
                    {i18n.language === 'ar' ? 'نشط' : 'Active'}
                  </TabsTrigger>
                  <TabsTrigger value="vitamin">
                    {i18n.language === 'ar' ? 'فيتامينات' : 'Vitamins'}
                  </TabsTrigger>
                  <TabsTrigger value="mineral">
                    {i18n.language === 'ar' ? 'معادن' : 'Minerals'}
                  </TabsTrigger>
                </TabsList>

                {['base', 'active', 'vitamin', 'mineral'].map((category) => (
                  <TabsContent key={category} value={category} className="space-y-4">
                    {INGREDIENTS.filter((ing) => ing.category === category).map((ingredient) => (
                      <div key={ingredient.id} className="space-y-3 pb-4 border-b last:border-0">
                        <div className="flex items-center justify-between">
                          <label className="flex items-center gap-3 cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={selectedIngredients.has(ingredient.id)}
                              onChange={() => toggleIngredient(ingredient.id)}
                              className="w-5 h-5 rounded border-border cursor-pointer accent-primary"
                            />
                            <div>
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
                          <div className="ml-8 space-y-2">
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FRAGRANCES.map((fragrance) => (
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
                      <h3 className="font-semibold text-foreground">
                        {i18n.language === 'ar' ? fragrance.nameAr : fragrance.name}
                      </h3>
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

                  <p className="text-sm text-muted-foreground text-center mb-6">
                    {selectedIngredientsData.length} {i18n.language === 'ar' ? 'مكونات' : 'ingredients'} • {selectedFragranceData ? (i18n.language === 'ar' ? selectedFragranceData.nameAr : selectedFragranceData.name) : ''}
                  </p>

                  {/* Ingredient badges */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {selectedIngredientsData.slice(0, 3).map((ing) => (
                      <Badge key={ing.id} variant="secondary" className="text-xs">
                        {i18n.language === 'ar' ? ing.nameAr : ing.name}
                      </Badge>
                    ))}
                    {selectedIngredientsData.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{selectedIngredientsData.length - 3} {i18n.language === 'ar' ? 'المزيد' : 'more'}
                      </Badge>
                    )}
                  </div>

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
                      {i18n.language === 'ar' ? 'العطر' : 'Fragrance'}
                    </span>
                    <span className="font-semibold text-foreground">
                      {selectedFragranceData ? (i18n.language === 'ar' ? selectedFragranceData.nameAr : selectedFragranceData.name) : ''}
                    </span>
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
