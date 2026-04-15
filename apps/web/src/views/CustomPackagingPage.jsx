'use client';

import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { packagingSolutions, siteImages } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const urduPackaging = [
  {
    title: 'پیزا بکس',
    description: 'مضبوط ساخت، واضح برانڈنگ اور ٹیک اوے کے لیے قابلِ اعتماد بکس۔',
  },
  {
    title: 'فوڈ پیکیجنگ بکس',
    description: 'بیکری، اسنیکس، فاسٹ فوڈ، ڈیزرٹس اور میل ڈیلیوری برانڈز کے لیے مضبوط پیکیجنگ۔',
  },
  {
    title: 'پروڈکٹ پیکیجنگ بکس',
    description: 'کاسمیٹکس، ملبوسات، تحائف، الیکٹرانکس اور پروموشنل پراڈکٹس کے لیے موزوں پیکیجنگ۔',
  },
  {
    title: 'ریٹیل پیکیجنگ',
    description: 'ایسی شیلف ریڈی پیکیجنگ جو پروڈکٹ کی نمائش اور کسٹمر کے تاثر کو بہتر بنائے۔',
  },
];

const CustomPackagingPage = () => {
  const { isUrdu } = useLanguage();
  const solutions = isUrdu
    ? packagingSolutions.map((item, index) => ({ ...item, ...urduPackaging[index] }))
    : packagingSolutions;

  return (
    <>
      <Helmet>
        <title>Custom Packaging - Zain Packages</title>
        <meta name="description" content="Explore custom packaging solutions from Zain Packages including food boxes, pizza boxes, product packaging boxes, and retail packaging." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-[linear-gradient(180deg,#ffffff_0%,#f4f6f9_100%)]">
          <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className={`text-center ${isUrdu ? 'font-urdu' : ''}`}>
              <p className={`text-sm font-bold text-[#28C76F] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                {isUrdu ? 'اپنی مرضی کی پیکیجنگ' : 'Custom Packaging'}
              </p>
              <h1 className="mt-4 text-5xl font-black tracking-tight text-slate-950 md:text-6xl">
                {isUrdu ? 'فوڈ، ریٹیل اور برانڈڈ پراڈکٹس کے لیے بہتر پیکیجنگ' : 'Packaging solutions built for food, retail, and branded products'}
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                {isUrdu
                  ? 'ہم فوڈ برانڈز، ریٹیل شیلفز، پروموشنل کیمپینز اور پراڈکٹ لانچز کے لیے ایسی پیکیجنگ تیار کرتے ہیں جو استعمال میں بھی بہتر ہو اور دکھنے میں بھی نمایاں ہو۔'
                  : 'We create practical and presentation-focused packaging for takeaway brands, product launches, retail shelves, and promotional campaigns.'}
              </p>
              <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2rem] shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
                <img src={siteImages.packaging} alt="Custom packaging for retail and food products" className="h-[320px] w-full object-cover" />
              </div>
            </div>
          </section>

          <section className="pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-6 md:grid-cols-2">
                {solutions.map((item, index) => (
                  <div key={item.title} className={`rounded-[1.9rem] border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <div className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${isUrdu ? '' : 'uppercase tracking-[0.2em]'} ${
                      index % 2 === 0 ? 'bg-[#28C76F]/10 text-[#28C76F]' : 'bg-[#FF6F00]/10 text-[#FF6F00]'
                    }`}>
                      {isUrdu ? 'پیکیجنگ سلوشن' : 'Packaging Solution'}
                    </div>
                    <h2 className="mt-5 text-3xl font-black text-slate-950">{item.title}</h2>
                    <p className="mt-4 text-lg leading-8 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <Link to="/quote">
                  <Button className="rounded-full bg-[#1E90FF] px-7 font-bold text-white hover:bg-[#28C76F]">
                    {isUrdu ? 'پیکیجنگ کی قیمت معلوم کریں' : 'Request Packaging Quote'}
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CustomPackagingPage;
