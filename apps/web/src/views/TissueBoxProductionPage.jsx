'use client';

import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, Package, Sparkles, Truck } from 'lucide-react';
import { siteImages } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const englishProducts = [
  {
    title: '50 Ply Tissue Box',
    subtitle: 'Small box',
    description: 'A practical compact box for counters, clinics, desks, and everyday business use.',
    accent: 'bg-[#1447E6]',
  },
  {
    title: '100 Ply Tissue Box',
    subtitle: 'Pop size',
    description: 'A balanced option for restaurants, waiting areas, offices, and guest-facing spaces.',
    accent: 'bg-[#F97316]',
  },
  {
    title: '150 Ply Tissue Box',
    subtitle: 'Large capacity',
    description: 'A high-volume choice for busy locations that need longer-lasting tissue supply.',
    accent: 'bg-[#7C3AED]',
  },
];

const urduProducts = [
  {
    title: '50 پلائی ٹشو بکس',
    subtitle: 'چھوٹا سائز',
    description: 'کاؤنٹر، کلینک، ڈیسک اور روزمرہ کاروباری استعمال کے لیے موزوں۔',
    accent: 'bg-[#1447E6]',
  },
  {
    title: '100 پلائی ٹشو بکس',
    subtitle: 'پاپ سائز',
    description: 'ریسٹورنٹ، ویٹنگ ایریا، دفتر اور گاہکوں کے استعمال والی جگہوں کے لیے بہتر انتخاب۔',
    accent: 'bg-[#F97316]',
  },
  {
    title: '150 پلائی ٹشو بکس',
    subtitle: 'بڑا سائز',
    description: 'مصروف جگہوں کے لیے زیادہ مقدار والا بکس جو زیادہ دیر تک چلتا ہے۔',
    accent: 'bg-[#7C3AED]',
  },
];

const englishCategories = [
  {
    icon: Package,
    title: 'Tissue Boxes',
    description: 'Custom branded tissue boxes in small, pop-size, medium, and large formats.',
  },
  {
    icon: Sparkles,
    title: 'Tissue Rolls',
    description: 'Soft and practical tissue rolls for commercial washrooms, kitchens, and facilities.',
  },
  {
    icon: CheckCircle2,
    title: 'Party Packs',
    description: 'High-count tissue packs for events, banquets, catering, and hospitality use.',
  },
  {
    icon: Truck,
    title: 'Bulk Supply',
    description: 'Business-ready supply for restaurants, hotels, hospitals, offices, and retail stores.',
  },
];

const urduCategories = [
  {
    icon: Package,
    title: 'ٹشو بکس',
    description: 'چھوٹے، پاپ سائز، میڈیم اور بڑے فارمیٹ میں برانڈڈ ٹشو بکس۔',
  },
  {
    icon: Sparkles,
    title: 'ٹشو رول',
    description: 'واش روم، کچن اور کمرشل استعمال کے لیے نرم اور معیاری ٹشو رول۔',
  },
  {
    icon: CheckCircle2,
    title: 'پارٹی پیک',
    description: 'ایونٹس، بینکوئٹس، کیٹرنگ اور ہاسپیٹیلٹی کے لیے زیادہ مقدار والے پیک۔',
  },
  {
    icon: Truck,
    title: 'بلک سپلائی',
    description: 'ریسٹورنٹ، ہوٹل، ہسپتال، دفتر اور ریٹیل اسٹور کے لیے مسلسل سپلائی۔',
  },
];

const englishSpecs = [
  'Small tissue box for desks and counters',
  'Pop-size tissue box for restaurants and guest tables',
  '150 ply box for higher daily usage',
  'Plain or printed tissue box options',
  'Custom logo and brand color printing',
  'Supply available in recurring bulk orders',
];

const urduSpecs = [
  'ڈیسک اور کاؤنٹر کے لیے چھوٹا ٹشو بکس',
  'ریسٹورنٹ اور گیسٹ ٹیبل کے لیے پاپ سائز ٹشو بکس',
  'زیادہ استعمال کے لیے 150 پلائی بکس',
  'سادہ یا پرنٹڈ ٹشو بکس آپشن',
  'لوگو اور برانڈ کلر کے ساتھ پرنٹنگ',
  'بار بار بلک آرڈر کی سپلائی دستیاب',
];

const TissueBoxProductionPage = () => {
  const { isUrdu } = useLanguage();
  const products = isUrdu ? urduProducts : englishProducts;
  const categories = isUrdu ? urduCategories : englishCategories;
  const specs = isUrdu ? urduSpecs : englishSpecs;

  return (
    <>
      <Helmet>
        <title>Tissue Boxes - Zain Packages</title>
        <meta name="description" content="Explore tissue box options from Zain Packages including 50 ply small boxes, 100 ply pop-size boxes, 150 ply boxes, tissue rolls, party packs, and bulk supply." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-[linear-gradient(180deg,#ffffff_0%,#f4f6f9_100%)]">
          <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
              <div className={isUrdu ? 'font-urdu text-right' : ''}>
                <p className={`text-sm font-bold text-[#1E90FF] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                  {isUrdu ? 'ٹشو پروڈکٹس' : 'Tissue Products'}
                </p>
                <h1 className="mt-4 text-5xl font-black tracking-tight text-slate-950 md:text-6xl">
                  {isUrdu ? 'ٹشو بکس، رول اور پارٹی پیک' : 'Tissue boxes, rolls, and party packs'}
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                  {isUrdu
                    ? 'یہ صفحہ ہمارے مختلف ٹشو پروڈکٹس کے لیے ہے۔ یہاں آپ چھوٹے ٹشو بکس، پاپ سائز بکس، 150 پلائی بکس، ٹشو رول، پارٹی پیک اور بلک سپلائی آپشن دیکھ سکتے ہیں۔'
                    : 'This page focuses on our tissue product range. Here you can explore small tissue boxes, pop-size boxes, 150 ply boxes, tissue rolls, party packs, and bulk supply options.'}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/order">
                    <Button className="rounded-full bg-[#1E90FF] px-7 font-bold text-white hover:bg-[#28C76F]">
                      {isUrdu ? 'آرڈر دیں' : 'Order Now'}
                    </Button>
                  </Link>
                  <Link to="/quote">
                    <Button variant="outline" className="rounded-full border-2 border-[#1E90FF]/20 px-7 font-bold text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white">
                      {isUrdu ? 'قیمت معلوم کریں' : 'Request a Quote'}
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
                <img src={siteImages.tissueProduction} alt="Tissue products and packaging" className="h-[420px] w-full object-cover" />
              </div>
            </div>
          </section>

          <section className="bg-white py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`mb-10 text-center ${isUrdu ? 'font-urdu' : ''}`}>
                <p className={`text-sm font-bold text-[#FF4DA6] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                  {isUrdu ? 'پروڈکٹ رینج' : 'Product Range'}
                </p>
                <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                  {isUrdu ? 'مختلف سائز اور پلائی آپشن' : 'Different sizes and ply options'}
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {products.map((item) => (
                  <div key={item.title} className={`rounded-[1.8rem] border border-slate-200 bg-slate-50 p-7 shadow-[0_18px_45px_rgba(15,23,42,0.05)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <div className={`h-2 w-16 rounded-full ${item.accent}`} />
                    <h3 className="mt-5 text-2xl font-black text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">{item.subtitle}</p>
                    <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#F4F6F9] py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`mb-10 text-center ${isUrdu ? 'font-urdu' : ''}`}>
                <p className={`text-sm font-bold text-[#28C76F] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                  {isUrdu ? 'مزید آپشن' : 'More Options'}
                </p>
                <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                  {isUrdu ? 'صرف بکس نہیں، مزید بھی' : 'More than just boxes'}
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {categories.map((item, index) => (
                  <div key={item.title} className={`rounded-[1.75rem] border border-white bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.05)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <div className={`inline-flex rounded-2xl p-3 ${
                      index % 4 === 0 ? 'bg-[#1E90FF]/10 text-[#1E90FF]' :
                      index % 4 === 1 ? 'bg-[#FF6F00]/10 text-[#FF6F00]' :
                      index % 4 === 2 ? 'bg-[#28C76F]/10 text-[#28C76F]' :
                      'bg-[#FF4DA6]/10 text-[#FF4DA6]'
                    }`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                <div className={`rounded-[2rem] bg-gradient-to-br from-[#1E90FF] via-[#00CFE8] to-[#FF4DA6] p-8 text-white shadow-[0_24px_80px_rgba(30,144,255,0.24)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                  <p className={`text-sm font-bold text-white/70 ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                    {isUrdu ? 'اہم خصوصیات' : 'Key Highlights'}
                  </p>
                  <h2 className="mt-4 text-4xl font-black tracking-tight">
                    {isUrdu ? 'آپ کے استعمال کے مطابق انتخاب' : 'Options matched to your use case'}
                  </h2>
                  <div className="mt-8 grid gap-4">
                    {specs.map((item) => (
                      <div key={item} className="flex items-start rounded-2xl bg-white/10 px-4 py-4 backdrop-blur-sm">
                        <CheckCircle2 className={`${isUrdu ? 'ml-3' : 'mr-3'} mt-1 h-5 w-5 shrink-0 text-[#FFC107]`} />
                        <span className="leading-7">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`rounded-[2rem] border border-slate-200 bg-slate-50 p-8 ${isUrdu ? 'font-urdu text-right' : ''}`}>
                  <p className={`text-sm font-bold text-[#1E90FF] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                    {isUrdu ? 'کس کے لیے موزوں' : 'Best For'}
                  </p>
                  <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">
                    {isUrdu ? 'کاروباری استعمال کی عام صورتیں' : 'Common business use cases'}
                  </h2>
                  <div className="mt-8 grid gap-4">
                    {(isUrdu
                      ? [
                          'ریسٹورنٹ اور فاسٹ فوڈ',
                          'ہوٹل اور گیسٹ ہاؤس',
                          'ہسپتال اور کلینک',
                          'کارپوریٹ آفس',
                          'ریٹیل کاؤنٹر',
                          'ایونٹ اور بینکوئٹ',
                        ]
                      : [
                          'Restaurants and fast food brands',
                          'Hotels and guest houses',
                          'Hospitals and clinics',
                          'Corporate offices',
                          'Retail counters',
                          'Events and banquet halls',
                        ]).map((item) => (
                      <div key={item} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-700">
                        {item}
                      </div>
                    ))}
                  </div>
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

export default TissueBoxProductionPage;
