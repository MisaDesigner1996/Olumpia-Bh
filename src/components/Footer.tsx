import React, { useState } from 'react';
import { ArrowRight, Phone, Mail, MessageCircle, ArrowUp, Plus, Minus } from 'lucide-react';
import { Department, OLYMPIA_ASSETS } from '../data/olympiaData';

interface FooterProps {
  onSelectDepartment: (dept: Department | 'Offers' | 'All', subCategory?: string) => void;
  onOpenInfoPage: (pageId: string) => void;
  onOpenAccount: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectDepartment,
  onOpenInfoPage,
  onOpenAccount,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const departmentColumns: {
    key: string;
    title: string;
    dept: Department;
    items: string[];
  }[] = [
    {
      key: 'men',
      title: 'MEN',
      dept: 'Men',
      items: ['Footwear', 'Apparel', 'Accessories', 'View All'],
    },
    {
      key: 'women',
      title: 'WOMEN',
      dept: 'Women',
      items: ['Footwear', 'Apparel', 'Accessories', 'View All'],
    },
    {
      key: 'kids',
      title: 'KIDS',
      dept: 'Kids',
      items: ['Footwear', 'Apparel', 'Accessories', 'Infants', 'View All'],
    },
    {
      key: 'fitness',
      title: 'FITNESS EQUIPMENT',
      dept: 'Fitness Equipment',
      items: [
        'Stations',
        'Accessories Fitness',
        'Cardio Machines',
        'Free Weights',
        'Tables',
        'View All',
      ],
    },
  ];

  const infoLinks: { label: string; action: () => void }[] = [
    { label: 'Login/Register', action: onOpenAccount },
    { label: 'About Us', action: () => onOpenInfoPage('about-us') },
    { label: 'Store Finder', action: () => onOpenInfoPage('store-finder') },
    {
      label: 'Delivery and Return Information',
      action: () => onOpenInfoPage('delivery-and-return-information'),
    },
    {
      label: 'Exchange and Return Policy',
      action: () => onOpenInfoPage('exchange-and-return-policy'),
    },
    { label: 'Privacy Policy', action: () => onOpenInfoPage('privacy-policy') },
    { label: 'Terms & Conditions', action: () => onOpenInfoPage('terms-and-conditions') },
    { label: "FAQ's", action: () => onOpenInfoPage('faq') },
    { label: 'Payment Methods', action: () => onOpenInfoPage('payment-methods') },
  ];

  return (
    <footer className="mt-14 sm:mt-16">
      {/* 3-Column Pre-Footer Utility Strip */}
      <section className="bg-[#f6f6f6] border-t border-b border-[#e5e5e5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-9 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
          {/* Left: Newsletter / Offers */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#141414]">
              OLYMPIA SPORTS UPDATES
            </h3>
            <p className="text-xs text-[#555555] max-w-xs mx-auto leading-relaxed">
              Free delivery around Bahrain on all orders over BD 50! Sign up for new arrivals and
              season sale updates.
            </p>
            {subscribed ? (
              <p className="text-xs font-semibold text-[#141414] py-2">
                Thank you for subscribing to Olympia Sports Bahrain.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="max-w-xs mx-auto flex border border-[#cccccc] bg-white"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your e-mail"
                  className="flex-1 min-w-0 px-3 py-2.5 text-xs text-[#141414] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 bg-black text-white hover:bg-[#292929] transition-colors flex items-center justify-center shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Center: Bahrain Support & Store Finder */}
          <div className="space-y-3 border-y border-[#e5e5e5] py-6 md:py-0 md:border-y-0 md:border-x md:px-6">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#141414]">
              SEEF MALL · SAAR MALL · CUSTOMER SUPPORT
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Saturday to Thursday, 10:00 AM – 7:00 PM
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-[#141414] tabular-nums">
              <a href="tel:+97332135751" className="inline-flex items-center gap-1.5 hover:underline">
                <Phone className="w-3.5 h-3.5" />
                +973 32135751
              </a>
              <a
                href="mailto:info@olympiasports.bh"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                info@olympiasports.bh
              </a>
            </div>
            <button
              type="button"
              onClick={() => onOpenInfoPage('store-finder')}
              className="text-[11px] font-bold uppercase tracking-[0.14em] underline underline-offset-4 text-[#141414] hover:text-[#bf3334] py-1"
            >
              STORE FINDER
            </button>
          </div>

          {/* Right: Official Mobile App Downloads */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#141414]">
              GET OLYMPIA SPORTS ON THE GO
            </h3>
            <p className="text-xs text-[#555555]">
              Download the official Olympia Sports Bahrain app for iOS and Android.
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              <a
                href="https://apps.apple.com/ar/app/olympia-sports/id6727008215?l=en-GB"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img
                  src={OLYMPIA_ASSETS.appStore}
                  alt="Download on the App Store"
                  className="h-9 w-auto object-contain"
                />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.fabric.olympia&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img
                  src={OLYMPIA_ASSETS.googlePlay}
                  alt="Get it on Google Play"
                  className="h-9 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Monochrome Black Main Footer */}
      <div className="bg-black text-white">
        {/* MOBILE PLUS/MINUS ACCORDION FOOTER (< md) */}
        <div className="md:hidden px-4 pt-4 pb-8">
          <div className="divide-y divide-white/15 border-b border-white/15">
            {departmentColumns.map((col) => {
              const isOpen = !!openSections[col.key];
              return (
                <div key={col.key}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(col.key)}
                    className="w-full min-h-[50px] py-3.5 flex items-center justify-between text-left text-[11px] font-bold uppercase tracking-[0.16em] text-white"
                  >
                    <span>{col.title}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-white/80 shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/80 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <ul className="pb-4 space-y-2.5 text-xs text-white/75">
                      {col.items.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() =>
                              onSelectDepartment(col.dept, item === 'View All' ? undefined : item)
                            }
                            className="py-0.5 hover:text-white transition-colors text-left"
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}

            {/* INFORMATION Mobile Accordion */}
            <div>
              <button
                type="button"
                aria-expanded={!!openSections['information']}
                onClick={() => toggleSection('information')}
                className="w-full min-h-[50px] py-3.5 flex items-center justify-between text-left text-[11px] font-bold uppercase tracking-[0.16em] text-white"
              >
                <span>INFORMATION</span>
                {openSections['information'] ? (
                  <Minus className="w-4 h-4 text-white/80 shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-white/80 shrink-0" />
                )}
              </button>
              {openSections['information'] && (
                <ul className="pb-4 space-y-2.5 text-xs text-white/75">
                  {infoLinks.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="py-0.5 text-left hover:text-white transition-colors"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col items-center gap-4 text-center">
            <img
              src={OLYMPIA_ASSETS.paymentOption}
              alt="Payment Methods"
              className="h-6 w-auto max-w-full object-contain bg-transparent"
            />
            <a
              href="https://api.whatsapp.com/send?phone=97332135751"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white tabular-nums"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp: +973 32135751</span>
            </a>
          </div>
        </div>

        {/* DESKTOP & TABLET MULTI-COLUMN FOOTER (md+) */}
        <div className="hidden md:grid max-w-[1440px] mx-auto px-8 py-14 grid-cols-3 lg:grid-cols-6 gap-8">
          {departmentColumns.map((col) => (
            <div key={col.key}>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2 text-xs text-white/70">
                {col.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectDepartment(col.dept, item === 'View All' ? undefined : item)
                      }
                      className="hover:text-white transition-colors text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* INFORMATION */}
          <div className="col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
              INFORMATION
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-white/70">
              {infoLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="text-left hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <img
                src={OLYMPIA_ASSETS.paymentOption}
                alt="Payment Methods"
                className="h-7 w-auto object-contain bg-transparent"
              />
              <a
                href="https://api.whatsapp.com/send?phone=97332135751"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white tabular-nums"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: +973 32135751</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bottom Strip */}
        <div className="border-t border-white/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 pb-16 sm:pb-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/60 text-center">
            <p>© Copyright 2026 Olympia Sports. All Right Reserved</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 uppercase tracking-[0.12em] text-white/80 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
