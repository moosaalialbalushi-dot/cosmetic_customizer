import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'wouter';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building2, Mail, Phone, MapPin, User, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

/**
 * B2B Business Account Registration Page
 * For pharmaceutical companies, distributors, and contract manufacturing partners
 */

export default function B2BRegister() {
  const { t, i18n } = useTranslation();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const [formData, setFormData] = useState({
    companyName: '',
    businessType: '',
    contactPerson: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    businessDescription: '',
    estimatedVolume: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success(
        i18n.language === 'ar' 
          ? 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.' 
          : 'Your application has been submitted successfully! We will contact you soon.'
      );
      setIsSubmitting(false);
      // Redirect to home after 2 seconds
      setTimeout(() => setLocation('/'), 2000);
    }, 1500);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-muted py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Building2 className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
              {i18n.language === 'ar' ? 'تسجيل حساب تجاري' : 'Register Business Account'}
            </h1>
            <p className="text-lg text-muted-foreground">
              {i18n.language === 'ar' 
                ? 'انضم إلى شبكتنا من الشركات الرائدة في صناعة مستحضرات التجميل الصيدلانية'
                : 'Join our network of leading pharmaceutical cosmetics companies'}
            </p>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 shadow-luxury border-0">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Company Information */}
              <div>
                <h2 className="font-display text-2xl mb-6 text-foreground flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-primary" />
                  {i18n.language === 'ar' ? 'معلومات الشركة' : 'Company Information'}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">
                      {i18n.language === 'ar' ? 'اسم الشركة' : 'Company Name'} *
                    </Label>
                    <Input
                      id="companyName"
                      required
                      value={formData.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder={i18n.language === 'ar' ? 'أدخل اسم الشركة' : 'Enter company name'}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="businessType">
                      {i18n.language === 'ar' ? 'نوع العمل' : 'Business Type'} *
                    </Label>
                    <Select value={formData.businessType} onValueChange={(value) => handleChange('businessType', value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder={i18n.language === 'ar' ? 'اختر نوع العمل' : 'Select business type'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manufacturer">
                          {i18n.language === 'ar' ? 'مصنع' : 'Manufacturer'}
                        </SelectItem>
                        <SelectItem value="distributor">
                          {i18n.language === 'ar' ? 'موزع' : 'Distributor'}
                        </SelectItem>
                        <SelectItem value="retailer">
                          {i18n.language === 'ar' ? 'تاجر تجزئة' : 'Retailer'}
                        </SelectItem>
                        <SelectItem value="contract">
                          {i18n.language === 'ar' ? 'تصنيع تعاقدي' : 'Contract Manufacturing'}
                        </SelectItem>
                        <SelectItem value="other">
                          {i18n.language === 'ar' ? 'أخرى' : 'Other'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="font-display text-2xl mb-6 text-foreground flex items-center gap-3">
                  <User className="w-6 h-6 text-primary" />
                  {i18n.language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">
                      {i18n.language === 'ar' ? 'الشخص المسؤول' : 'Contact Person'} *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="contactPerson"
                        required
                        value={formData.contactPerson}
                        onChange={(e) => handleChange('contactPerson', e.target.value)}
                        placeholder={i18n.language === 'ar' ? 'الاسم الكامل' : 'Full name'}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">
                      {i18n.language === 'ar' ? 'البريد الإلكتروني' : 'Email'} *
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder={i18n.language === 'ar' ? 'example@company.com' : 'example@company.com'}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      {i18n.language === 'ar' ? 'رقم الهاتف' : 'Phone Number'} *
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder={i18n.language === 'ar' ? '+968 XXXX XXXX' : '+968 XXXX XXXX'}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="estimatedVolume">
                      {i18n.language === 'ar' ? 'الحجم المتوقع شهرياً' : 'Estimated Monthly Volume'}
                    </Label>
                    <Select value={formData.estimatedVolume} onValueChange={(value) => handleChange('estimatedVolume', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder={i18n.language === 'ar' ? 'اختر الحجم' : 'Select volume'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">
                          {i18n.language === 'ar' ? 'أقل من 1000 وحدة' : 'Less than 1,000 units'}
                        </SelectItem>
                        <SelectItem value="medium">
                          {i18n.language === 'ar' ? '1000 - 5000 وحدة' : '1,000 - 5,000 units'}
                        </SelectItem>
                        <SelectItem value="large">
                          {i18n.language === 'ar' ? '5000 - 10000 وحدة' : '5,000 - 10,000 units'}
                        </SelectItem>
                        <SelectItem value="enterprise">
                          {i18n.language === 'ar' ? 'أكثر من 10000 وحدة' : 'More than 10,000 units'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Location Information */}
              <div>
                <h2 className="font-display text-2xl mb-6 text-foreground flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  {i18n.language === 'ar' ? 'معلومات الموقع' : 'Location Information'}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="country">
                      {i18n.language === 'ar' ? 'الدولة' : 'Country'} *
                    </Label>
                    <Input
                      id="country"
                      required
                      value={formData.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                      placeholder={i18n.language === 'ar' ? 'عمان' : 'Oman'}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="city">
                      {i18n.language === 'ar' ? 'المدينة' : 'City'} *
                    </Label>
                    <Input
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder={i18n.language === 'ar' ? 'مسقط' : 'Muscat'}
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">
                      {i18n.language === 'ar' ? 'العنوان' : 'Address'} *
                    </Label>
                    <Input
                      id="address"
                      required
                      value={formData.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      placeholder={i18n.language === 'ar' ? 'العنوان الكامل' : 'Full address'}
                    />
                  </div>
                </div>
              </div>

              {/* Business Description */}
              <div>
                <h2 className="font-display text-2xl mb-6 text-foreground flex items-center gap-3">
                  <Briefcase className="w-6 h-6 text-primary" />
                  {i18n.language === 'ar' ? 'وصف العمل' : 'Business Description'}
                </h2>
                
                <div className="space-y-2">
                  <Label htmlFor="businessDescription">
                    {i18n.language === 'ar' 
                      ? 'أخبرنا عن احتياجاتك ومتطلباتك' 
                      : 'Tell us about your needs and requirements'}
                  </Label>
                  <Textarea
                    id="businessDescription"
                    value={formData.businessDescription}
                    onChange={(e) => handleChange('businessDescription', e.target.value)}
                    placeholder={i18n.language === 'ar' 
                      ? 'اشرح احتياجاتك من المنتجات، الكميات المطلوبة، والتركيبات المخصصة...' 
                      : 'Describe your product needs, required quantities, custom formulations...'}
                    rows={6}
                    className="resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full md:w-auto px-12"
                  disabled={isSubmitting}
                >
                  {isSubmitting 
                    ? (i18n.language === 'ar' ? 'جاري الإرسال...' : 'Submitting...') 
                    : (i18n.language === 'ar' ? 'إرسال الطلب' : 'Submit Application')}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
