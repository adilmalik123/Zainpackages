'use client';

import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { secondaryServices, siteImages } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const urduServices = [
  'بروشر پرنٹنگ',
  'ریسٹورنٹ مینیو پرنٹنگ',
  'کارپوریٹ آئیڈینٹیٹی مٹیریلز',
  'بزنس کارڈز اور اسٹیشنری',
  'پیزا بکس',
  'فوڈ پیکیجنگ بکس',
  'پروڈکٹ پیکیجنگ بکس',
  'پرنٹڈ ہینڈ بیگز اور پیپر بیگز',
  'ریٹیل پیکیجنگ',
  'مارکیٹنگ مٹیریلز',
];

const PrintingServicesPage = () => {
  const { isUrdu } = useLanguage();
  const services = isUrdu
    ? secondaryServices.map((service, index) => ({ ...service, title: urduServices[index] || service.title }))
    : secondaryServices;

  return (
    <>
      <Helmet>
        <title>Printing Services - Zain Packages</title>
        <meta name="description" content="Discover brochure printing, restaurant menu printing, business cards, marketing materials, packaging printing, and other professional printing services from Zain Packages." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-[linear-gradient(180deg,#f4f6f9_0%,#ffffff_100%)]">
          <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className={`rounded-[2rem] bg-gradient-to-r from-[#1E90FF] via-[#00CFE8] to-[#FF6F00] px-8 py-12 text-white shadow-[0_24px_80px_rgba(30,144,255,0.24)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
              <div className="mb-8 overflow-hidden rounded-[1.5rem]">
                <img src={siteImages.printing} alt="High-quality printing services" className="h-64 w-full object-cover" />
              </div>
              <p className={`text-sm font-bold text-white/70 ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                {isUrdu ? 'پرنٹنگ سروسز' : 'Printing Services'}
              </p>
              <h1 className="mt-4 text-5xl font-black tracking-tight md:text-6xl">
                {isUrdu ? 'ہر کاروبار کے لیے معیاری اور پروفیشنل پرنٹنگ' : 'Bright, professional print production for every business need'}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white/85">
                {isUrdu
                  ? 'بروشرز، مینیو، بزنس اسٹیشنری، مارکیٹنگ مٹیریلز اور پیکیجنگ پرنٹس تک، ہم ایسی پرنٹنگ فراہم کرتے ہیں جو آپ کے برانڈ کو نمایاں بنائے۔'
                  : 'From brochures and menus to business stationery, marketing materials, and packaging prints, we produce sharp, high-quality print work that supports your brand.'}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/quote">
                  <Button className="rounded-full bg-white px-7 font-bold text-[#1E90FF] hover:bg-[#F4F6F9]">
                    {isUrdu ? 'قیمت معلوم کریں' : 'Request a Quote'}
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="rounded-full border-2 border-white/40 bg-transparent px-7 font-bold text-white hover:bg-white hover:text-[#1E90FF]">
                    {isUrdu ? 'ہماری ٹیم سے بات کریں' : 'Talk to Our Team'}
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          <section className="pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {services.map((service, index) => (
                  <div key={service.title} className={`rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.05)] ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    <div className={`inline-flex rounded-2xl p-3 ${
                      index % 4 === 0 ? 'bg-[#1E90FF]/10 text-[#1E90FF]' :
                      index % 4 === 1 ? 'bg-[#FF6F00]/10 text-[#FF6F00]' :
                      index % 4 === 2 ? 'bg-[#28C76F]/10 text-[#28C76F]' :
                      'bg-[#FF4DA6]/10 text-[#FF4DA6]'
                    }`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-slate-950">{service.title}</h2>
                    <p className="mt-3 leading-7 text-slate-600">
                      {isUrdu
                        ? 'واضح رنگوں، صاف فنشنگ اور آپ کے کاروباری استعمال کے مطابق بہتر مشورے کے ساتھ معیاری پرنٹنگ۔'
                        : 'Professionally printed with strong color reproduction, clean finishing, and practical production guidance based on your business use case.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PrintingServicesPage;
