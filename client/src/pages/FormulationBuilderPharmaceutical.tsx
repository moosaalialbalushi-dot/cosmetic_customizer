import { useState, useMemo } from 'react';
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Beaker, CheckCircle2, AlertCircle, Loader2, Plus, Trash2, Sparkles, Baby, Users, UserCheck } from 'lucide-react';
import { useLocation } from 'wouter';

interface SelectedIngredient {
  ingredientId: number;
  name: string;
  category: string;
  percentage: number;
  safeMin: number;
  safeMax: number;
  customName?: string;
}

const PRODUCT_TYPES = [
  { value: 'therapeutic_soap', label: 'Therapeutic Soap (صابون علاجي)' },
  { value: 'medical_lotion', label: 'Medical Lotion (لوشن طبي)' },
  { value: 'shower_gel', label: 'Shower Gel (شاور جل)' },
  { value: 'body_scrub', label: 'Body Scrub (مقشر)' },
  { value: 'exfoliating_beads', label: 'Exfoliating Beads (حبيبات تقشير)' },
  { value: 'pain_relief_cream', label: 'Pain Relief Cream' },
  { value: 'body_lotion', label: 'Body Lotion' },
  { value: 'face_cream', label: 'Face Cream' },
];

const AGE_GROUPS = [
  { value: 'children', label: 'Children (أطفال)', icon: Baby },
  { value: 'adults', label: 'Adults (بالغين)', icon: Users },
  { value: 'elderly', label: 'Elderly (كبار السن)', icon: UserCheck },
  { value: 'all_ages', label: 'All Ages (جميع الأعمار)', icon: Users },
];

const THERAPEUTIC_PURPOSES = [
  { value: 'therapeutic', label: 'Therapeutic (علاجي)' },
  { value: 'cosmetic', label: 'Cosmetic (تجميلي)' },
  { value: 'protective', label: 'Protective (وقائي)' },
];

export default function FormulationBuilderPharmaceutical() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const [formulaName, setFormulaName] = useState('');
  const [productType, setProductType] = useState<string>('therapeutic_soap');
  const [ageGroup, setAgeGroup] = useState<string>('all_ages');
  const [therapeuticPurpose, setTherapeuticPurpose] = useState<string>('cosmetic');
  const [targetCountry, setTargetCountry] = useState('Oman');
  const [phLevel, setPhLevel] = useState<number>(7);
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [customFragrance, setCustomFragrance] = useState('');
  const [showCustomFragrance, setShowCustomFragrance] = useState(false);
  const [requiresHealthLicense, setRequiresHealthLicense] = useState(false);

  const { data: businessAccount } = trpc.b2b.getMyBusinessAccount.useQuery();
  const { data: ingredients = [], isLoading: loadingIngredients } = trpc.b2b.getIngredients.useQuery();

  const createMutation = trpc.b2b.createFormulation.useMutation({
    onSuccess: () => {
      toast.success('Pharmaceutical formulation created successfully!');
      setLocation('/b2b/formulations');
    },
    onError: (error) => {
      toast.error('Failed to create formulation', {
        description: error.message,
      });
    },
  });

  // Group ingredients by category
  const ingredientsByCategory = useMemo(() => {
    const grouped: Record<string, typeof ingredients> = {};
    ingredients.forEach(ing => {
      if (!grouped[ing.category]) {
        grouped[ing.category] = [];
      }
      grouped[ing.category].push(ing);
    });
    return grouped;
  }, [ingredients]);

  const totalPercentage = useMemo(() => {
    return selectedIngredients.reduce((sum, ing) => sum + ing.percentage, 0);
  }, [selectedIngredients]);

  const isValidFormula = useMemo(() => {
    return totalPercentage >= 99 && totalPercentage <= 101;
  }, [totalPercentage]);

  const addIngredient = (ingredientId: number) => {
    const ingredient = ingredients.find(ing => ing.id === ingredientId);
    if (!ingredient) return;

    if (selectedIngredients.some(ing => ing.ingredientId === ingredientId)) {
      toast.error('Ingredient already added');
      return;
    }

    setSelectedIngredients(prev => [...prev, {
      ingredientId: ingredient.id,
      name: ingredient.name,
      category: ingredient.category,
      percentage: parseFloat(ingredient.defaultPercentage),
      safeMin: parseFloat(ingredient.safeMinPercentage),
      safeMax: parseFloat(ingredient.safeMaxPercentage),
    }]);
  };

  const addCustomIngredient = () => {
    const customName = prompt('Enter custom ingredient name:');
    if (!customName) return;

    const customId = -Date.now(); // Negative ID for custom ingredients
    setSelectedIngredients(prev => [...prev, {
      ingredientId: customId,
      name: 'Custom Ingredient',
      category: 'custom',
      percentage: 5,
      safeMin: 0,
      safeMax: 100,
      customName,
    }]);
    toast.success(`Custom ingredient "${customName}" added`);
  };

  const removeIngredient = (ingredientId: number) => {
    setSelectedIngredients(prev => prev.filter(ing => ing.ingredientId !== ingredientId));
  };

  const updatePercentage = (ingredientId: number, percentage: number) => {
    setSelectedIngredients(prev => prev.map(ing =>
      ing.ingredientId === ingredientId ? { ...ing, percentage } : ing
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidFormula) {
      toast.error('Invalid formula', {
        description: 'Total percentage must be between 99% and 101%',
      });
      return;
    }

    if (!businessAccount) {
      toast.error('Business account required', {
        description: 'Please register your business account first',
      });
      return;
    }

    createMutation.mutate({
      name: formulaName,
      productType: productType as any,
      ageGroup: ageGroup as any,
      therapeuticPurpose: therapeuticPurpose as any,
      targetCountry,
      phLevel: phLevel.toString(),
      ingredients: selectedIngredients.map(ing => ({
        ingredientId: ing.ingredientId > 0 ? ing.ingredientId : undefined,
        percentage: ing.percentage,
        customName: ing.customName,
      })),
      customFragrance: showCustomFragrance ? customFragrance : undefined,
      healthLicenseStatus: requiresHealthLicense ? 'pending' : 'not_required',
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md text-center">
          <h2 className="text-2xl font-display mb-4">Authentication Required</h2>
          <Button onClick={() => window.location.href = '/api/oauth/login'}>
            Sign In
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-3xl text-foreground">Pharmaceutical Formulation Builder</h1>
            <p className="text-muted-foreground">Create custom therapeutic cosmetics with Omani natural ingredients</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Basic Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <Card className="p-6">
                <h2 className="font-display text-xl mb-4">Basic Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="formulaName">Formula Name *</Label>
                    <Input
                      id="formulaName"
                      value={formulaName}
                      onChange={(e) => setFormulaName(e.target.value)}
                      placeholder="e.g., Therapeutic Eczema Soap"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="productType">Product Type *</Label>
                      <Select value={productType} onValueChange={setProductType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {PRODUCT_TYPES.map(type => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="targetCountry">Target Country *</Label>
                      <Input
                        id="targetCountry"
                        value={targetCountry}
                        onChange={(e) => setTargetCountry(e.target.value)}
                        placeholder="Oman"
                        required
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Age Group & Purpose */}
              <Card className="p-6">
                <h2 className="font-display text-xl mb-4">Target Demographics</h2>
                <div className="space-y-4">
                  <div>
                    <Label>Age Group *</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {AGE_GROUPS.map(age => {
                        const Icon = age.icon;
                        return (
                          <button
                            key={age.value}
                            type="button"
                            onClick={() => setAgeGroup(age.value)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              ageGroup === age.value
                                ? 'border-primary bg-primary/5'
                                : 'border-border hover:border-primary/50'
                            }`}
                          >
                            <Icon className="w-5 h-5 mx-auto mb-2" />
                            <p className="text-sm font-medium">{age.label}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="therapeuticPurpose">Therapeutic Purpose *</Label>
                    <Select value={therapeuticPurpose} onValueChange={setTherapeuticPurpose}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {THERAPEUTIC_PURPOSES.map(purpose => (
                          <SelectItem key={purpose.value} value={purpose.value}>
                            {purpose.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="healthLicense"
                      checked={requiresHealthLicense}
                      onCheckedChange={(checked) => setRequiresHealthLicense(checked as boolean)}
                    />
                    <Label htmlFor="healthLicense" className="cursor-pointer">
                      Requires Health Ministry License (يتطلب ترخيص وزارة الصحة)
                    </Label>
                  </div>
                </div>
              </Card>

              {/* Ingredients Selection */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl">Ingredients Library</h2>
                  <Button type="button" variant="outline" size="sm" onClick={addCustomIngredient}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Custom
                  </Button>
                </div>

                {loadingIngredients ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : (
                  <Tabs defaultValue="omani_natural" className="w-full">
                    <TabsList className="grid w-full grid-cols-6">
                      <TabsTrigger value="omani_natural">Omani</TabsTrigger>
                      <TabsTrigger value="vitamin">Vitamins</TabsTrigger>
                      <TabsTrigger value="mineral">Minerals</TabsTrigger>
                      <TabsTrigger value="nutraceutical">Nutri</TabsTrigger>
                      <TabsTrigger value="exfoliant">Exfoliant</TabsTrigger>
                      <TabsTrigger value="base">Base</TabsTrigger>
                    </TabsList>

                    {Object.keys(ingredientsByCategory).map(category => (
                      <TabsContent key={category} value={category} className="space-y-2">
                        {ingredientsByCategory[category]?.map(ingredient => (
                          <div
                            key={ingredient.id}
                            className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-sm">{ingredient.name}</p>
                              <p className="text-xs text-muted-foreground">{ingredient.description}</p>
                            </div>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => addIngredient(ingredient.id)}
                              disabled={selectedIngredients.some(ing => ing.ingredientId === ingredient.id)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </TabsContent>
                    ))}
                  </Tabs>
                )}
              </Card>

              {/* Custom Fragrance */}
              <Card className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Checkbox
                    id="customFragrance"
                    checked={showCustomFragrance}
                    onCheckedChange={(checked) => setShowCustomFragrance(checked as boolean)}
                  />
                  <Label htmlFor="customFragrance" className="cursor-pointer">
                    Add Custom Fragrance (عطر مخصص)
                  </Label>
                </div>
                {showCustomFragrance && (
                  <Input
                    value={customFragrance}
                    onChange={(e) => setCustomFragrance(e.target.value)}
                    placeholder="Enter custom fragrance name"
                  />
                )}
              </Card>
            </div>

            {/* Right Column - Selected Ingredients & Summary */}
            <div className="space-y-6">
              {/* Formula Summary */}
              <Card className="p-6 sticky top-8">
                <h2 className="font-display text-xl mb-4">Formula Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Percentage</span>
                    <span className={`font-semibold ${isValidFormula ? 'text-green-600' : 'text-destructive'}`}>
                      {totalPercentage.toFixed(2)}%
                    </span>
                  </div>

                  <div className="w-full bg-border rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        isValidFormula ? 'bg-green-500' : 'bg-destructive'
                      }`}
                      style={{ width: `${Math.min(100, totalPercentage)}%` }}
                    />
                  </div>

                  {!isValidFormula && (
                    <div className="flex items-start gap-2 text-sm text-destructive">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Formula must total 99-101%</span>
                    </div>
                  )}

                  <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Ingredients</span>
                      <span className="font-medium">{selectedIngredients.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Age Group</span>
                      <span className="font-medium capitalize">{ageGroup.replace('_', ' ')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Purpose</span>
                      <span className="font-medium capitalize">{therapeuticPurpose}</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!isValidFormula || createMutation.isPending}
                  >
                    {createMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                    )}
                    Submit for Review
                  </Button>
                </div>
              </Card>

              {/* Selected Ingredients */}
              {selectedIngredients.length > 0 && (
                <Card className="p-6">
                  <h3 className="font-display text-lg mb-4">Selected Ingredients</h3>
                  <div className="space-y-4">
                    {selectedIngredients.map(ing => (
                      <div key={ing.ingredientId} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{ing.customName || ing.name}</p>
                            <Badge variant="secondary" className="text-xs mt-1">
                              {ing.category}
                            </Badge>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => removeIngredient(ing.ingredientId)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Percentage</span>
                            <span className="font-semibold">{ing.percentage.toFixed(2)}%</span>
                          </div>
                          <Slider
                            value={[ing.percentage]}
                            onValueChange={(value) => updatePercentage(ing.ingredientId, value[0])}
                            min={ing.safeMin}
                            max={ing.safeMax}
                            step={0.1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Min: {ing.safeMin}%</span>
                            <span>Max: {ing.safeMax}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
