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
import { toast } from 'sonner';
import { Beaker, CheckCircle2, AlertCircle, Loader2, Plus, Trash2 } from 'lucide-react';
import { useLocation } from 'wouter';

interface SelectedIngredient {
  ingredientId: number;
  name: string;
  category: string;
  percentage: number;
  safeMin: number;
  safeMax: number;
}

export default function FormulationBuilder() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const [formulaName, setFormulaName] = useState('');
  const [productType, setProductType] = useState<string>('shampoo');
  const [targetCountry, setTargetCountry] = useState('');
  const [phLevel, setPhLevel] = useState<number>(7);
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);

  const { data: businessAccount } = trpc.b2b.getMyBusinessAccount.useQuery();
  const { data: ingredients = [], isLoading: loadingIngredients } = trpc.b2b.getIngredients.useQuery();

  const createMutation = trpc.b2b.createFormulation.useMutation({
    onSuccess: () => {
      toast.success('Formulation created successfully!');
      setLocation('/b2b/formulations');
    },
    onError: (error) => {
      toast.error('Failed to create formulation', {
        description: error.message,
      });
    },
  });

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

    if (selectedIngredients.length === 0) {
      toast.error('No ingredients selected');
      return;
    }

    createMutation.mutate({
      name: formulaName,
      productType: productType as any,
      ingredients: selectedIngredients.map(ing => ({
        ingredientId: ing.ingredientId,
        percentage: ing.percentage,
      })),
      targetCountry,
      phLevel: phLevel.toString(),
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

  if (!businessAccount || businessAccount.status !== 'approved') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md text-center">
          <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-display mb-4">Business Account Required</h2>
          <p className="text-muted-foreground mb-6">
            {!businessAccount 
              ? 'You need an approved business account to create formulations.'
              : 'Your business account is pending approval.'}
          </p>
          <Button onClick={() => setLocation('/b2b/register')}>
            {!businessAccount ? 'Register Business Account' : 'View Status'}
          </Button>
        </Card>
      </div>
    );
  }

  const ingredientsByCategory = useMemo(() => {
    const grouped: Record<string, typeof ingredients> = {
      base: [],
      active: [],
      texture: [],
      preservative: [],
      fragrance: [],
    };
    ingredients.forEach(ing => {
      if (grouped[ing.category]) {
        grouped[ing.category].push(ing);
      }
    });
    return grouped;
  }, [ingredients]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Beaker className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl text-foreground">Formulation Builder</h1>
              <p className="text-muted-foreground">Create custom cosmetic formulations with our ingredient library</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <Card className="p-6">
                <h2 className="font-display text-xl mb-4">Basic Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="formulaName">Formula Name *</Label>
                    <Input
                      id="formulaName"
                      value={formulaName}
                      onChange={(e) => setFormulaName(e.target.value)}
                      required
                      placeholder="My Custom Shampoo"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="productType">Product Type *</Label>
                    <Select value={productType} onValueChange={setProductType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shampoo">Shampoo</SelectItem>
                        <SelectItem value="conditioner">Conditioner</SelectItem>
                        <SelectItem value="shower_gel">Shower Gel</SelectItem>
                        <SelectItem value="soap">Soap</SelectItem>
                        <SelectItem value="detergent">Detergent</SelectItem>
                        <SelectItem value="body_lotion">Body Lotion</SelectItem>
                        <SelectItem value="face_cream">Face Cream</SelectItem>
                        <SelectItem value="pain_relief_lotion">Pain Relief Lotion</SelectItem>
                        <SelectItem value="pain_relief_cream">Pain Relief Cream</SelectItem>
                        <SelectItem value="muscle_relaxer_cream">Muscle Relaxer Cream</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetCountry">Target Country *</Label>
                    <Input
                      id="targetCountry"
                      value={targetCountry}
                      onChange={(e) => setTargetCountry(e.target.value)}
                      required
                      placeholder="United Arab Emirates"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phLevel">pH Level: {phLevel.toFixed(1)}</Label>
                    <Slider
                      id="phLevel"
                      value={[phLevel]}
                      onValueChange={(value) => setPhLevel(value[0])}
                      min={3}
                      max={11}
                      step={0.1}
                      className="pt-2"
                    />
                  </div>
                </div>
              </Card>

              {/* Ingredient Selection */}
              <Card className="p-6">
                <h2 className="font-display text-xl mb-4">Ingredient Library</h2>
                
                {loadingIngredients ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                  </div>
                ) : (
                  <Tabs defaultValue="base">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="base">Base</TabsTrigger>
                      <TabsTrigger value="active">Active</TabsTrigger>
                      <TabsTrigger value="texture">Texture</TabsTrigger>
                      <TabsTrigger value="preservative">Preservative</TabsTrigger>
                      <TabsTrigger value="fragrance">Fragrance</TabsTrigger>
                    </TabsList>

                    {Object.entries(ingredientsByCategory).map(([category, categoryIngredients]) => (
                      <TabsContent key={category} value={category} className="space-y-2 mt-4">
                        {categoryIngredients.length === 0 ? (
                          <p className="text-sm text-muted-foreground text-center py-4">
                            No ingredients available in this category
                          </p>
                        ) : (
                          categoryIngredients.map(ingredient => (
                            <div
                              key={ingredient.id}
                              className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-foreground">{ingredient.name}</p>
                                <p className="text-sm text-muted-foreground">{ingredient.description}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Safe range: {ingredient.safeMinPercentage}% - {ingredient.safeMaxPercentage}%
                                </p>
                              </div>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => addIngredient(ingredient.id)}
                                disabled={selectedIngredients.some(ing => ing.ingredientId === ingredient.id)}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add
                              </Button>
                            </div>
                          ))
                        )}
                      </TabsContent>
                    ))}
                  </Tabs>
                )}
              </Card>

              {/* Selected Ingredients */}
              {selectedIngredients.length > 0 && (
                <Card className="p-6">
                  <h2 className="font-display text-xl mb-4">Selected Ingredients</h2>
                  <div className="space-y-4">
                    {selectedIngredients.map(ingredient => (
                      <div key={ingredient.ingredientId} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-foreground">{ingredient.name}</p>
                              <Badge variant="secondary" className="text-xs">
                                {ingredient.category}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Safe range: {ingredient.safeMin}% - {ingredient.safeMax}%
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-primary min-w-[50px] text-right">
                              {ingredient.percentage.toFixed(1)}%
                            </span>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => removeIngredient(ingredient.ingredientId)}
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                        <Slider
                          value={[ingredient.percentage]}
                          onValueChange={(value) => updatePercentage(ingredient.ingredientId, value[0])}
                          min={ingredient.safeMin}
                          max={ingredient.safeMax}
                          step={0.1}
                          className="w-full"
                        />
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar - Formula Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-4 space-y-4">
                <Card className="p-6">
                  <h3 className="font-display text-lg mb-4">Formula Summary</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Total Percentage</span>
                        <span className={`font-semibold ${isValidFormula ? 'text-green-600' : 'text-destructive'}`}>
                          {totalPercentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-border rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isValidFormula ? 'bg-green-600' : 'bg-destructive'
                          }`}
                          style={{ width: `${Math.min(100, totalPercentage)}%` }}
                        />
                      </div>
                      {!isValidFormula && totalPercentage > 0 && (
                        <p className="text-xs text-destructive mt-2">
                          Must be between 99% and 101%
                        </p>
                      )}
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ingredients</span>
                        <span className="font-medium">{selectedIngredients.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Product Type</span>
                        <span className="font-medium capitalize">{productType.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">pH Level</span>
                        <span className="font-medium">{phLevel.toFixed(1)}</span>
                      </div>
                    </div>

                    {isValidFormula && (
                      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-950/20 p-3 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                        <span>Formula is balanced and ready</span>
                      </div>
                    )}
                  </div>
                </Card>

                <Button
                  type="submit"
                  disabled={!isValidFormula || selectedIngredients.length === 0 || createMutation.isPending}
                  className="w-full"
                >
                  {createMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Formulation'
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation('/b2b/formulations')}
                  className="w-full"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
