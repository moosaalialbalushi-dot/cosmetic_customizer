import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Building2, CheckCircle2, Loader2 } from 'lucide-react';
import { useLocation } from 'wouter';

export default function B2BRegister() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    companyName: '',
    businessType: 'distributor' as 'distributor' | 'retailer' | 'brand_owner' | 'other',
    country: '',
    phone: '',
    estimatedMonthlyVolume: '',
    companyAddress: '',
    taxId: '',
    billingAddress: '',
  });

  const registerMutation = trpc.b2b.registerBusinessAccount.useMutation({
    onSuccess: () => {
      toast.success('Business account registration submitted successfully!', {
        description: 'Your application is under review. We will notify you once approved.',
      });
      setLocation('/b2b/dashboard');
    },
    onError: (error) => {
      toast.error('Registration failed', {
        description: error.message,
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md text-center">
          <h2 className="text-2xl font-display mb-4">Authentication Required</h2>
          <p className="text-muted-foreground mb-6">
            Please sign in to register a business account.
          </p>
          <Button onClick={() => window.location.href = '/api/oauth/login'}>
            Sign In
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Building2 className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
            B2B Business Registration
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join MCT Cosmo's contract manufacturing network. Create custom formulations, design labels, and order products tailored to your brand.
          </p>
        </div>

        {/* Registration Form */}
        <Card className="max-w-3xl mx-auto p-8 shadow-luxury border-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Information */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-foreground flex items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                  1
                </span>
                Company Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                    required
                    placeholder="Your Company Ltd."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessType">Business Type *</Label>
                  <Select
                    value={formData.businessType}
                    onValueChange={(value) => handleChange('businessType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="distributor">Distributor</SelectItem>
                      <SelectItem value="retailer">Retailer</SelectItem>
                      <SelectItem value="brand_owner">Brand Owner</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country *</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => handleChange('country', e.target.value)}
                    required
                    placeholder="United Arab Emirates"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                    placeholder="+971 50 123 4567"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxId">Tax ID / Trade License Number</Label>
                  <Input
                    id="taxId"
                    value={formData.taxId}
                    onChange={(e) => handleChange('taxId', e.target.value)}
                    placeholder="Optional"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estimatedMonthlyVolume">Estimated Monthly Volume</Label>
                  <Select
                    value={formData.estimatedMonthlyVolume}
                    onValueChange={(value) => handleChange('estimatedMonthlyVolume', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select volume range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1000">0 - 1,000 units</SelectItem>
                      <SelectItem value="1000-5000">1,000 - 5,000 units</SelectItem>
                      <SelectItem value="5000-10000">5,000 - 10,000 units</SelectItem>
                      <SelectItem value="10000+">10,000+ units</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyAddress">Company Address</Label>
                <Textarea
                  id="companyAddress"
                  value={formData.companyAddress}
                  onChange={(e) => handleChange('companyAddress', e.target.value)}
                  placeholder="Full company address including city, state, and postal code"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="billingAddress">Billing Address (if different)</Label>
                <Textarea
                  id="billingAddress"
                  value={formData.billingAddress}
                  onChange={(e) => handleChange('billingAddress', e.target.value)}
                  placeholder="Leave blank if same as company address"
                  rows={3}
                />
              </div>
            </div>

            {/* Benefits Section */}
            <div className="bg-muted rounded-lg p-6 space-y-4">
              <h3 className="font-display text-xl text-foreground">What You'll Get</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Custom formulation builder',
                  'Label design tools with 17-country compliance',
                  'Pharmacist-approved formulations',
                  'Volume pricing & MOQ flexibility',
                  'Priority production queue',
                  'Dedicated account manager',
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocation('/')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={registerMutation.isPending}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {registerMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Application'
                )}
              </Button>
            </div>
          </form>
        </Card>

        {/* Footer Note */}
        <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
          Your application will be reviewed by our team within 24-48 hours. You'll receive an email notification once your account is approved.
        </p>
      </div>
    </div>
  );
}
