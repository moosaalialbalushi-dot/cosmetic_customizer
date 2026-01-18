import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

/**
 * Contact Page - Contact form and information
 */

export default function Contact() {
  const { i18n } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission to database/email
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Mail className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-display text-5xl md:text-6xl mb-6 text-foreground">
              {i18n.language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </h1>
            <p className="text-xl text-muted-foreground">
              {i18n.language === 'ar'
                ? 'نحن هنا للإجابة على استفساراتك ومساعدتك في تحقيق أهدافك'
                : 'We are here to answer your questions and help you achieve your goals'}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 shadow-luxury border-0">
              <h2 className="font-display text-3xl mb-6 text-foreground">
                {i18n.language === 'ar' ? 'أرسل لنا رسالة' : 'Send Us a Message'}
              </h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-primary/10 border border-primary rounded-lg flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-foreground">
                    {i18n.language === 'ar'
                      ? 'شكراً لتواصلك! سنرد عليك في أقرب وقت ممكن.'
                      : 'Thank you for contacting us! We will respond as soon as possible.'}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {i18n.language === 'ar' ? 'الاسم *' : 'Name *'}
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={i18n.language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {i18n.language === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}
                    </label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={i18n.language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {i18n.language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                    </label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={i18n.language === 'ar' ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {i18n.language === 'ar' ? 'نوع الاستفسار *' : 'Inquiry Type *'}
                    </label>
                    <Select
                      required
                      value={formData.inquiryType}
                      onValueChange={(value) => setFormData({ ...formData, inquiryType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={i18n.language === 'ar' ? 'اختر نوع الاستفسار' : 'Select inquiry type'} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b2b">
                          {i18n.language === 'ar' ? 'استفسار B2B' : 'B2B Inquiry'}
                        </SelectItem>
                        <SelectItem value="partnership">
                          {i18n.language === 'ar' ? 'شراكة' : 'Partnership'}
                        </SelectItem>
                        <SelectItem value="general">
                          {i18n.language === 'ar' ? 'استفسار عام' : 'General Inquiry'}
                        </SelectItem>
                        <SelectItem value="support">
                          {i18n.language === 'ar' ? 'دعم فني' : 'Technical Support'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {i18n.language === 'ar' ? 'الرسالة *' : 'Message *'}
                  </label>
                  <Textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={i18n.language === 'ar' ? 'أدخل رسالتك هنا...' : 'Enter your message here...'}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Send className="w-5 h-5 mr-2" />
                  {i18n.language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6 shadow-luxury border-0">
              <h3 className="font-display text-2xl mb-4 text-foreground">
                {i18n.language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </p>
                    <a href="mailto:info@innovationspace.om" className="text-muted-foreground hover:text-primary transition-colors">
                      info@innovationspace.om
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'الهاتف' : 'Phone'}
                    </p>
                    <a href="tel:+96824123456" className="text-muted-foreground hover:text-primary transition-colors">
                      +968 24 123 456
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      {i18n.language === 'ar' ? 'العنوان' : 'Address'}
                    </p>
                    <p className="text-muted-foreground">
                      {i18n.language === 'ar'
                        ? 'مسقط، سلطنة عمان'
                        : 'Muscat, Sultanate of Oman'}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-luxury border-0 bg-primary/5">
              <h3 className="font-display text-xl mb-3 text-foreground">
                {i18n.language === 'ar' ? 'ساعات العمل' : 'Business Hours'}
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">
                    {i18n.language === 'ar' ? 'الأحد - الخميس:' : 'Sunday - Thursday:'}
                  </span>{' '}
                  8:00 AM - 5:00 PM
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    {i18n.language === 'ar' ? 'الجمعة - السبت:' : 'Friday - Saturday:'}
                  </span>{' '}
                  {i18n.language === 'ar' ? 'مغلق' : 'Closed'}
                </p>
              </div>
            </Card>

            <Card className="p-6 shadow-luxury border-0">
              <h3 className="font-display text-xl mb-3 text-foreground">
                {i18n.language === 'ar' ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {i18n.language === 'ar'
                  ? 'سجل حساب تجاري للوصول إلى خدماتنا الشاملة'
                  : 'Register a business account to access our comprehensive services'}
              </p>
              <Button asChild variant="outline" className="w-full">
                <a href="/b2b/register">
                  {i18n.language === 'ar' ? 'سجل الآن' : 'Register Now'}
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
