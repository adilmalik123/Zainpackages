'use client';

import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileUp, Package, Send, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useOrders } from '@/hooks/useOrders';
import { company } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const OrderingPage = () => {
  const { createOrder, createInquiry, loading } = useOrders();
  const { isUrdu } = useLanguage();
  const [orderData, setOrderData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    companyName: '',
    productType: '',
    printingOption: '',
    size: '',
    quantity: '',
    deliveryAddress: '',
    customizationDetails: '',
  });
  const [quoteData, setQuoteData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    serviceType: '',
    estimatedQuantity: '',
    budget: '',
    orderDetails: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const productTypes = [
    { value: 'standard', label: isUrdu ? 'اسٹینڈرڈ ٹشو بکس' : 'Standard Tissue Box', price: 165 },
    { value: 'premium', label: isUrdu ? 'پریمیم ٹشو بکس' : 'Premium Tissue Box', price: 225 },
    { value: 'luxury', label: isUrdu ? 'لگژری ٹشو بکس' : 'Luxury Tissue Box', price: 295 },
  ];

  const printingOptions = [
    { value: 'single', label: isUrdu ? 'سنگل کلر پرنٹنگ' : 'Single Color Printing' },
    { value: 'full', label: isUrdu ? 'فل کلر CMYK پرنٹنگ' : 'Full Color CMYK Printing' },
    { value: 'special', label: isUrdu ? 'فل کلر + پریمیم فنشنگ' : 'Full Color + Premium Finishing' },
  ];

  const sizes = [
    { value: 'small', label: isUrdu ? 'چھوٹا ٹیبل ٹاپ بکس' : 'Small Tabletop Box' },
    { value: 'medium', label: isUrdu ? 'اسٹینڈرڈ بزنس بکس' : 'Standard Business Box' },
    { value: 'large', label: isUrdu ? 'بڑا ہاسپیٹیلٹی بکس' : 'Large Hospitality Box' },
    { value: 'custom', label: isUrdu ? 'خاص سائز' : 'Custom Size' },
  ];

  const handleOrderChange = (e) => {
    setOrderData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleOrderSelectChange = (name, value) => {
    setOrderData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuoteChange = (e) => {
    setQuoteData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(files);
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();

    if (!orderData.productType || !orderData.quantity || !orderData.customerName || !orderData.customerEmail || !orderData.deliveryAddress) {
      toast.error(isUrdu ? 'براہ کرم ضروری آرڈر فیلڈز مکمل کریں' : 'Please complete the required order fields');
      return;
    }

    const quantity = parseInt(orderData.quantity, 10);
    if (quantity < 500) {
      toast.error(isUrdu ? 'کم از کم آرڈر مقدار 500 یونٹس ہے' : 'Minimum order quantity is 500 units');
      return;
    }

    const selectedProduct = productTypes.find((item) => item.value === orderData.productType);
    const totalPrice = (selectedProduct?.price || 0) * quantity;
    const fileNames = uploadedFiles.map((file) => file.name).join(', ');

    const result = await createOrder({
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      deliveryAddress: orderData.deliveryAddress,
      productType: selectedProduct?.label || orderData.productType,
      customizationDetails:
        `${orderData.companyName ? `Company: ${orderData.companyName}\n` : ''}` +
        `${orderData.printingOption ? `Printing: ${orderData.printingOption}\n` : ''}` +
        `${orderData.size ? `Size: ${orderData.size}\n` : ''}` +
        `${fileNames ? `Selected artwork files: ${fileNames}\n` : ''}` +
        `${orderData.customizationDetails}`,
      quantity,
      totalPrice,
      notes: fileNames
        ? `Artwork selected in browser: ${fileNames}. Please collect final files by email or WhatsApp.`
        : '',
    });

    if (!result.success) {
      toast.error(result.error || (isUrdu ? 'آرڈر جمع نہیں ہو سکا' : 'Failed to submit order'));
      return;
    }

    toast.success(isUrdu ? 'آرڈر کامیابی سے جمع ہو گیا' : 'Order request submitted successfully');
    setOrderData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      companyName: '',
      productType: '',
      printingOption: '',
      size: '',
      quantity: '',
      deliveryAddress: '',
      customizationDetails: '',
    });
    setUploadedFiles([]);
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    const fileNames = uploadedFiles.map((file) => file.name).join(', ');

    if (!quoteData.companyName || !quoteData.contactName || !quoteData.email || !quoteData.orderDetails) {
      toast.error(isUrdu ? 'براہ کرم تمام ضروری معلومات مکمل کریں' : 'Please complete the quote request form');
      return;
    }

    const result = await createInquiry({
      companyName: quoteData.companyName,
      contactName: quoteData.contactName,
      email: quoteData.email,
      phone: quoteData.phone,
      estimatedQuantity: quoteData.estimatedQuantity ? parseFloat(quoteData.estimatedQuantity) : null,
      budget: quoteData.budget,
      orderDetails:
        `${quoteData.serviceType ? `Service Type: ${quoteData.serviceType}\n` : ''}` +
        `${fileNames ? `Selected artwork files: ${fileNames}\n` : ''}` +
        `${quoteData.orderDetails}`,
    });

    if (!result.success) {
      toast.error(result.error || (isUrdu ? 'کوٹ ریکویسٹ جمع نہیں ہو سکی' : 'Failed to submit quote request'));
      return;
    }

    toast.success(isUrdu ? 'کوٹ ریکویسٹ کامیابی سے جمع ہو گئی' : 'Quote request submitted successfully');
    setQuoteData({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      serviceType: '',
      estimatedQuantity: '',
      budget: '',
      orderDetails: '',
    });
    setUploadedFiles([]);
  };

  return (
    <>
      <Helmet>
        <title>Order / Quote - Zain Packages</title>
        <meta name="description" content="Place a custom tissue box order, request a printing quote, and share your artwork requirements with Zain Packages." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 bg-[linear-gradient(180deg,#ffffff_0%,#f4f6f9_100%)] py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`mb-12 text-center ${isUrdu ? 'font-urdu' : ''}`}
            >
              <h1 className="mb-4 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
                {isUrdu ? 'ٹشو بکس کا آرڈر دیں یا قیمت معلوم کریں' : 'Order custom tissue boxes or request a quote'}
              </h1>
              <p className="mx-auto max-w-3xl text-xl leading-relaxed text-slate-600">
                {isUrdu
                  ? 'اپنی پروڈکشن تفصیلات شیئر کریں، ڈیزائن ریفرنس اپ لوڈ کریں، اور پیکیجنگ ضروریات ایک ہی جگہ ہماری ٹیم کو بھیجیں۔'
                  : 'Share your production details, upload design references, and send packaging requirements to our team in one place.'}
              </p>
            </motion.div>

            <div className="mb-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className={`rounded-[2rem] bg-gradient-to-br from-[#1E90FF] via-[#00CFE8] to-[#FF4DA6] p-8 text-white shadow-[0_24px_80px_rgba(30,144,255,0.25)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-sm font-bold text-white/70 ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                      {isUrdu ? 'تیز اور آسان آرڈرنگ' : 'Fast Business Ordering'}
                    </p>
                    <h2 className="mt-3 text-4xl font-black tracking-tight">
                      {isUrdu ? 'آرڈر، قیمت اور ڈیزائن کی تفصیلات ایک ہی جگہ' : 'One place for orders, quotes, and artwork details'}
                    </h2>
                  </div>
                  <Sparkles className="h-10 w-10 shrink-0" />
                </div>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
                  {isUrdu
                    ? 'ٹشو بکس آرڈر کے لیے آرڈر ٹیب استعمال کریں، جبکہ پرنٹنگ، پیکیجنگ اور برانڈنگ کے لیے قیمت معلوم کرنے کو کوٹ ٹیب استعمال کریں۔'
                    : 'Use the order tab for tissue box production and the quote tab for broader printing, packaging, and branding requests.'}
                </p>
              </div>

              <div id="upload-design" className={`rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                <div className="inline-flex rounded-2xl bg-[#28C76F]/10 p-3 text-[#28C76F]">
                  <FileUp className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-slate-950">
                  {isUrdu ? 'اپنا ڈیزائن اپ لوڈ کریں' : 'Upload your design reference'}
                </h2>
                <p className="mt-3 leading-7 text-slate-600">
                  {isUrdu
                    ? 'آرڈر یا قیمت کی درخواست بھیجنے سے پہلے اپنی ڈیزائن فائل، لوگو یا نمونہ اپ لوڈ کریں۔'
                    : 'Choose design files, logos, or sample artwork before sending your order or quote request.'}
                </p>
                <div className="mt-5">
                  <Input type="file" multiple onChange={handleFileChange} className="h-auto rounded-2xl border-dashed py-4" />
                </div>
                <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  {uploadedFiles.length > 0
                    ? `${isUrdu ? 'منتخب فائلز' : 'Selected files'}: ${uploadedFiles.map((file) => file.name).join(', ')}`
                    : isUrdu
                      ? `منتخب فائلز آپ کی ریکویسٹ نوٹس میں شامل ہوں گی۔ فائنل پروڈکشن فائلز کے لیے ہماری ٹیم ${company.email} یا واٹس ایپ کے ذریعے آرٹ ورک بھی حاصل کر سکتی ہے۔`
                      : `Selected files are included in your request notes. For final production files, our team can also collect artwork by email at ${company.email} or via WhatsApp.`}
                </div>
              </div>
            </div>

            <Tabs defaultValue="order" className="w-full">
              <TabsList className="mb-8 grid h-auto w-full grid-cols-2 rounded-2xl bg-slate-100 p-1">
                <TabsTrigger value="order" className={`rounded-2xl py-3 text-sm font-bold ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'ٹشو بکس آرڈر' : 'Place Tissue Box Order'}
                </TabsTrigger>
                <TabsTrigger value="quote" className={`rounded-2xl py-3 text-sm font-bold ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'پرنٹنگ کی قیمت معلوم کریں' : 'Request Printing Quote'}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="order">
                <Card className="rounded-[2rem] border border-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
                  <CardHeader className={isUrdu ? 'font-urdu text-right' : ''}>
                    <CardTitle className="flex items-center text-2xl font-black text-slate-950">
                      <Package className={`${isUrdu ? 'ml-3' : 'mr-3'} h-6 w-6 text-[#1E90FF]`} />
                      {isUrdu ? 'ٹشو بکس آرڈر' : 'Custom Tissue Box Production Order'}
                    </CardTitle>
                    <CardDescription>
                      {isUrdu
                        ? 'ڈیزائن، پرنٹنگ، بکس تیاری، ٹشو فلنگ، پیکیجنگ اور ڈیلیوری کے لیے اپنی درخواست جمع کریں۔'
                        : 'Submit your production request for custom design, printing, box making, tissue filling, packaging, and delivery.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleOrderSubmit} className={`grid gap-5 md:grid-cols-2 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                      <div className="space-y-2">
                        <Label htmlFor="customerName">{isUrdu ? 'آپ کا نام' : 'Your Name'}</Label>
                        <Input id="customerName" name="customerName" value={orderData.customerName} onChange={handleOrderChange} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="companyName">{isUrdu ? 'کمپنی کا نام' : 'Company Name'}</Label>
                        <Input id="companyName" name="companyName" value={orderData.companyName} onChange={handleOrderChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="customerEmail">{isUrdu ? 'ای میل' : 'Email'}</Label>
                        <Input id="customerEmail" name="customerEmail" type="email" value={orderData.customerEmail} onChange={handleOrderChange} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="customerPhone">{isUrdu ? 'فون' : 'Phone'}</Label>
                        <Input id="customerPhone" name="customerPhone" value={orderData.customerPhone} onChange={handleOrderChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="productType">{isUrdu ? 'پروڈکٹ کی قسم' : 'Product Type'}</Label>
                        <Select value={orderData.productType} onValueChange={(value) => handleOrderSelectChange('productType', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder={isUrdu ? 'پروڈکٹ منتخب کریں' : 'Select product type'} />
                          </SelectTrigger>
                          <SelectContent>
                            {productTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="printingOption">{isUrdu ? 'پرنٹنگ کی قسم' : 'Printing Option'}</Label>
                        <Select value={orderData.printingOption} onValueChange={(value) => handleOrderSelectChange('printingOption', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder={isUrdu ? 'پرنٹنگ منتخب کریں' : 'Select printing option'} />
                          </SelectTrigger>
                          <SelectContent>
                            {printingOptions.map((option) => (
                              <SelectItem key={option.value} value={option.label}>{option.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="size">{isUrdu ? 'بکس سائز' : 'Box Size'}</Label>
                        <Select value={orderData.size} onValueChange={(value) => handleOrderSelectChange('size', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder={isUrdu ? 'بکس سائز منتخب کریں' : 'Select box size'} />
                          </SelectTrigger>
                          <SelectContent>
                            {sizes.map((size) => (
                              <SelectItem key={size.value} value={size.label}>{size.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="quantity">{isUrdu ? 'تعداد' : 'Quantity'}</Label>
                        <Input id="quantity" name="quantity" type="number" min="500" step="100" value={orderData.quantity} onChange={handleOrderChange} placeholder={isUrdu ? 'کم از کم 500' : 'Minimum 500'} required />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="deliveryAddress">{isUrdu ? 'ڈیلیوری ایڈریس' : 'Delivery Address'}</Label>
                        <Input id="deliveryAddress" name="deliveryAddress" value={orderData.deliveryAddress} onChange={handleOrderChange} required />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="customizationDetails">{isUrdu ? 'ڈیزائن اور آرڈر کی مکمل تفصیل' : 'Design and Order Details'}</Label>
                        <Textarea
                          id="customizationDetails"
                          name="customizationDetails"
                          rows={6}
                          value={orderData.customizationDetails}
                          onChange={handleOrderChange}
                          placeholder={isUrdu ? 'برانڈنگ، ٹشو کی قسم، پیکیجنگ، فنشنگ، ٹائم لائن اور خاص ہدایات لکھیں۔' : 'Describe branding requirements, tissue type, packaging preferences, finishing, delivery timeline, and special instructions.'}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Button type="submit" disabled={loading} className="h-14 w-full rounded-2xl bg-[#1447E6] text-base font-bold text-white hover:bg-[#1D4ED8]">
                          <Send className={`${isUrdu ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                          {loading ? (isUrdu ? 'آرڈر جمع ہو رہا ہے...' : 'Submitting Order...') : (isUrdu ? 'آرڈر کی درخواست بھیجیں' : 'Submit Order Request')}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="quote">
                <Card className="rounded-[2rem] border border-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
                  <CardHeader className={isUrdu ? 'font-urdu text-right' : ''}>
                    <CardTitle className="flex items-center text-2xl font-black text-slate-950">
                      <Sparkles className={`${isUrdu ? 'ml-3' : 'mr-3'} h-6 w-6 text-[#F97316]`} />
                      {isUrdu ? 'پرنٹنگ اور پیکیجنگ کی قیمت معلوم کریں' : 'Quote Request for Printing and Packaging'}
                    </CardTitle>
                    <CardDescription>
                      {isUrdu
                        ? 'بروشر، مینیو، کارپوریٹ مٹیریلز، پیکیجنگ بکس، پیپر بیگ، ریٹیل پیکیجنگ اور مارکیٹنگ پرنٹس کے لیے قیمت معلوم کریں۔'
                        : 'Request pricing for brochures, menus, identity materials, packaging boxes, paper bags, retail packaging, and marketing prints.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleQuoteSubmit} className={`grid gap-5 md:grid-cols-2 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                      <div className="space-y-2">
                        <Label htmlFor="quoteCompanyName">{isUrdu ? 'کمپنی کا نام' : 'Company Name'}</Label>
                        <Input id="quoteCompanyName" name="companyName" value={quoteData.companyName} onChange={handleQuoteChange} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactName">{isUrdu ? 'رابطہ شخص کا نام' : 'Contact Name'}</Label>
                        <Input id="contactName" name="contactName" value={quoteData.contactName} onChange={handleQuoteChange} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="quoteEmail">{isUrdu ? 'ای میل' : 'Email'}</Label>
                        <Input id="quoteEmail" name="email" type="email" value={quoteData.email} onChange={handleQuoteChange} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="quotePhone">{isUrdu ? 'فون' : 'Phone'}</Label>
                        <Input id="quotePhone" name="phone" value={quoteData.phone} onChange={handleQuoteChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="serviceType">{isUrdu ? 'درکار سروس' : 'Service Type'}</Label>
                        <Input id="serviceType" name="serviceType" value={quoteData.serviceType} onChange={handleQuoteChange} placeholder={isUrdu ? 'بروشر پرنٹنگ، پیزا بکس، برانڈنگ، ٹشو بکس ڈیزائن...' : 'Brochure printing, pizza boxes, branding, tissue box design...'} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="estimatedQuantity">{isUrdu ? 'اندازاً تعداد' : 'Estimated Quantity'}</Label>
                        <Input id="estimatedQuantity" name="estimatedQuantity" type="number" value={quoteData.estimatedQuantity} onChange={handleQuoteChange} />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="budget">{isUrdu ? 'بجٹ رینج' : 'Budget Range'}</Label>
                        <Input id="budget" name="budget" value={quoteData.budget} onChange={handleQuoteChange} placeholder={isUrdu ? 'مثال: PKR 100,000 - 250,000' : 'Example: PKR 100,000 - 250,000'} />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="orderDetails">{isUrdu ? 'ضروری تفصیلات' : 'Project Details'}</Label>
                        <Textarea
                          id="orderDetails"
                          name="orderDetails"
                          rows={6}
                          value={quoteData.orderDetails}
                          onChange={handleQuoteChange}
                          placeholder={isUrdu ? 'اپنی ضرورت، پرنٹنگ تفصیل، پیکیجنگ ساخت، تعداد، فنشنگ، ٹائم لائن اور شہر لکھیں۔' : 'Tell us what you need, including printing specs, packaging structure, quantities, finishing, timelines, and delivery city.'}
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Button type="submit" disabled={loading} className="h-14 w-full rounded-2xl bg-[#F97316] text-base font-bold text-white hover:bg-[#EA580C]">
                          <Send className={`${isUrdu ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                          {loading ? (isUrdu ? 'درخواست جمع ہو رہی ہے...' : 'Submitting Quote...') : (isUrdu ? 'قیمت معلوم کریں' : 'Request Quote')}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default OrderingPage;
