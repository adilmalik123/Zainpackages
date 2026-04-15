'use client';

import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, CheckCircle2, FileUp, Package, Palette, PhoneCall, Printer, Truck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  featuredProducts,
  industries,
  pageIntroStats,
  primaryProcess,
  proofPoints,
  secondaryServices,
  siteImages,
} from '@/data/siteContent';

const HomePage = () => {
  const [heroCarouselApi, setHeroCarouselApi] = useState(null);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const { isUrdu } = useLanguage();

  const heroSlides = siteImages.heroSlides.map((slide, index) => ({
    ...slide,
    title: `Zain Packages showcase ${index + 1}`,
  }));

  const heroCards = [
    { icon: Palette, title: isUrdu ? 'برانڈ ڈیزائن' : 'Brand Design', color: 'bg-[#7C3AED]/10 text-[#7C3AED]', to: '/graphic-design' },
    { icon: Printer, title: isUrdu ? 'اعلیٰ معیار کی پرنٹنگ' : 'High-Quality Printing', color: 'bg-[#1447E6]/10 text-[#1447E6]', to: '/custom-packaging' },
    { icon: Truck, title: isUrdu ? 'پیک اور ڈیلیور' : 'Packed & Delivered', color: 'bg-[#22C55E]/10 text-[#0F766E]', to: '/tissue-box-production' },
    { icon: FileUp, title: isUrdu ? 'آرٹ ورک اپ لوڈ' : 'Artwork Upload', color: 'bg-[#F97316]/10 text-[#F97316]', to: '/order#upload-design' },
  ];

  const urduStats = [
    { value: '8', label: 'مرحلہ کام کا طریقہ' },
    { value: '10+', label: 'پرنٹنگ اور پیکیجنگ سروس' },
    { value: '6', label: 'ڈیزائن کی خاص مہارت' },
    { value: '100', label: 'کم از کم آرڈر' },
    { value: 'تیز', label: 'ڈیلیوری سپورٹ' },
  ];

  const urduFeaturedProducts = [
    {
      title: 'کارپوریٹ ٹشو بکس',
      description: 'دفاتر، کلینکس اور ایگزیکٹو جگہوں کے لیے برانڈڈ بکس۔',
    },
    {
      title: 'ریسٹورنٹ ٹیبل ٹشو بکس',
      description: 'ٹیبل، کاؤنٹر اور ڈائننگ سروس کے لیے خوبصورت اور نمایاں بکس۔',
    },
    {
      title: 'ہسپتال اور کلینک ٹشو بکس',
      description: 'صاف ستھرا، مضبوط اور روزمرہ استعمال کے لیے موزوں بکس۔',
    },
    {
      title: 'ریٹیل کاؤنٹر ٹشو بکس',
      description: 'اسٹور، سیلون، شوروم اور ویٹنگ ایریا کے لیے پریمیم انداز کی بکس۔',
    },
  ];

  const urduProcess = [
    { step: 'مرحلہ 01', title: 'آرڈر کی وصولی', description: 'کسٹمر اپنی ضرورت، مقدار، سائز اور ڈیلیوری کی تفصیل کے ساتھ آرڈر دیتا ہے۔' },
    { step: 'مرحلہ 02', title: 'ڈیزائن کی تیاری', description: 'کلائنٹ کے برانڈ اور ضرورت کے مطابق ٹشو باکس کا ڈیزائن بنایا جاتا ہے۔' },
    { step: 'مرحلہ 03', title: 'منظوری', description: 'پروڈکشن سے پہلے ڈیزائن کلائنٹ کو منظوری کے لیے بھیجا جاتا ہے۔' },
    { step: 'مرحلہ 04', title: 'پرنٹنگ', description: 'منظور شدہ ڈیزائن کو بہترین معیار اور واضح رنگوں کے ساتھ پرنٹ کیا جاتا ہے۔' },
    { step: 'مرحلہ 05', title: 'باکس کی تیاری', description: 'پرنٹ شدہ شیٹس کو مضبوط اور خوبصورت باکس کی شکل دی جاتی ہے۔' },
    { step: 'مرحلہ 06', title: 'ٹشو بھرائی', description: 'اعلیٰ معیار کے ٹشو ہر باکس میں ترتیب سے رکھے جاتے ہیں۔' },
    { step: 'مرحلہ 07', title: 'پیکنگ اور ڈیلیوری', description: 'تیار شدہ باکس محفوظ انداز میں پیک کر کے کلائنٹ تک پہنچائے جاتے ہیں۔' },
    { step: 'مرحلہ 08', title: 'مطمئن گاہک', description: 'گاہک کو تیار شدہ ٹشو باکس ملتا ہے جو برانڈ اور استعمال دونوں کے لیے موزوں ہو۔' },
  ];

  const urduProofPoints = [
    'ڈیزائن سے ڈیلیوری تک مکمل کام ایک ہی جگہ',
    'واضح پرنٹنگ اور عمدہ فنشنگ',
    'بار بار یا خاص مہم کے لیے لچکدار پروڈکشن',
    'بہتر برانڈ پریزنٹیشن کے لیے معیاری پیکیجنگ',
  ];

  const urduIndustries = [
    'ریسٹورنٹس اور کیفے',
    'ہوٹلز اور گیسٹ ہاؤسز',
    'ہسپتال اور کلینکس',
    'کارپوریٹ دفاتر',
    'ریٹیل اسٹورز',
    'فارمیسی اور ویلنس برانڈز',
  ];

  const introStats = isUrdu ? urduStats : pageIntroStats;
  const featuredItems = isUrdu
    ? featuredProducts.map((item, index) => ({ ...item, ...urduFeaturedProducts[index] }))
    : featuredProducts;
  const processItems = isUrdu
    ? primaryProcess.map((item, index) => ({ ...item, ...urduProcess[index] }))
    : primaryProcess;
  const businessProofPoints = isUrdu ? urduProofPoints : proofPoints;
  const industryItems = isUrdu ? urduIndustries : industries;
  const processBackgrounds = [
    '/images/process/order-placement.jpg',
    '/images/process/design-preparation.jpg',
    '/images/process/client-approval.jpg',
    '/images/process/professional-printing.jpg',
    '/images/process/box-manufacturing.jpg',
    '/images/process/tissue-filling.jpg',
    '/images/process/packaging-delivery.jpg',
    '/images/process/satisfied-client.jpg',
  ];

  useEffect(() => {
    if (!heroCarouselApi || isHeroHovered) {
      return undefined;
    }

    const autoplay = window.setInterval(() => {
      heroCarouselApi.scrollNext();
    }, 2600);

    return () => window.clearInterval(autoplay);
  }, [heroCarouselApi, isHeroHovered]);

  return (
    <>
      <Helmet>
        <title>Zain Packages | Custom Tissue Box Production & Printing</title>
        <meta name="description" content="Modern custom tissue box production, printing, graphic design, packaging, filling, and delivery for restaurants, offices, hospitals, hotels, and retail businesses." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(168,123,45,0.24),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(124,58,237,0.14),_transparent_22%),linear-gradient(135deg,#fffdf8_0%,#f8f1e4_34%,#ffffff_62%,#f8fbff_100%)]">
            <div className="absolute left-[-8rem] top-28 h-72 w-72 rounded-full bg-[#d4a64a]/18 blur-[100px]" />
            <div className="absolute right-[-8rem] top-10 h-80 w-80 rounded-full bg-[#7C3AED]/16 blur-[110px]" />
            <div className="mx-auto w-full max-w-[1760px] px-3 py-14 sm:px-4 lg:px-6 lg:py-20 xl:px-8">
              <div className="grid items-start gap-10 xl:gap-12 2xl:grid-cols-[1.3fr_0.7fr]">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className={isUrdu ? 'font-urdu text-right' : ''}
                >
                  <div className="mb-6 -mx-3 w-auto sm:-mx-4 lg:-mx-6 xl:-mx-8">
                    <Carousel
                      key={isUrdu ? 'hero-ur' : 'hero-en'}
                      dir="ltr"
                      setApi={setHeroCarouselApi}
                      opts={{ align: 'start', loop: true }}
                      className="w-full overflow-hidden shadow-[0_24px_70px_rgba(17,17,17,0.12)]"
                      onMouseEnter={() => setIsHeroHovered(true)}
                      onMouseLeave={() => setIsHeroHovered(false)}
                    >
                      <CarouselContent>
                        {heroSlides.map((slide) => (
                          <CarouselItem key={slide.title}>
                            <div className="aspect-[16/9] overflow-hidden">
                              {slide.href ? (
                                <a
                                  href={slide.href}
                                  target={slide.href.startsWith('http') ? '_blank' : undefined}
                                  rel={slide.href.startsWith('http') ? 'noreferrer' : undefined}
                                  className="block h-full w-full"
                                >
                                  <img src={slide.src} alt={slide.title} className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
                                </a>
                              ) : (
                                <img src={slide.src} alt={slide.title} className="h-full w-full object-cover" />
                              )}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-4 top-1/2 h-11 w-11 -translate-y-1/2 border-[#d8c39a]/60 bg-white/95 text-[#3f3527] shadow-lg hover:bg-[#fffaf0]" />
                      <CarouselNext className="right-4 top-1/2 h-11 w-11 -translate-y-1/2 border-[#d8c39a]/60 bg-white/95 text-[#3f3527] shadow-lg hover:bg-[#fffaf0]" />
                    </Carousel>
                  </div>
                  <span className={`inline-flex rounded-full border border-[#a87b2d]/30 bg-[linear-gradient(135deg,#fff8ea_0%,#ffffff_50%,#f3e8ff_100%)] px-4 py-2 text-sm font-bold text-[#8a6726] ${isUrdu ? 'font-urdu' : 'uppercase tracking-[0.24em]'}`}>
                    {isUrdu ? 'پرنٹنگ اور پیکیجنگ میں آپ کا قابلِ اعتماد پارٹنر' : 'Vibrant print and packaging partner'}
                  </span>
                  <h1 className="mt-6 max-w-5xl text-5xl font-black tracking-tight text-slate-950 md:text-6xl xl:text-7xl 2xl:text-[5.5rem]">
                    {isUrdu ? (
                      <span className="text-gradient-vibrant">اپنے نام، اپنی کمپنی کے نام سے اپنے ڈیزائن والا ٹشو بکس ہم سے بنوائیں۔</span>
                    ) : (
                      <>Custom tissue boxes</>
                    )}
                  </h1>
                  <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl xl:text-[1.35rem]">
                    {isUrdu
                      ? 'زین پیکجز کاروباروں کے لیے برانڈڈ ٹشو بکس تیار کرتا ہے، جس میں ڈیزائن، پروفیشنل پرنٹنگ، بکس تیاری، ٹشو فلنگ، پیکیجنگ اور ڈیلیوری شامل ہے۔'
                      : 'Zain Packages produces branded tissue boxes for businesses with complete custom design, professional printing, box manufacturing, tissue filling, packaging, and delivery.'}
                  </p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Link to="/order">
                      <Button size="lg" className="h-14 w-full rounded-full bg-[linear-gradient(135deg,#111111_0%,#1f1f1f_60%,#1447E6_100%)] px-6 text-base font-bold text-white shadow-vibrant-teal hover:brightness-95">
                        {isUrdu ? 'آرڈر دیں' : 'Order Now'}
                        <ArrowRight className={`${isUrdu ? 'mr-2 rotate-180' : 'ml-2'} h-5 w-5`} />
                      </Button>
                    </Link>
                    <Link to="/quote">
                      <Button size="lg" className="h-14 w-full rounded-full bg-[linear-gradient(135deg,#A87B2D_0%,#D4A64A_50%,#F97316_100%)] px-6 text-base font-bold text-white shadow-vibrant-orange hover:brightness-95">
                        {isUrdu ? 'قیمت معلوم کریں' : 'Request a Quote'}
                      </Button>
                    </Link>
                    <Link to="/order#upload-design">
                      <Button size="lg" className="h-14 w-full rounded-full bg-[linear-gradient(135deg,#7C3AED_0%,#A87B2D_58%,#F5EAD2_100%)] px-6 text-base font-bold text-white shadow-vibrant-purple hover:brightness-95">
                        {isUrdu ? 'اپنا ڈیزائن اپ لوڈ کریں' : 'Upload Your Design'}
                      </Button>
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="relative"
                >
                  <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#f3ddb0] via-[#a87b2d] to-[#7C3AED] opacity-20 blur-xl" />
                  <div className="relative overflow-hidden rounded-[2rem] border border-[#d8c39a]/45 bg-[rgba(255,255,255,0.92)] p-6 shadow-[0_24px_80px_rgba(17,17,17,0.1)]">
                    <div className="grid gap-4">
                      <div className="flex h-56 items-center justify-center overflow-hidden">
                        <img
                          src="/zain-packages-logo.png"
                          alt="Zain Packages logo"
                          className="max-h-full w-full object-contain"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = '/zain-packages-logo.svg';
                          }}
                        />
                      </div>
                      <div className={`rounded-[1.5rem] bg-[linear-gradient(135deg,#111111_0%,#2b2b2b_42%,#a87b2d_74%,#7c3aed_100%)] p-6 text-white ${isUrdu ? 'font-urdu text-right' : ''}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className={`text-sm font-semibold text-white/70 ${isUrdu ? '' : 'uppercase tracking-[0.25em]'}`}>{isUrdu ? 'اہم سروس' : 'Main Service'}</p>
                            <h2 className="mt-2 text-3xl font-black">{isUrdu ? 'ٹشو بکس تیاری' : 'Custom Tissue Box Production'}</h2>
                          </div>
                          <Package className="h-12 w-12" />
                        </div>
                        <p className="mt-4 max-w-sm text-sm leading-7 text-white/85">
                          {isUrdu
                            ? 'کریئیٹو ڈیزائن، شوخ پرنٹنگ، درست باکس میکنگ، ٹشو فلنگ، پیکیجنگ اور بزنس ریڈی ڈیلیوری۔'
                            : 'Creative design, vibrant printing, precise box making, tissue filling, packaging, and business-ready delivery.'}
                        </p>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {heroCards.map((card, index) => (
                          <Link
                            key={card.title}
                            to={card.to}
                            className={`rounded-[1.5rem] border p-5 text-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                              index === 0
                                ? 'border-[#7C3AED]/25 bg-[linear-gradient(135deg,#221034_0%,#3B1F2B_45%,#7C3AED_100%)]'
                                : index === 1
                                  ? 'border-[#1E90FF]/25 bg-[linear-gradient(135deg,#0B3C5D_0%,#1447E6_45%,#00CFE8_100%)]'
                                  : index === 2
                                    ? 'border-[#28C76F]/25 bg-[linear-gradient(135deg,#0f3d2a_0%,#0F766E_45%,#28C76F_100%)]'
                                    : 'border-[#FF6F00]/25 bg-[linear-gradient(135deg,#4a2200_0%,#FF6F00_45%,#FF4DA6_100%)]'
                            } ${isUrdu ? 'font-urdu text-right' : ''}`}
                          >
                            <div className={`inline-flex rounded-2xl p-3 ${card.color}`}>
                              <card.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-10 grid w-full gap-4 md:grid-cols-3 xl:grid-cols-5">
                {introStats.map((item, index) => (
                  <div
                    key={item.label}
                    className={`rounded-3xl border p-5 shadow-[0_18px_60px_rgba(20,71,230,0.08)] ${
                      index === 0
                        ? 'border-[#1447E6]/15 bg-[linear-gradient(135deg,#eef4ff_0%,#ffffff_100%)]'
                        : index === 1
                          ? 'border-[#7C3AED]/15 bg-[linear-gradient(135deg,#f5f0ff_0%,#ffffff_100%)]'
                          : index === 2
                            ? 'border-[#F97316]/15 bg-[linear-gradient(135deg,#fff4ea_0%,#ffffff_100%)]'
                            : index === 3
                              ? 'border-[#22C55E]/15 bg-[linear-gradient(135deg,#eefdf4_0%,#ffffff_100%)]'
                              : 'border-[#A87B2D]/12 bg-[linear-gradient(135deg,#fffaf0_0%,#ffffff_100%)]'
                    }`}
                  >
                    <div className={`text-2xl font-black ${
                      index === 0
                        ? 'text-[#1447E6]'
                        : index === 1
                          ? 'text-[#7C3AED]'
                          : index === 2
                            ? 'text-[#F97316]'
                            : index === 3
                              ? 'text-[#15803D]'
                              : 'text-slate-950'
                    }`}>{item.value}</div>
                    <div className={`text-sm font-semibold text-slate-600 ${isUrdu ? 'font-urdu' : 'uppercase tracking-[0.18em]'}`}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white py-20">
            <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-4 lg:px-6 xl:px-8">
              <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div className={isUrdu ? 'font-urdu text-right' : ''}>
                  <p className={`text-sm font-bold text-[#7C3AED] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>{isUrdu ? 'نمایاں مصنوعات' : 'Featured Products'}</p>
                  <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                    {isUrdu ? 'جدید کاروبار کے لیے ٹشو بکس' : 'Tissue boxes made for modern business environments'}
                  </h2>
                </div>
                <p className={`max-w-xl text-lg leading-8 text-slate-600 ${isUrdu ? 'font-urdu text-right leading-[2.1]' : ''}`}>
                  {isUrdu
                    ? 'ہم ایسی پیکیجنگ بناتے ہیں جو میز، کاؤنٹر، ویٹنگ روم اور گیسٹ اسپیس میں پریمیم محسوس ہو۔'
                    : 'We create packaging that feels premium on the table, on the counter, in the waiting room, and in the guest suite.'}
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {featuredItems.map((item, index) => (
                  <div key={item.title} className={`rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <div className="mb-5 overflow-hidden rounded-[1.25rem]">
                      <img src={siteImages.productCards[index]} alt={item.title} className="h-44 w-full object-cover" />
                    </div>
                    <div className={`h-2 w-16 rounded-full ${item.accent}`} />
                    <h3 className="mt-5 text-2xl font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-50 py-20">
            <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-4 lg:px-6 xl:px-8">
              <div className={`mb-12 text-center ${isUrdu ? 'font-urdu' : ''}`}>
                  <p className={`text-sm font-bold text-[#1447E6] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>{isUrdu ? 'کام کا مکمل مرحلہ وار طریقہ' : 'Main Service Process'}</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                  {isUrdu ? 'آرڈر سے مطمئن گاہک تک آٹھ واضح مراحل' : 'From order placement to a satisfied client in eight clear steps'}
                </h2>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {processItems.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className={`relative overflow-hidden rounded-[1.75rem] border p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] ${
                      index % 4 === 0
                        ? 'border-[#1447E6]/15'
                        : index % 4 === 1
                          ? 'border-[#7C3AED]/15'
                          : index % 4 === 2
                            ? 'border-[#F97316]/15'
                            : 'border-[#22C55E]/15'
                    } ${isUrdu ? 'font-urdu text-right' : ''}`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${processBackgrounds[index]})` }}
                    />
                    <div
                      className={`absolute inset-0 backdrop-blur-[1px] ${
                        index % 4 === 0
                          ? 'bg-[linear-gradient(135deg,rgba(239,246,255,0.92)_0%,rgba(255,255,255,0.82)_100%)]'
                          : index % 4 === 1
                            ? 'bg-[linear-gradient(135deg,rgba(245,243,255,0.92)_0%,rgba(255,255,255,0.82)_100%)]'
                            : index % 4 === 2
                              ? 'bg-[linear-gradient(135deg,rgba(255,247,237,0.92)_0%,rgba(255,255,255,0.82)_100%)]'
                              : 'bg-[linear-gradient(135deg,rgba(240,253,244,0.92)_0%,rgba(255,255,255,0.82)_100%)]'
                      }`}
                    />
                    <div className="relative z-10 flex flex-col gap-5 sm:flex-row">
                      <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                        <item.icon className="h-7 w-7" />
                      </div>
                      <div>
                        <div className={`text-sm font-black text-slate-500 ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>{item.step}</div>
                        <h3 className="mt-2 text-2xl font-bold text-slate-950">{item.title}</h3>
                        <p className="mt-3 leading-7 text-slate-700">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white py-20">
            <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-4 lg:px-6 xl:px-8">
              <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                <div className={`rounded-[2rem] bg-gradient-to-br from-[#1447E6] via-[#7C3AED] to-[#F97316] p-8 text-white shadow-[0_28px_80px_rgba(20,71,230,0.28)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                  <p className={`text-sm font-bold text-white/70 ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>{isUrdu ? 'کاروبار ہمیں کیوں منتخب کرتے ہیں' : 'Why Businesses Choose Us'}</p>
                  <h2 className="mt-4 text-4xl font-black tracking-tight">
                    {isUrdu ? 'شوخ برانڈنگ، مضبوط پروڈکشن، قابلِ اعتماد ڈیلیوری۔' : 'Bright branding, strong production, dependable delivery.'}
                  </h2>
                  <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
                    {isUrdu
                      ? 'زین پیکجز کاروباروں کو ڈیزائن، پرنٹ پروڈکشن، ٹشو فلنگ، پیکیجنگ اور ڈسپیچ کے لیے ایک مکمل پروفیشنل پارٹنر فراہم کرتا ہے۔'
                      : 'Zain Packages gives businesses one professional partner for design, print production, tissue filling, packaging, and dispatch.'}
                  </p>
                  <div className="mt-8 grid gap-4">
                    {businessProofPoints.map((point) => (
                      <div key={point} className="flex items-start rounded-2xl bg-white/10 px-4 py-4 backdrop-blur-sm">
                        <CheckCircle2 className={`${isUrdu ? 'ml-3' : 'mr-3'} mt-1 h-5 w-5 shrink-0 text-[#FACC15]`} />
                        <span className="leading-7">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {secondaryServices.slice(0, 6).map((service, index) => (
                    <div key={service.title} className={`rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                      <div className={`inline-flex rounded-2xl p-3 ${
                        index % 4 === 0 ? 'bg-[#1447E6]/10 text-[#1447E6]' :
                        index % 4 === 1 ? 'bg-[#F97316]/10 text-[#F97316]' :
                        index % 4 === 2 ? 'bg-[#22C55E]/10 text-[#0F766E]' :
                        'bg-[#7C3AED]/10 text-[#7C3AED]'
                      }`}>
                        <service.icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-slate-900">{service.title}</h3>
                      <p className="mt-2 leading-7 text-slate-600">
                        {isUrdu
                          ? 'پروفیشنل پرنٹ اور پیکیجنگ سپورٹ جو آپ کے کاروباری پریزنٹیشن کو مضبوط اور یکساں رکھے۔'
                          : 'Professional print and packaging support designed to keep your business presentation sharp and consistent.'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="overflow-hidden rounded-[2rem]">
                  <img src={siteImages.printing} alt="Professional printing setup" className="h-full min-h-[320px] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-[2rem]">
                  <img src={siteImages.packaging} alt="Custom packaging and retail boxes" className="h-full min-h-[320px] w-full object-cover" />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] py-20">
            <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-4 lg:px-6 xl:px-8">
              <div className={`mb-12 text-center ${isUrdu ? 'font-urdu' : ''}`}>
                  <p className={`text-sm font-bold text-[#22C55E] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>{isUrdu ? 'ہمارے نمایاں کلائنٹس' : 'Who We Serve'}</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                  {isUrdu ? 'نمایاں کاروباری مقامات کے لیے پیکیجنگ اور پرنٹنگ سلوشنز' : 'Packaging and printing solutions for high-visibility business spaces'}
                </h2>
              </div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {industryItems.map((industry, index) => (
                  <div key={industry} className={`rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.05)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <div className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${isUrdu ? '' : 'uppercase tracking-[0.2em]'} ${
                      index % 3 === 0 ? 'bg-[#1447E6]/10 text-[#1447E6]' :
                      index % 3 === 1 ? 'bg-[#F97316]/10 text-[#F97316]' :
                      'bg-[#7C3AED]/10 text-[#7C3AED]'
                    }`}>
                      {isUrdu ? 'بزنس سیکٹر' : 'Business Sector'}
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-slate-900">{industry}</h3>
                    <p className="mt-3 leading-7 text-slate-600">
                      {isUrdu
                        ? 'ٹشو بکس اور پرنٹڈ پیکیجنگ جو پریزنٹیشن، صفائی کی سہولت اور برانڈ نمایاں ہونے میں مدد دے۔'
                        : 'Custom tissue boxes and printed packaging that improve presentation, hygiene convenience, and brand visibility.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-950 py-20 text-white">
            <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-4 lg:px-6 xl:px-8">
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div className={isUrdu ? 'font-urdu text-right' : ''}>
                  <p className={`text-sm font-bold text-[#FACC15] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>{isUrdu ? 'آج ہی آغاز کریں' : 'Ready to Start'}</p>
                  <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                    {isUrdu ? 'اپنا اگلا ٹشو بکس یا پرنٹ پراجیکٹ مضبوط برانڈ پریزنس کے ساتھ شروع کریں۔' : 'Launch your next tissue box or print project with a stronger brand presence.'}
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                    {isUrdu
                      ? 'اپنی ضرورت ہمیں بھیجیں، قیمت معلوم کریں یا اپنا ڈیزائن اپ لوڈ کریں، ہم آپ کو جلدی خیال سے پروڈکشن تک لے جائیں گے۔'
                      : 'Send your requirements, request a quote, or upload your design and we’ll help you move from concept to production quickly.'}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Link to="/order" className={`rounded-[1.6rem] bg-[#1447E6] p-6 transition-transform hover:-translate-y-1 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <Package className="h-8 w-8" />
                    <h3 className="mt-5 text-2xl font-bold">{isUrdu ? 'آرڈر دیں' : 'Order Now'}</h3>
                    <p className="mt-3 text-sm leading-7 text-blue-100">{isUrdu ? 'ٹشو بکس پروڈکشن کی تفصیلات اور مقدار کی ضرورت جمع کریں۔' : 'Submit tissue box production details and quantity requirements.'}</p>
                  </Link>
                  <Link to="/quote" className={`rounded-[1.6rem] bg-[#F97316] p-6 transition-transform hover:-translate-y-1 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <PhoneCall className="h-8 w-8" />
                    <h3 className="mt-5 text-2xl font-bold">{isUrdu ? 'قیمت معلوم کریں' : 'Request a Quote'}</h3>
                    <p className="mt-3 text-sm leading-7 text-orange-100">{isUrdu ? 'پرنٹنگ، پیکیجنگ اور خاص بزنس آرڈر کے لیے قیمت معلوم کریں۔' : 'Get pricing for printing, packaging, and custom business orders.'}</p>
                  </Link>
                  <Link to="/contact" className={`rounded-[1.6rem] bg-[#22C55E] p-6 transition-transform hover:-translate-y-1 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <FileUp className="h-8 w-8" />
                    <h3 className="mt-5 text-2xl font-bold">{isUrdu ? 'اپنا ڈیزائن بھیجیں' : 'Upload Design'}</h3>
                    <p className="mt-3 text-sm leading-7 text-emerald-100">{isUrdu ? 'آرٹ ورک کی تفصیلات شیئر کریں اور فائنل پروڈکشن کے لیے ہماری ٹیم سے رابطہ کریں۔' : 'Share artwork details and connect with our team for final production.'}</p>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
