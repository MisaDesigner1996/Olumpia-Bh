import React, { useState } from 'react';
import { ArrowRight, Phone, Mail, MessageCircle, ArrowUp } from 'lucide-react';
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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-16">
      {/* 3-Column Pre-Footer Utility Strip (Matching Reference Structure) */}
      <section className="bg-[#f6f6f6] border-t border-b border-[#e5e5e5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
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
                  className="flex-1 px-3 py-2 text-xs text-[#141414] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-3.5 bg-black text-white hover:bg-[#292929] transition-colors flex items-center justify-center"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Center: Bahrain Support & Store Finder */}
          <div className="space-y-3 md:border-x md:border-[#e5e5e5] md:px-6">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#141414]">
              SEEF MALL · SAAR MALL · CUSTOMER SUPPORT
            </h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Saturday to Thursday, 10:00 AM – 7:00 PM
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#141414] tabular-nums">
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
              className="text-[11px] font-bold uppercase tracking-[0.14em] underline underline-offset-4 text-[#141414] hover:text-[#bf3334]"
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

      {/* Monochrome Black Main Footer (Preserving 100% of Olympia Sports Columns & Links) */}
      <div className="bg-black text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* MEN */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
              MEN
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              {['Footwear', 'Apparel', 'Accessories', 'View All'].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectDepartment('Men', item === 'View All' ? undefined : item)
                    }
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* WOMEN */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
              WOMEN
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              {['Footwear', 'Apparel', 'Accessories', 'View All'].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectDepartment('Women', item === 'View All' ? undefined : item)
                    }
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* KIDS */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
              KIDS
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              {['Footwear', 'Apparel', 'Accessories', 'Infants', 'View All'].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectDepartment('Kids', item === 'View All' ? undefined : item)
                    }
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* FITNESS EQUIPMENT */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
              FITNESS EQUIPMENT
            </h4>
            <ul className="space-y-2 text-xs text-white/70">
              {[
                'Stations',
                'Accessories Fitness',
                'Cardio Machines',
                'Free Weights',
                'Tables',
                'View All',
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectDepartment('Fitness Equipment', item === 'View All' ? undefined : item)
                    }
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* INFORMATION */}
          <div className="col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white mb-4">
              INFORMATION
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-white/70">
              <button
                type="button"
                onClick={onOpenAccount}
                className="text-left hover:text-white transition-colors"
              >
                Login/Register
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('about-us')}
                className="text-left hover:text-white transition-colors"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('store-finder')}
                className="text-left hover:text-white transition-colors"
              >
                Store Finder
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('delivery-and-return-information')}
                className="text-left hover:text-white transition-colors"
              >
                Delivery and Return Information
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('exchange-and-return-policy')}
                className="text-left hover:text-white transition-colors"
              >
                Exchange and Return Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('privacy-policy')}
                className="text-left hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('terms-and-conditions')}
                className="text-left hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('faq')}
                className="text-left hover:text-white transition-colors"
              >
                FAQ&apos;s
              </button>
              <button
                type="button"
                onClick={() => onOpenInfoPage('payment-methods')}
                className="text-left hover:text-white transition-colors"
              >
                Payment Methods
              </button>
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
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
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
