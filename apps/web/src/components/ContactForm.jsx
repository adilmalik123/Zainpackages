import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useOrders } from '@/hooks/useOrders';
import { toast } from 'sonner';
import { useLanguage } from '@/context/LanguageContext';

const ContactForm = ({ type = 'consultation' }) => {
  const { createConsultation, createInquiry, loading } = useOrders();
  const { isUrdu } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectDescription: '',
    preferredContactMethod: 'email',
    companyName: '',
    contactName: '',
    orderDetails: '',
    serviceType: '',
    estimatedQuantity: '',
    budget: '',
  });

  const isConsultation = type === 'consultation';
  const themeColor = isConsultation ? 'focus-visible:ring-[#1E90FF]' : 'focus-visible:ring-[#FF6F00]';
  const buttonColor = isConsultation ? 'bg-[#1E90FF] hover:bg-[#28C76F]' : 'bg-[#FF6F00] hover:bg-[#FF4DA6]';

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      preferredContactMethod: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectDescription: '',
      preferredContactMethod: 'email',
      companyName: '',
      contactName: '',
      orderDetails: '',
      serviceType: '',
      estimatedQuantity: '',
      budget: '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isConsultation) {
      const result = await createConsultation({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectDescription: formData.projectDescription,
        preferredContactMethod: formData.preferredContactMethod,
      });

      if (result.success) {
        toast.success(isUrdu ? 'کنسلٹیشن ریکویسٹ کامیابی سے جمع ہو گئی' : 'Consultation request submitted successfully');
        resetForm();
      } else {
        toast.error(result.error || (isUrdu ? 'ریکویسٹ جمع نہیں ہو سکی' : 'Failed to submit request'));
      }
      return;
    }

    const result = await createInquiry({
      companyName: formData.companyName,
      contactName: formData.contactName,
      email: formData.email,
      phone: formData.phone,
      orderDetails: `${formData.serviceType ? `Service Type: ${formData.serviceType}\n` : ''}${formData.orderDetails}`,
      estimatedQuantity: formData.estimatedQuantity ? parseFloat(formData.estimatedQuantity) : null,
      budget: formData.budget,
    });

    if (result.success) {
      toast.success(isUrdu ? 'انکوائری کامیابی سے جمع ہو گئی' : 'Inquiry submitted successfully');
      resetForm();
    } else {
      toast.error(result.error || (isUrdu ? 'انکوائری جمع نہیں ہو سکی' : 'Failed to submit inquiry'));
    }
  };

  return (
    <Card className={`border-0 bg-transparent shadow-none ${isUrdu ? 'font-urdu text-right' : ''}`}>
      <CardHeader className="pb-4">
        <CardTitle className={`text-2xl font-bold ${isConsultation ? 'text-[#1E90FF]' : 'text-[#FF6F00]'}`}>
          {isConsultation ? (isUrdu ? 'ڈیزائن مشاورت' : 'Design Consultation') : (isUrdu ? 'قیمت معلوم کریں' : 'Request a Quote')}
        </CardTitle>
        <CardDescription className="text-base font-medium">
          {isConsultation
            ? (isUrdu
              ? 'ٹشو بکس، پیکیجنگ یا برانڈنگ کے لیے اپنی ضرورت بتائیں، ہماری ٹیم آپ کو اگلے مرحلے میں رہنمائی دے گی۔'
              : 'Share your idea for tissue boxes, packaging, or branding and our team will guide the next steps.')
            : (isUrdu
              ? 'ٹشو بکس، پرنٹڈ پیکیجنگ، بروشر، مینیو، اسٹیشنری اور دیگر پرنٹنگ سروسز کے لیے قیمت معلوم کریں۔'
              : 'Request pricing for custom tissue boxes, printed packaging, brochures, menus, stationery, and more.')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isConsultation && (
            <div className="space-y-2">
              <Label htmlFor="companyName" className="font-bold">{isUrdu ? 'کمپنی کا نام' : 'Company Name'}</Label>
              <Input
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                required
                className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor={isConsultation ? 'name' : 'contactName'} className="font-bold">
              {isConsultation ? (isUrdu ? 'آپ کا نام' : 'Your Name') : (isUrdu ? 'رابطہ شخص کا نام' : 'Contact Name')}
            </Label>
            <Input
              id={isConsultation ? 'name' : 'contactName'}
              name={isConsultation ? 'name' : 'contactName'}
              value={isConsultation ? formData.name : formData.contactName}
              onChange={handleChange}
              required
              className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-bold">{isUrdu ? 'ای میل' : 'Email'}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="font-bold">{isUrdu ? 'فون' : 'Phone'}</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
              />
            </div>
          </div>

          {isConsultation ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="projectDescription" className="font-bold">{isUrdu ? 'پراجیکٹ کی تفصیل' : 'Project Description'}</Label>
                <Textarea
                  id="projectDescription"
                  name="projectDescription"
                  value={formData.projectDescription}
                  onChange={handleChange}
                  rows={4}
                  required
                  className={`resize-none rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredContactMethod" className="font-bold">{isUrdu ? 'پسندیدہ رابطہ طریقہ' : 'Preferred Contact Method'}</Label>
                <Select value={formData.preferredContactMethod} onValueChange={handleSelectChange}>
                  <SelectTrigger className={`h-12 rounded-xl border-border bg-muted/50 ${themeColor}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">{isUrdu ? 'ای میل' : 'Email'}</SelectItem>
                    <SelectItem value="phone">{isUrdu ? 'فون' : 'Phone'}</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
              <Label htmlFor="serviceType" className="font-bold">{isUrdu ? 'درکار سروس' : 'Service Type'}</Label>
                <Input
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  placeholder={isUrdu ? 'ٹشو بکس، بروشر پرنٹنگ، پیکیجنگ بکس...' : 'Custom tissue boxes, brochure printing, packaging boxes...'}
                  className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
                />
              </div>

              <div className="space-y-2">
              <Label htmlFor="orderDetails" className="font-bold">{isUrdu ? 'تفصیلات' : 'Order Details'}</Label>
                <Textarea
                  id="orderDetails"
                  name="orderDetails"
                  value={formData.orderDetails}
                  onChange={handleChange}
                  rows={4}
                  required
                  className={`resize-none rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
                  placeholder={isUrdu ? 'اپنی پیکیجنگ یا پرنٹنگ ضروریات لکھیں...' : 'Describe your packaging or printing requirements...'}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="estimatedQuantity" className="font-bold">{isUrdu ? 'اندازاً مقدار' : 'Estimated Quantity'}</Label>
                  <Input
                    id="estimatedQuantity"
                    name="estimatedQuantity"
                    type="number"
                    value={formData.estimatedQuantity}
                    onChange={handleChange}
                    className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget" className="font-bold">{isUrdu ? 'بجٹ رینج' : 'Budget Range'}</Label>
                  <Input
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder={isUrdu ? 'مثال: PKR 100,000 - 250,000' : 'Example: PKR 100,000 - 250,000'}
                    className={`h-12 rounded-xl border-border bg-muted/50 text-foreground ${themeColor}`}
                  />
                </div>
              </div>
            </>
          )}

          <Button
            type="submit"
            className={`h-14 w-full rounded-xl text-lg font-bold text-white transition-all duration-300 ${buttonColor} ${isConsultation ? 'shadow-vibrant-teal' : 'shadow-vibrant-orange'}`}
            disabled={loading}
          >
            {loading ? (isUrdu ? 'جمع ہو رہا ہے...' : 'Submitting...') : (isUrdu ? 'درخواست بھیجیں' : 'Submit Request')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
