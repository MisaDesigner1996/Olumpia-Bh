import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  ANNOUNCEMENT_TEXT,
  Department,
  EDITORIAL_ASSETS,
  NAV_DEPARTMENTS,
  NavDepartment,
  OLYMPIA_ASSETS,
  Product,
  PRODUCTS,
  ProductType,
} from '../data/olympiaData';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import { AnimatedTitle, LUXURY_EASE, RevealBlock } from './MotionPrimitives';
import { AboutUsVonderSection } from './AboutUsVonderSection';

interface Option2StorefrontProps {
  activeDepartment: Department | 'Offers' | 'All';
  activeType: ProductType | 'All';
  onSelectDepartment: (
    dept: Department | 'Offers' | 'All',
    subCategory?: string,
    type?: ProductType | 'All'
  ) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
  cartCount: number;
  userEmail: string | null;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenInfoPage: (pageId: string) => void;
}

const HERO_SLIDES = [
  {
    id: 'season-sale',
    title: ['SEASON SALE:', 'NEW STYLES ADDED'],
    subtitle: 'Free delivery around Bahrain on all orders over BD 50!',
    cta: 'SHOP NOW',
    image: EDITORIAL_ASSETS.heroSeasonSale,
    department: 'Offers' as const,
  },
  {
    id: 'adidas-new',
    title: ['ADIDAS RUNNING', '& TRAINING'],
    subtitle: 'Shop for adidas shoes, clothing and view new collections.',
    cta: 'VIEW COLLECTION',
    image: OLYMPIA_ASSETS.adidasMenBanner,
    department: 'Men' as const,
  },
  {
    id: 'fitness-studio',
    title: ['FITNESS EQUIPMENT', 'COLLECTION'],
    subtitle: 'Cardio Machines · Free Weights · Stations · Boxing',
    cta: 'EXPLORE GEAR',
    image: EDITORIAL_ASSETS.fitnessStudio,
    department: 'Fitness Equipment' as const,
  },
];

const CATEGORY_CARDS = [
  {
    label: 'MEN',
    subtitle: 'FOOTWEAR · APPAREL · ACCESSORIES',
    image: OLYMPIA_ASSETS.adidasMenBanner,
    department: 'Men' as Department,
  },
  {
    label: 'WOMEN',
    subtitle: 'FOOTWEAR · APPAREL · ACCESSORIES',
    image: OLYMPIA_ASSETS.adidasWomenBanner,
    department: 'Women' as Department,
  },
  {
    label: 'KIDS',
    subtitle: 'FOOTWEAR · APPAREL · INFANTS',
    image: OLYMPIA_ASSETS.adidasKidsBanner,
    department: 'Kids' as Department,
  },
  {
    label: 'FITNESS EQUIPMENT',
    subtitle: 'CARDIO · FREE WEIGHTS · STATIONS',
    image: EDITORIAL_ASSETS.fitnessStudio,
    department: 'Fitness Equipment' as Department,
  },
  {
    label: 'HIGHLIGHTED OFFERS',
    subtitle: 'SPECIAL OFFERS · UP TO 71% OFF',
    image: OLYMPIA_ASSETS.adidasOffersBanner,
    department: 'Offers' as const,
  },
  {
    label: 'SEASON SALE',
    subtitle: 'NEW STYLES ADDED',
    image: OLYMPIA_ASSETS.saleBanner,
    department: 'Offers' as const,
  },
];

export const Option2Storefront: React.FC<Option2StorefrontProps> = ({
  activeDepartment,
  onSelectDepartment,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
  wishlist,
  cartCount,
  userEmail,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
  onOpenInfoPage,
}) => {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);
  const [categoryPage, setCategoryPage] = useState(0);
  const [bestSellerTab, setBestSellerTab] = useState<'All' | Department>('All');
  const [hoveredDept, setHoveredDept] = useState<NavDepartment | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileDept, setExpandedMobileDept] = useState<string | null>('Men');
  const [openFooterSections, setOpenFooterSections] = useState<Record<string, boolean>>({});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const toggleFooterSection = (key: string) => {
    setOpenFooterSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const bestSellerRef = useRef<HTMLDivElement>(null);
  const offersSliderRef = useRef<HTMLDivElement>(null);
  const catalogSectionRef = useRef<HTMLElement>(null);

  const currentSlide = HERO_SLIDES[heroIndex];
  const visibleCategories = categoryPage === 0 ? CATEGORY_CARDS.slice(0, 4) : CATEGORY_CARDS.slice(2, 6);

  const bestSellerItems = useMemo(() => {
    if (bestSellerTab === 'All') return PRODUCTS.filter((p) => p.isNewArrival);
    return PRODUCTS.filter((p) => p.department === bestSellerTab);
  }, [bestSellerTab]);

  const specialOffersItems = useMemo(() => {
    if (activeDepartment === 'Offers' || activeDepartment === 'All') {
      return PRODUCTS.filter((p) => p.isSpecialOffer || (p.discountPercent ?? 0) > 0);
    }
    return PRODUCTS.filter((p) => p.department === activeDepartment);
  }, [activeDepartment]);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: 'left' | 'right') => {
    if (!ref.current) return;
    const step = Math.max(280, Math.round(ref.current.clientWidth * 0.75));
    ref.current.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  };

  const handleNavDepartment = (dept: Department | 'Offers' | 'All', subCategory?: string) => {
    onSelectDepartment(dept, subCategory);
    setHoveredDept(null);
    setTimeout(() => {
      catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#141414]">
      {/* 1. TOP BLACK ANNOUNCEMENT BAR (Matching Option 2 Reference) */}
      {bannerVisible && (
        <div className="bg-black text-white text-[10.5px] sm:text-[11px] font-medium tracking-[0.04em]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 min-h-8 py-1.5 flex items-center justify-center relative">
            <p className="text-center pr-7 sm:px-8 leading-snug">{ANNOUNCEMENT_TEXT}</p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss announcement"
              className="absolute right-2 sm:right-8 text-white/80 hover:text-white p-1.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. SINGLE-ROW CLEAN HEADER (Left Logo | Center Nav | Right Currency, Search, Account, Bag) */}
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#ececec]"
        onMouseLeave={() => setHoveredDept(null)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Left: Official Unmodified Olympia Sports Logo + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5 text-[#141414]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectDepartment('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Olympia Sports Bahrain Home"
              className="shrink-0"
            >
              <img
                src={OLYMPIA_ASSETS.logo}
                alt="Olympia Sports"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </a>
          </div>

          {/* Center: Single-Row Uppercase Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141414]"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('opt2-new-arrivals')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-[#bf3334] transition-colors whitespace-nowrap shrink-0"
            >
              NEW ARRIVALS
            </button>

            {NAV_DEPARTMENTS.map((dept) => (
              <div
                key={dept.label}
                className="h-16 flex items-center"
                onMouseEnter={() => setHoveredDept(dept)}
              >
                <button
                  type="button"
                  onClick={() => handleNavDepartment(dept.department)}
                  className={`flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                    dept.department === 'Offers'
                      ? 'text-[#bf3334]'
                      : activeDepartment === dept.department
                      ? 'text-black underline underline-offset-4'
                      : 'hover:text-[#555555]'
                  }`}
                >
                  <span>{dept.label.toUpperCase()}</span>
                  {dept.department !== 'Offers' && <ChevronDown className="w-3 h-3 opacity-60" />}
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                document.getElementById('opt2-about-us')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-[#555555] transition-colors whitespace-nowrap shrink-0"
            >
              ABOUT US
            </button>
          </nav>

          {/* Right: BHD, Search, Wishlist, Account, Bag */}
          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
            <span className="hidden xl:inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555555]">
              BHD
            </span>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="p-1.5 text-[#141414] hover:text-black transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-1.5 text-[#141414] hover:text-black transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-black text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label={userEmail || 'Account'}
              className="p-1.5 text-[#141414] hover:text-black transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Bag"
              className="relative p-1.5 -mr-1.5 text-[#141414] hover:text-black transition-colors flex items-center gap-1"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="text-[11px] font-semibold tabular-nums">{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Hover Mega Menu */}
        {hoveredDept && (
          <div
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#e5e5e5] shadow-lg z-50"
            onMouseLeave={() => setHoveredDept(null)}
          >
            <div className="max-w-[1440px] mx-auto px-8 py-8">
              <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#efefef]">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-black">
                  {hoveredDept.label.toUpperCase()}
                </h3>
                <button
                  type="button"
                  onClick={() => handleNavDepartment(hoveredDept.department)}
                  className="text-xs font-semibold uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#bf3334]"
                >
                  VIEW ALL {hoveredDept.label.toUpperCase()}
                </button>
              </div>
              <div className="grid grid-cols-5 gap-8">
                {hoveredDept.groups.map((group) => (
                  <div key={group.heading}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-black mb-3">
                      {group.heading.toUpperCase()}
                    </p>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() =>
                              handleNavDepartment(
                                hoveredDept.department,
                                item.startsWith('View All') ? undefined : item
                              )
                            }
                            className="text-xs text-[#555555] hover:text-black hover:underline underline-offset-4 transition-colors text-left"
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 3. FULL-BLEED CINEMATIC HERO CAROUSEL (Matching Option 2 Reference) */}
        <section className="relative bg-[#141414]">
          <div className="relative min-h-[340px] h-[54vh] max-h-[460px] sm:max-h-none sm:h-[480px] lg:h-[560px] w-full overflow-hidden">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0.4, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="w-full h-full"
            >
              <ResilientImage
                src={currentSlide.image}
                alt={currentSlide.title.join(' ')}
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />

            <div className="absolute inset-0 max-w-[1440px] mx-auto px-5 sm:px-12 flex flex-col justify-end pb-9 sm:pb-16">
              <AnimatedTitle
                key={currentSlide.id}
                as="h1"
                immediate
                lines={currentSlide.title}
                className="font-editorial uppercase text-[32px] sm:text-5xl lg:text-6xl text-white leading-[0.95] tracking-[0.02em] max-w-2xl"
              />
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-white/90 max-w-md">
                {currentSlide.subtitle}
              </p>
              <div className="mt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={() => handleNavDepartment(currentSlide.department)}
                  className="px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white text-black text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#f6f6f6] transition-colors"
                >
                  {currentSlide.cta}
                </button>
              </div>
            </div>

            {/* Subtle Desktop Left/Right Hero Arrows */}
            <button
              type="button"
              onClick={() =>
                setHeroIndex((i) => (i === 0 ? HERO_SLIDES.length - 1 : i - 1))
              }
              aria-label="Previous hero slide"
              className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/35 hover:bg-black/65 text-white items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setHeroIndex((i) => (i === HERO_SLIDES.length - 1 ? 0 : i + 1))
              }
              aria-label="Next hero slide"
              className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/35 hover:bg-black/65 text-white items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Slide Dots Centered Below Hero (Matching Reference) */}
          <div className="py-3 bg-white flex items-center justify-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}: ${s.title.join(' ')}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  heroIndex === idx ? 'w-5 bg-black' : 'w-2 bg-[#cccccc] hover:bg-[#848484]'
                }`}
              />
            ))}
          </div>
        </section>

        {/* 4. SHOP BY CATEGORY (4-Column Rounded Cards + Centered < 1 / 2 > Pagination) */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10">
          <RevealBlock className="mb-6">
            <AnimatedTitle
              as="h2"
              lines={['SHOP BY CATEGORY']}
              className="font-editorial uppercase text-2xl sm:text-3xl tracking-[0.03em] text-[#141414]"
            />
          </RevealBlock>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {visibleCategories.map((cat, idx) => (
              <RevealBlock key={cat.label} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => handleNavDepartment(cat.department)}
                  className="group w-full text-left"
                >
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#f6f6f6] border border-[#efefef]">
                    <ResilientImage
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#141414]">
                    {cat.label}
                  </p>
                  <p className="mt-0.5 text-[9.5px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#848484] leading-snug">
                    {cat.subtitle}
                  </p>
                </button>
              </RevealBlock>
            ))}
          </div>

          {/* Centered < 1 / 2 > Pager */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCategoryPage((p) => (p === 0 ? 1 : 0))}
              aria-label="Previous categories"
              className="w-8 h-8 rounded-full border border-[#cccccc] hover:border-black flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs text-[#555555] tabular-nums">{categoryPage + 1} / 2</span>
            <button
              type="button"
              onClick={() => setCategoryPage((p) => (p === 1 ? 0 : 1))}
              aria-label="Next categories"
              className="w-8 h-8 rounded-full border border-[#cccccc] hover:border-black flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* 5. NEW ARRIVALS HORIZONTAL PRODUCT SLIDER (With Department Underline Tabs + Arrows + View All) */}
        <section id="opt2-new-arrivals" className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 sm:pt-16">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div className="min-w-0 w-full sm:w-auto">
              <div className="flex items-center justify-between gap-4">
                <AnimatedTitle
                  as="h2"
                  lines={['NEW ARRIVALS']}
                  className="font-editorial uppercase text-2xl sm:text-3xl tracking-[0.03em] text-[#141414]"
                />
                <div className="flex sm:hidden items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollTrack(bestSellerRef, 'left')}
                    aria-label="Scroll New Arrivals left"
                    className="w-8 h-8 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTrack(bestSellerRef, 'right')}
                    aria-label="Scroll New Arrivals right"
                    className="w-8 h-8 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 sm:gap-6 border-b border-[#efefef] overflow-x-auto no-scrollbar max-w-full">
                {(['All', 'Men', 'Women', 'Kids', 'Fitness Equipment'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setBestSellerTab(tab);
                      bestSellerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                    }}
                    className={`pb-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                      bestSellerTab === tab
                        ? 'border-black text-black'
                        : 'border-transparent text-[#848484] hover:text-black'
                    }`}
                  >
                    {tab === 'All' ? 'NEW ARRIVALS' : tab.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrack(bestSellerRef, 'left')}
                aria-label="Scroll New Arrivals left"
                className="w-9 h-9 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(bestSellerRef, 'right')}
                aria-label="Scroll New Arrivals right"
                className="w-9 h-9 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </RevealBlock>

          <div
            ref={bestSellerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x snap-mandatory"
          >
            {bestSellerItems.map((product) => (
              <div
                key={product.id}
                className="w-[64vw] max-w-[235px] sm:max-w-none sm:w-[245px] lg:w-[265px] shrink-0 snap-start"
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectProduct={onSelectProduct}
                  onQuickAdd={onQuickAdd}
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => handleNavDepartment('All')}
              className="px-9 py-2.5 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#292929] transition-colors"
            >
              VIEW ALL
            </button>
          </div>
        </section>

        {/* 6. INTERACTIVE ABOUT US HERITAGE SECTION (Vonder-Style Sticky Animated Text & Preview) */}
        <AboutUsVonderSection
          onOpenInfoPage={onOpenInfoPage}
          onSelectDepartment={(dept) => handleNavDepartment(dept)}
        />

        {/* 7. SPECIAL OFFERS & FEATURED COLLECTION (2-Row Horizontal Slider with Navigation Arrows) */}
        <section
          ref={catalogSectionRef}
          id="opt2-catalog"
          className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 sm:pt-16 scroll-mt-20"
        >
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4 sm:mb-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#bf3334]">
                  UP TO 71% OFF · BAHRAIN
                </p>
                <AnimatedTitle
                  as="h2"
                  lines={['SPECIAL OFFERS &', 'FEATURED COLLECTION']}
                  className="mt-1 font-editorial uppercase text-2xl sm:text-3xl tracking-[0.03em] text-[#141414]"
                />
              </div>
              <div className="flex sm:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollTrack(offersSliderRef, 'left')}
                  aria-label="Scroll Special Offers left"
                  className="w-8 h-8 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(offersSliderRef, 'right')}
                  aria-label="Scroll Special Offers right"
                  className="w-8 h-8 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              {(['All', 'Men', 'Women', 'Kids', 'Fitness Equipment'] as const).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => {
                    onSelectDepartment(dept);
                    offersSliderRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`hidden md:inline-block px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em] border transition-colors ${
                    activeDepartment === dept
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-[#555555] border-[#e5e5e5] hover:border-black'
                  }`}
                >
                  {dept === 'All' ? 'SPECIAL OFFERS' : dept.toUpperCase()}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTrack(offersSliderRef, 'left')}
                aria-label="Scroll Special Offers left"
                className="w-9 h-9 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors ml-2"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(offersSliderRef, 'right')}
                aria-label="Scroll Special Offers right"
                className="w-9 h-9 rounded-full border border-[#cccccc] hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </RevealBlock>

          {/* Mobile & Tablet Horizontal Department Filter Pills */}
          <div className="flex md:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-4">
            {(['All', 'Men', 'Women', 'Kids', 'Fitness Equipment'] as const).map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => {
                  onSelectDepartment(dept);
                  offersSliderRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 border transition-colors ${
                  activeDepartment === dept
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-[#555555] border-[#e5e5e5] hover:border-black'
                }`}
              >
                {dept === 'All' ? 'SPECIAL OFFERS' : dept.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Strictly 2 Rows Horizontal Track with Consistent Card Sizes & Alignment */}
          <div
            ref={offersSliderRef}
            className="grid grid-rows-2 grid-flow-col auto-cols-[64vw] sm:auto-cols-[245px] lg:auto-cols-[265px] gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x snap-mandatory"
          >
            {specialOffersItems.map((product) => (
              <div key={product.id} className="h-full snap-start">
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelectProduct={onSelectProduct}
                  onQuickAdd={onQuickAdd}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 8. STORE & SERVICE HIGHLIGHTS (4-Column Cards Matching Option 2 Lower Grid) */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16">
          <RevealBlock className="mb-6">
            <AnimatedTitle
              as="h2"
              lines={['STORES & SERVICES']}
              className="font-editorial uppercase text-2xl sm:text-3xl tracking-[0.03em] text-[#141414]"
            />
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                title: 'SEEF MALL FLAGSHIP',
                summary: 'Shop 1106, 1190, 1192, 1108 · Everyday: 10:00 AM – 10:00 PM',
                image: OLYMPIA_ASSETS.adidasMenBanner,
                pageId: 'store-finder',
                actionLabel: 'STORE FINDER',
              },
              {
                title: 'SAAR MALL OUTLET',
                summary: 'Saar, Kingdom of Bahrain · Footwear, Apparel & Accessories',
                image: OLYMPIA_ASSETS.adidasWomenBanner,
                pageId: 'store-finder',
                actionLabel: 'VIEW LOCATIONS',
              },
              {
                title: 'BAHRAIN DELIVERY',
                summary: 'Free delivery over BD 50! Orders below BD 50: BHD 2.000 within 48 hrs.',
                image: OLYMPIA_ASSETS.adidasKidsBanner,
                pageId: 'delivery-and-return-information',
                actionLabel: 'READ MORE',
              },
              {
                title: 'RETURNS & SUPPORT',
                summary: '15-day return window · WhatsApp: +973 32135751 · info@olympiasports.bh',
                image: OLYMPIA_ASSETS.adidasOffersBanner,
                pageId: 'faq',
                actionLabel: 'READ FAQ',
              },
            ].map((item, idx) => (
              <RevealBlock key={item.title} delay={idx * 0.06}>
                <div className="flex flex-col h-full">
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#f6f6f6] border border-[#efefef]">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#141414]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#555555] leading-relaxed flex-1">
                    {item.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage(item.pageId)}
                    className="mt-3 self-start text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 text-[#141414] hover:text-[#bf3334]"
                  >
                    {item.actionLabel}
                  </button>
                </div>
              </RevealBlock>
            ))}
          </div>
        </section>
      </main>

      {/* 9. LIGHT WARM-GRAY FOOTER (Desktop 4-Col + Mobile Plus/Minus Accordion + Transparent Payment Strip) */}
      <footer className="mt-14 sm:mt-16 bg-[#f4f4f2] border-t border-[#e5e5e5] text-[#141414]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 pb-8 md:py-14">
          {/* Desktop & Tablet 4-Column Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: NEWSLETTER */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#141414] mb-3">
                NEWSLETTER
              </h4>
              <p className="text-xs text-[#555555] leading-relaxed mb-4">
                Free delivery around Bahrain on all orders over BD 50! Receive new arrivals and
                season sale updates.
              </p>
              {newsletterDone ? (
                <p className="text-xs font-semibold text-[#141414]">
                  Subscribed to Olympia Sports Bahrain updates.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newsletterEmail.trim()) return;
                    setNewsletterDone(true);
                    setNewsletterEmail('');
                  }}
                  className="flex items-center border border-[#cccccc] bg-white rounded-md overflow-hidden"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 px-3 py-2.5 text-xs text-[#141414] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-3 py-2.5 text-[#141414] hover:text-[#bf3334] shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Column 2: CONTACT */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#141414] mb-3">
                CONTACT
              </h4>
              <ul className="space-y-2 text-xs text-[#555555]">
                <li className="tabular-nums">Tel: +973 32135751</li>
                <li className="tabular-nums">Seef Mall: +973 1758 2344</li>
                <li>Customer Support: info@olympiasports.bh</li>
                <li>WhatsApp Support: Saturday – Thursday, 10:00 AM – 7:00 PM</li>
              </ul>
            </div>

            {/* Column 3: SITE MAP */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#141414] mb-3">
                SITE MAP
              </h4>
              <ul className="space-y-2 text-xs text-[#555555]">
                {(['Men', 'Women', 'Kids', 'Fitness Equipment'] as Department[]).map((dept) => (
                  <li key={dept}>
                    <button
                      type="button"
                      onClick={() => handleNavDepartment(dept)}
                      className="hover:text-black transition-colors text-left"
                    >
                      {dept}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavDepartment('Offers')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Special Offers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('opt2-about-us')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="hover:text-black transition-colors text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('store-finder')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Store Finder
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: INFORMATION & TERMS */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#141414] mb-3">
                INFORMATION
              </h4>
              <ul className="space-y-2 text-xs text-[#555555]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('delivery-and-return-information')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Delivery and Return Information
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('exchange-and-return-policy')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Exchange and Return Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('privacy-policy')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('terms-and-conditions')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('faq')}
                    className="hover:text-black transition-colors text-left"
                  >
                    FAQ&apos;s
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoPage('payment-methods')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Payment Methods
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Mobile Newsletter + Plus/Minus Accordion Footer (< md) */}
          <div className="md:hidden">
            <div className="pb-6 border-b border-[#e0e0de]">
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#141414] mb-2">
                NEWSLETTER
              </h4>
              <p className="text-xs text-[#555555] leading-relaxed mb-3.5">
                Free delivery around Bahrain on all orders over BD 50! Receive new arrivals and
                season sale updates.
              </p>
              {newsletterDone ? (
                <p className="text-xs font-semibold text-[#141414]">
                  Subscribed to Olympia Sports Bahrain updates.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newsletterEmail.trim()) return;
                    setNewsletterDone(true);
                    setNewsletterEmail('');
                  }}
                  className="flex items-center border border-[#cccccc] bg-white rounded-md overflow-hidden"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 min-w-0 px-3 py-2.5 text-xs text-[#141414] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-3.5 py-2.5 text-[#141414] hover:text-[#bf3334] shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="divide-y divide-[#e0e0de] border-b border-[#e0e0de]">
              {/* CONTACT Accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={!!openFooterSections['contact']}
                  onClick={() => toggleFooterSection('contact')}
                  className="w-full min-h-[50px] py-3.5 flex items-center justify-between text-left text-xs font-bold uppercase tracking-[0.16em] text-[#141414]"
                >
                  <span>CONTACT</span>
                  {openFooterSections['contact'] ? (
                    <Minus className="w-4 h-4 text-[#141414] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#141414] shrink-0" />
                  )}
                </button>
                {openFooterSections['contact'] && (
                  <ul className="pb-4 space-y-2 text-xs text-[#555555]">
                    <li className="tabular-nums">Tel: +973 32135751</li>
                    <li className="tabular-nums">Seef Mall: +973 1758 2344</li>
                    <li>Customer Support: info@olympiasports.bh</li>
                    <li>WhatsApp Support: Saturday – Thursday, 10:00 AM – 7:00 PM</li>
                  </ul>
                )}
              </div>

              {/* SITE MAP Accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={!!openFooterSections['sitemap']}
                  onClick={() => toggleFooterSection('sitemap')}
                  className="w-full min-h-[50px] py-3.5 flex items-center justify-between text-left text-xs font-bold uppercase tracking-[0.16em] text-[#141414]"
                >
                  <span>SITE MAP</span>
                  {openFooterSections['sitemap'] ? (
                    <Minus className="w-4 h-4 text-[#141414] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#141414] shrink-0" />
                  )}
                </button>
                {openFooterSections['sitemap'] && (
                  <ul className="pb-4 space-y-2.5 text-xs text-[#555555]">
                    {(['Men', 'Women', 'Kids', 'Fitness Equipment'] as Department[]).map(
                      (dept) => (
                        <li key={dept}>
                          <button
                            type="button"
                            onClick={() => handleNavDepartment(dept)}
                            className="hover:text-black transition-colors text-left"
                          >
                            {dept}
                          </button>
                        </li>
                      )
                    )}
                    <li>
                      <button
                        type="button"
                        onClick={() => handleNavDepartment('Offers')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Special Offers
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById('opt2-about-us')
                            ?.scrollIntoView({ behavior: 'smooth' })
                        }
                        className="hover:text-black transition-colors text-left"
                      >
                        About Us
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('store-finder')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Store Finder
                      </button>
                    </li>
                  </ul>
                )}
              </div>

              {/* INFORMATION Accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={!!openFooterSections['info']}
                  onClick={() => toggleFooterSection('info')}
                  className="w-full min-h-[50px] py-3.5 flex items-center justify-between text-left text-xs font-bold uppercase tracking-[0.16em] text-[#141414]"
                >
                  <span>INFORMATION</span>
                  {openFooterSections['info'] ? (
                    <Minus className="w-4 h-4 text-[#141414] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#141414] shrink-0" />
                  )}
                </button>
                {openFooterSections['info'] && (
                  <ul className="pb-4 space-y-2.5 text-xs text-[#555555]">
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('delivery-and-return-information')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Delivery and Return Information
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('exchange-and-return-policy')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Exchange and Return Policy
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('privacy-policy')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Privacy Policy
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('terms-and-conditions')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Terms &amp; Conditions
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('faq')}
                        className="hover:text-black transition-colors text-left"
                      >
                        FAQ&apos;s
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenInfoPage('payment-methods')}
                        className="hover:text-black transition-colors text-left"
                      >
                        Payment Methods
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Transparent Payment Strip */}
        <div className="border-t border-[#e5e5e5]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 pb-16 sm:pb-6 flex flex-col items-center gap-4 text-center">
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-[11px] text-[#555555]">
              <span>Kingdom of Bahrain (BHD) · English</span>
              <p>© Copyright 2026 Olympia Sports. All Right Reserved</p>
              <a
                href="https://api.whatsapp.com/send?phone=97332135751"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black tabular-nums"
              >
                WhatsApp: +973 32135751
              </a>
            </div>
            <img
              src={OLYMPIA_ASSETS.paymentOption}
              alt="Payment Methods"
              className="h-5 sm:h-6 w-auto max-w-full object-contain bg-transparent"
            />
          </div>
        </div>
      </footer>

      {/* Mobile Navigation Drawer with Plus/Minus Category Accordions */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e5e5]">
              <img src={OLYMPIA_ASSETS.logo} alt="Olympia Sports" className="h-8 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-5 py-2.5 bg-[#f6f6f6] border-b border-[#e5e5e5] text-[11px] text-[#555555]">
              {ANNOUNCEMENT_TEXT}
            </div>
            <div className="p-5 space-y-5 flex-1">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(() => {
                      document
                        .getElementById('opt2-new-arrivals')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 60);
                  }}
                  className="block w-full text-left py-2.5 border-b border-[#efefef] text-sm font-semibold uppercase tracking-[0.1em] text-black"
                >
                  New Arrivals
                </button>
                {NAV_DEPARTMENTS.map((dept) => {
                  const isExpanded = expandedMobileDept === dept.label;
                  return (
                    <div key={dept.label} className="border-b border-[#efefef]">
                      <div className="flex items-center justify-between min-h-[46px]">
                        <button
                          type="button"
                          onClick={() => {
                            handleNavDepartment(dept.department);
                            setMobileMenuOpen(false);
                          }}
                          className={`flex-1 text-left py-2.5 text-sm font-semibold uppercase tracking-[0.1em] ${
                            dept.department === 'Offers' ? 'text-[#bf3334]' : 'text-black'
                          }`}
                        >
                          {dept.label}
                        </button>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Toggle ${dept.label} categories`}
                          onClick={() =>
                            setExpandedMobileDept((prev) =>
                              prev === dept.label ? null : dept.label
                            )
                          }
                          className="p-2.5 -mr-2 text-[#555555] hover:text-black"
                        >
                          {isExpanded ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {isExpanded && (
                        <div className="pb-3 pl-2 flex flex-wrap gap-x-4 gap-y-2">
                          {dept.groups.map((g) => (
                            <button
                              key={g.heading}
                              type="button"
                              onClick={() => {
                                handleNavDepartment(dept.department, g.heading);
                                setMobileMenuOpen(false);
                              }}
                              className="text-xs text-[#555555] hover:text-black py-0.5"
                            >
                              {g.heading}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              handleNavDepartment(dept.department);
                              setMobileMenuOpen(false);
                            }}
                            className="text-xs font-semibold text-black underline underline-offset-4 py-0.5"
                          >
                            View All
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 text-xs text-[#555555]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(() => {
                      document
                        .getElementById('opt2-about-us')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 60);
                  }}
                  className="block w-full text-left py-1.5 hover:text-black"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoPage('store-finder');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-1.5 hover:text-black"
                >
                  Store Finder
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoPage('faq');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-1.5 hover:text-black"
                >
                  FAQ&apos;s
                </button>
              </div>
            </div>

            <div className="p-5 bg-[#f6f6f6] border-t border-[#e5e5e5]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full py-3 bg-black text-white text-xs font-semibold uppercase tracking-[0.14em]"
              >
                {userEmail ? userEmail : 'Sign In / Register'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
