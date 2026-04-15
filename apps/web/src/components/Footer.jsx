import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import { colorBands, company } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const TikTokIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.24V2h-3.11v12.27a2.9 2.9 0 1 1-2-2.75V8.36a6.03 6.03 0 1 0 5.14 5.96V8.09a7.9 7.9 0 0 0 4.74 1.58V6.69Z" />
  </svg>
);

const Footer = () => {
  const { isUrdu } = useLanguage();

  const pages = [
    [isUrdu ? 'صفحہ اول' : 'Home', '/'],
    [isUrdu ? 'ٹشو بکس' : 'Tissue Boxes', '/tissue-box-production'],
    [isUrdu ? 'پرنٹنگ سروسز' : 'Printing Services', '/printing-services'],
    [isUrdu ? 'گرافک ڈیزائن' : 'Graphic Design', '/graphic-design'],
    [isUrdu ? 'کسٹم پیکیجنگ' : 'Custom Packaging', '/custom-packaging'],
    [isUrdu ? 'آرڈر / کوٹ' : 'Order / Quote', '/order'],
    [isUrdu ? 'رابطہ' : 'Contact', '/contact'],
  ];

  const socialLinks = [
    { name: 'Facebook', href: company.socials.facebook, icon: Facebook, accent: 'hover:border-[#1877F2]/50 hover:bg-[#1877F2]/15' },
    { name: 'Instagram', href: company.socials.instagram, icon: Instagram, accent: 'hover:border-[#E4405F]/50 hover:bg-[#E4405F]/15' },
    { name: 'TikTok', href: company.socials.tiktok, icon: TikTokIcon, accent: 'hover:border-white/40 hover:bg-white/10' },
    { name: 'YouTube', href: company.socials.youtube, icon: Youtube, accent: 'hover:border-[#FF0000]/50 hover:bg-[#FF0000]/15' },
  ];

  return (
    <footer className={`relative overflow-hidden bg-[#0B3C5D] text-white ${isUrdu ? 'font-urdu' : ''}`}>
      <div className="grid h-2 w-full grid-cols-4">
        {colorBands.map((color) => (
          <div key={color} style={{ backgroundColor: color }} />
        ))}
      </div>

      <div className="absolute -top-24 right-0 h-64 w-64 rounded-full bg-[#1E90FF]/20 blur-[100px]" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[#FF4DA6]/16 blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className={`space-y-6 ${isUrdu ? 'text-right' : ''}`}>
            <div className={`flex items-center ${isUrdu ? 'justify-end' : ''}`}>
              <img
                src="/zain-packages-logo.png"
                alt="Zain Packages logo"
                className="h-16 w-auto sm:h-20"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = '/zain-packages-logo.svg';
                }}
              />
            </div>
            <p className="leading-relaxed text-[#d6e4ef]">
              {isUrdu
                ? 'جدید ٹشو بکس، پیکیجنگ ڈیزائن، پروفیشنل پرنٹنگ، فلنگ اور ڈیلیوری کی مکمل سروس۔'
                : 'Modern custom tissue box production, packaging design, professional printing, filling, and delivery for growing businesses.'}
            </p>
          </div>

          <div className={isUrdu ? 'text-right' : ''}>
            <h3 className="mb-6 bg-gradient-to-r from-[#FFFFFF] via-[#FFC107] to-[#FF4DA6] bg-clip-text text-lg font-bold text-transparent">
              {isUrdu ? 'صفحات' : 'Pages'}
            </h3>
            <nav className="flex flex-col space-y-3">
              {pages.map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  className={`group flex items-center text-[#d6e4ef] transition-colors duration-200 hover:text-white ${isUrdu ? 'justify-end' : ''}`}
                >
                  <span className={`h-2 w-2 rounded-full bg-[#00CFE8] opacity-0 transition-opacity group-hover:opacity-100 ${isUrdu ? 'ml-2' : 'mr-2'}`} />
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className={isUrdu ? 'text-right' : ''}>
            <h3 className="mb-6 bg-gradient-to-r from-[#1E90FF] via-[#FFFFFF] to-[#28C76F] bg-clip-text text-lg font-bold text-transparent">
              {isUrdu ? 'رابطہ معلومات' : 'Contact Info'}
            </h3>
            <div className="flex flex-col space-y-4">
              <div className={`group flex items-start gap-3 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <div className="rounded-lg bg-white/10 p-2 transition-colors duration-300 group-hover:bg-[#1E90FF]">
                  <MapPin className="h-4 w-4 text-[#d6e4ef] group-hover:text-white" />
                </div>
                <span className="mt-1 text-[#d6e4ef]">{company.address}</span>
              </div>
              <div className={`group flex items-center gap-3 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <div className="rounded-lg bg-white/10 p-2 transition-colors duration-300 group-hover:bg-[#FF6F00]">
                  <Phone className="h-4 w-4 text-[#d6e4ef] group-hover:text-white" />
                </div>
                <span className="text-[#d6e4ef]">{company.phone}</span>
              </div>
              <div className={`group flex items-center gap-3 ${isUrdu ? 'flex-row-reverse' : ''}`}>
                <div className="rounded-lg bg-white/10 p-2 transition-colors duration-300 group-hover:bg-[#FF4DA6]">
                  <Mail className="h-4 w-4 text-[#d6e4ef] group-hover:text-white" />
                </div>
                <span className="text-[#d6e4ef]">{company.email}</span>
              </div>
            </div>
          </div>

          <div className={isUrdu ? 'text-right' : ''}>
            <h3 className="mb-6 bg-gradient-to-r from-[#FFFFFF] via-[#FFC107] to-[#FF6F00] bg-clip-text text-lg font-bold text-transparent">
              {isUrdu ? 'فوری رابطہ' : 'Quick Contact'}
            </h3>
            <div className="grid gap-4">
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#28C76F]/50 hover:bg-[#28C76F]/15 ${isUrdu ? 'flex-row-reverse text-right' : ''}`}
              >
                <MessageCircle className={`${isUrdu ? 'ml-3' : 'mr-3'} h-5 w-5`} />
                <span className="flex flex-col leading-tight">
                  <span>{isUrdu ? 'واٹس ایپ پر بات کریں' : 'Chat on WhatsApp'}</span>
                  <span className="text-base font-bold text-[#FFC107]">{company.whatsappDisplay}</span>
                </span>
              </a>

              <a
                href={`mailto:${company.email}`}
                className={`flex items-center rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1E90FF]/50 hover:bg-[#1E90FF]/15 ${isUrdu ? 'flex-row-reverse' : ''}`}
              >
                <Mail className={`${isUrdu ? 'ml-3' : 'mr-3'} h-5 w-5`} />
                {isUrdu ? 'اپنا ڈیزائن ای میل کریں' : 'Email Your Artwork'}
              </a>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#b9cfde]">
                {isUrdu ? 'سوشل میڈیا' : 'Social Media'}
              </h4>
              <div className={`flex flex-wrap gap-3 ${isUrdu ? 'justify-end' : ''}`}>
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 ${social.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-12 flex flex-col items-center justify-between space-y-4 border-t border-white/10 pt-8 md:flex-row md:space-y-0 ${isUrdu ? 'text-center md:text-right' : ''}`}>
          <p className="text-sm text-[#b9cfde]">
            © 2026 {company.name}. {isUrdu ? 'تمام حقوق محفوظ ہیں۔' : 'All rights reserved.'}
          </p>
          <p className="text-sm text-[#b9cfde]">
            {isUrdu
              ? 'ٹشو بکس، پرنٹنگ، پیکیجنگ اور برانڈنگ کے جدید حل۔'
              : 'Custom tissue boxes, printing, packaging, and branding for modern businesses.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
