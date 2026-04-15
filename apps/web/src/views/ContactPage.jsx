'use client';

import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { company } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const ContactPage = () => {
  const { isUrdu } = useLanguage();

  const contactInfo = [
    {
      icon: MapPin,
      title: isUrdu ? 'پتہ' : 'Address',
      content: company.address,
      color: 'text-[#1E90FF]',
      bg: 'bg-[#1E90FF]/10',
    },
    {
      icon: Phone,
      title: isUrdu ? 'فون' : 'Phone',
      content: company.phone,
      color: 'text-[#FF6F00]',
      bg: 'bg-[#FF6F00]/10',
    },
    {
      icon: Mail,
      title: isUrdu ? 'ای میل' : 'Email',
      content: company.email,
      color: 'text-[#FF4DA6]',
      bg: 'bg-[#FF4DA6]/10',
    },
    {
      icon: Clock,
      title: isUrdu ? 'اوقات کار' : 'Business Hours',
      content: company.hours,
      color: 'text-[#28C76F]',
      bg: 'bg-[#28C76F]/10',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Zain Packages</title>
        <meta name="description" content="Contact Zain Packages by phone, email, WhatsApp, or contact form for custom tissue box production, printing, packaging, and design services." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(30,144,255,0.16),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(255,77,166,0.14),_transparent_22%),linear-gradient(180deg,#ffffff_0%,#f4f6f9_100%)] py-20">
            <div className="pointer-events-none absolute left-0 top-0 h-96 w-full bg-gradient-to-b from-[#1E90FF]/10 to-transparent" />

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`mb-16 text-center ${isUrdu ? 'font-urdu' : ''}`}
              >
                <span className="mb-4 inline-flex items-center justify-center rounded-full bg-[#1E90FF]/10 px-4 py-1.5 text-sm font-bold text-[#1E90FF]">
                  <MessageSquare className={`${isUrdu ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  {isUrdu ? 'زین پیکجز سے رابطہ کریں' : 'Contact Zain Packages'}
                </span>
                <h1 className="mb-6 text-5xl font-black tracking-tight md:text-6xl">
                  {isUrdu ? 'اپنے اگلے ' : 'Let’s plan your next '}
                  <span className="text-gradient-vibrant">{isUrdu ? 'پرنٹ اور پیکیجنگ پراجیکٹ' : 'print and packaging project'}</span>
                </h1>
                <p className="mx-auto max-w-3xl text-xl font-medium text-muted-foreground">
                  {isUrdu
                    ? 'ٹشو بکس، پیکیجنگ، پرنٹنگ آرڈر اور ڈیزائن کے لیے فون، ای میل، واٹس ایپ یا فارم کے ذریعے رابطہ کریں۔'
                    : 'Reach us by phone, email, WhatsApp, or contact form for custom tissue boxes, packaging, print orders, and creative design support.'}
                </p>
              </motion.div>

              <div className="mb-10 flex justify-center">
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center rounded-full bg-[#28C76F] px-6 py-3 font-bold text-white shadow-[0_20px_50px_rgba(40,199,111,0.28)] transition-transform hover:-translate-y-0.5 ${isUrdu ? 'font-urdu' : ''}`}
                >
                  <MessageCircle className={`${isUrdu ? 'ml-2' : 'mr-2'} h-5 w-5`} />
                  <span className="flex flex-col leading-tight text-left">
                    <span>{isUrdu ? 'واٹس ایپ پر بات کریں' : 'Chat on WhatsApp'}</span>
                    <span className="text-base font-bold text-white/90">{company.whatsappDisplay}</span>
                  </span>
                </a>
              </div>

              <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="relative"
                >
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#1E90FF] to-[#00CFE8] opacity-20 blur" />
                  <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                    <div className="h-2 w-full bg-gradient-to-r from-[#1E90FF] to-[#00CFE8]" />
                    <div className="p-1">
                      <ContactForm type="consultation" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="relative"
                >
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#FF6F00] to-[#FF4DA6] opacity-20 blur" />
                  <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                    <div className="h-2 w-full bg-gradient-to-r from-[#FF6F00] to-[#FF4DA6]" />
                    <div className="p-1">
                      <ContactForm type="inquiry" />
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border-2 border-border bg-card p-10 shadow-lg"
              >
                <h2 className={`mb-10 text-center text-3xl font-bold tracking-tight ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'رابطہ معلومات' : 'Contact Information'}
                </h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                  {contactInfo.map((info) => (
                    <div key={info.title} className={`group text-center ${isUrdu ? 'font-urdu' : ''}`}>
                      <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${info.bg} transform transition-transform duration-300 group-hover:scale-110`}>
                        <info.icon className={`h-8 w-8 ${info.color}`} />
                      </div>
                      <h3 className="mb-2 text-lg font-bold">{info.title}</h3>
                      <p className="font-medium text-muted-foreground">{info.content}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
