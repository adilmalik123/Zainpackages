import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Menu, MessageCircle, X, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { company } from '@/data/siteContent';
import { useLanguage } from '@/context/LanguageContext';

const TikTokIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.24V2h-3.11v12.27a2.9 2.9 0 1 1-2-2.75V8.36a6.03 6.03 0 1 0 5.14 5.96V8.09a7.9 7.9 0 0 0 4.74 1.58V6.69Z" />
  </svg>
);

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isUrdu, toggleLanguage } = useLanguage();

  const navLinks = [
    { name: isUrdu ? 'صفحۂ اول' : 'Home', path: '/' },
    { name: isUrdu ? 'ٹشو بکس' : 'Tissue Boxes', path: '/tissue-box-production' },
    { name: isUrdu ? 'پرنٹنگ سروسز' : 'Printing Services', path: '/printing-services' },
    { name: isUrdu ? 'گرافک ڈیزائن' : 'Graphic Design', path: '/graphic-design' },
    { name: isUrdu ? 'اپنی مرضی کی پیکیجنگ' : 'Custom Packaging', path: '/custom-packaging' },
    { name: isUrdu ? 'آرڈر / کوٹ' : 'Order / Quote', path: '/order' },
    { name: isUrdu ? 'رابطہ' : 'Contact', path: '/contact' },
  ];

  const socialLinks = [
    { name: 'Facebook', href: company.socials.facebook, icon: Facebook, accent: 'hover:text-[#1877F2]' },
    { name: 'Instagram', href: company.socials.instagram, icon: Instagram, accent: 'hover:text-[#E4405F]' },
    { name: 'TikTok', href: company.socials.tiktok, icon: TikTokIcon, accent: 'hover:text-[#111111]' },
    { name: 'YouTube', href: company.socials.youtube, icon: Youtube, accent: 'hover:text-[#FF0000]' },
  ];

  const isActive = (path) => location.pathname === path || (path === '/order' && location.pathname === '/quote');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#a87b2d]/30 bg-[rgba(255,251,244,0.88)] shadow-[0_12px_40px_rgba(17,17,17,0.08)] backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-3 border-b border-[#d8c39a]/50 py-2">
          <div className={`text-xs font-semibold tracking-[0.2em] text-[#8a6726] ${isUrdu ? 'font-urdu' : 'uppercase'}`}>
            {isUrdu ? 'ہمیں سوشل میڈیا پر فالو کریں' : 'Follow Us On Social Media'}
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d8c39a]/70 bg-white text-[#3f3527] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a87b2d] hover:bg-[#fff8ea] ${social.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex h-20 items-center justify-between gap-3">
          <Link to="/" className="group flex items-center">
            <img
              src="/zain-packages-logo.png"
              alt="Zain Packages logo"
              className="h-14 w-auto transition-all duration-300 group-hover:scale-[1.02] sm:h-16 lg:h-20"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = '/zain-packages-logo.svg';
              }}
            />
          </Link>

          <nav className={`hidden xl:flex items-center gap-1 rounded-full border border-[#d8c39a]/70 bg-white px-2 py-1.5 shadow-sm ${isUrdu ? 'font-urdu' : ''}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-gradient-to-r from-[#111111] via-[#A87B2D] to-[#7C3AED] text-white shadow-md'
                    : 'text-[#3f3527] hover:bg-[linear-gradient(135deg,#f6efe2_0%,#ffffff_55%,#f3e8ff_100%)] hover:text-[#111111]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className={`hidden md:flex items-center gap-3 ${isUrdu ? 'font-urdu' : ''}`}>
            <button
              type="button"
              onClick={toggleLanguage}
              className={`rounded-full border border-[#d8c39a]/70 bg-white px-4 py-2 text-sm font-bold text-[#3f3527] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f8f1e4] ${isUrdu ? 'font-urdu' : ''}`}
            >
              {isUrdu ? 'English' : 'اردو'}
            </button>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-[#22C55E]/20 bg-[linear-gradient(135deg,#111111_0%,#1f1f1f_55%,#0f766e_100%)] px-5 py-2.5 text-sm font-bold text-[#f8f1e4] shadow-[0_14px_30px_rgba(17,17,17,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2b2b2b]"
            >
              <MessageCircle className={`${isUrdu ? 'ml-2' : 'mr-2'} h-4 w-4`} />
              {isUrdu ? 'واٹس ایپ' : 'WhatsApp'}
            </a>
            <Link to="/order">
              <Button className={`rounded-full border-0 bg-[linear-gradient(135deg,#A87B2D_0%,#D4A64A_55%,#F97316_100%)] px-6 font-bold text-white shadow-vibrant-orange transition-all duration-300 hover:scale-105 hover:brightness-95 ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'آرڈر دیں' : 'Order Now'}
              </Button>
            </Link>
          </div>

          <button
            className="xl:hidden rounded-lg p-2 text-[#3f3527] transition-colors hover:bg-[#f6efe2]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="absolute left-0 top-20 w-full border-t border-[#d8c39a]/60 bg-[rgba(255,251,244,0.98)] shadow-2xl xl:hidden">
            <nav className={`flex flex-col space-y-2 p-4 ${isUrdu ? 'font-urdu text-right' : ''}`}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-all duration-200 ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-[#111111] via-[#A87B2D] to-[#7C3AED] text-white shadow-md'
                      : 'text-[#3f3527] hover:bg-[linear-gradient(135deg,#f6efe2_0%,#ffffff_55%,#f3e8ff_100%)]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="grid grid-cols-4 gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className={`flex h-11 items-center justify-center rounded-xl border border-[#d8c39a]/70 bg-white text-[#3f3527] shadow-sm transition-all duration-300 hover:bg-[#fff8ea] ${social.accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
              <div className="grid gap-3 pb-2 pt-4">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="h-12 rounded-xl border border-[#d8c39a]/70 bg-white px-4 py-3 text-sm font-bold text-[#3f3527] shadow-sm"
                >
                  {isUrdu ? 'English' : 'اردو'}
                </button>
                <Link to="/order" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="h-12 w-full rounded-xl bg-[linear-gradient(135deg,#A87B2D_0%,#D4A64A_55%,#F97316_100%)] font-bold text-white shadow-vibrant-orange hover:brightness-95">
                    {isUrdu ? 'آرڈر دیں' : 'Order Now'}
                  </Button>
                </Link>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-12 items-center justify-center rounded-xl bg-[#111111] px-4 py-3 font-bold text-[#f8f1e4] shadow-[0_14px_30px_rgba(17,17,17,0.24)]"
                >
                  <MessageCircle className={`${isUrdu ? 'ml-2' : 'mr-2'} h-4 w-4`} />
                  {isUrdu ? 'واٹس ایپ' : 'WhatsApp'}
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
