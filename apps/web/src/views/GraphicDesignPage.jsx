'use client';

import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { designServices, siteImages } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const urduDesignServices = [
  'لوگو ڈیزائن',
  'پیکیجنگ ڈیزائن',
  'ٹشو بکس ڈیزائن',
  'کارپوریٹ شناخت ڈیزائن',
  'پرنٹ کے لیے تیار آرٹ ورک',
  'برانڈنگ ڈیزائن',
];

const GraphicDesignPage = () => {
  const { isUrdu } = useLanguage();
  const services = isUrdu ? urduDesignServices : designServices;

  return (
    <>
      <Helmet>
        <title>Graphic Design - Zain Packages</title>
        <meta name="description" content="Creative graphic design services from Zain Packages including logo design, packaging design, tissue box design, corporate identity design, print-ready artwork, and branding design." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-white">
          <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div className={isUrdu ? 'font-urdu text-right' : ''}>
                <p className={`text-sm font-bold text-[#FF4DA6] ${isUrdu ? '' : 'uppercase tracking-[0.24em]'}`}>
                  {isUrdu ? 'گرافک ڈیزائن سروسز' : 'Graphic Design Services'}
                </p>
                <h1 className="mt-4 text-5xl font-black tracking-tight text-slate-950 md:text-6xl">
                  {isUrdu ? 'ایسا ڈیزائن جو پیکیجنگ کو برانڈ کی پہچان بنائے' : 'Creative design that turns packaging into branding'}
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                  {isUrdu
                    ? 'ہماری ڈیزائن ٹیم ٹشو بکس، پیکیجنگ، پرنٹ مٹیریلز اور کارپوریٹ شناخت کے لیے ایسا ڈیزائن تیار کرتی ہے جو پروڈکشن میں بھی پروفیشنل نظر آئے۔'
                    : 'Our design team builds clear brand visuals for tissue boxes, packaging systems, print-ready layouts, and full corporate identity materials that look professional in production.'}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link to="/contact">
                    <Button className="rounded-full bg-[#FF4DA6] px-7 font-bold text-white hover:bg-[#1E90FF]">
                      {isUrdu ? 'ڈیزائن پراجیکٹ شروع کریں' : 'Start a Design Project'}
                    </Button>
                  </Link>
                  <Link to="/order">
                    <Button variant="outline" className="rounded-full border-2 border-[#1E90FF]/20 px-7 font-bold text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white">
                      {isUrdu ? 'اپنا ڈیزائن اپ لوڈ کریں' : 'Upload Your Design'}
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#eef7ff_0%,#f4f6f9_42%,#fff3ea_68%,#fef0f8_100%)] p-8">
                <div className="mb-6 overflow-hidden rounded-[1.5rem]">
                  <img src={siteImages.graphicDesign} alt="Graphic design and branding workspace" className="h-56 w-full object-cover" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {services.map((service, index) => (
                    <div key={service} className={`rounded-[1.4rem] bg-white/80 p-5 shadow-sm backdrop-blur-sm ${isUrdu ? 'font-urdu text-right' : ''}`}>
                      <div className={`h-2 w-14 rounded-full ${
                        index % 3 === 0 ? 'bg-[#1E90FF]' :
                        index % 3 === 1 ? 'bg-[#FF6F00]' :
                        'bg-[#FF4DA6]'
                      }`} />
                      <h2 className="mt-4 text-xl font-bold text-slate-950">{service}</h2>
                    </div>
                  ))}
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

export default GraphicDesignPage;
