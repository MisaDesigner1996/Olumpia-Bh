import React, { useMemo, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  Department,
  EDITORIAL_ASSETS,
  OLYMPIA_ASSETS,
  Product,
  ProductType,
  PRODUCTS,
} from './data/olympiaData';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { AccountModal, InfoModal, SearchModal, WishlistDrawer } from './components/Overlays';
import { Footer } from './components/Footer';
import { ResilientImage } from './components/ResilientImage';
import { AnimatedTitle, LUXURY_EASE, RevealBlock } from './components/MotionPrimitives';
import { Option2Storefront } from './components/Option2Storefront';

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2'>('option2');
  const [activeDepartment, setActiveDepartment] = useState<Department | 'Offers' | 'All'>('All');
  const [activeType, setActiveType] = useState<ProductType | 'All'>('All');
  const [activeSubFilter, setActiveSubFilter] = useState<string | null>(null);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'discount'>(
    'featured'
  );

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activeInfoPage, setActiveInfoPage] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const newArrivalsRef = useRef<HTMLDivElement>(null);
  const catalogRow1Ref = useRef<HTMLDivElement>(null);
  const catalogRow2Ref = useRef<HTMLDivElement>(null);
  const catalogRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScrollProgress, [0, 1], ['0%', '10%']);
  const heroInsetY = useTransform(heroScrollProgress, [0, 1], ['0%', '-6%']);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleSelectDepartment = (
    dept: Department | 'Offers' | 'All',
    subCategory?: string,
    type: ProductType | 'All' = 'All'
  ) => {
    setActiveDepartment(dept);
    setActiveType(type);
    setActiveSubFilter(subCategory || null);
    catalogRow1Ref.current?.scrollTo({ left: 0, behavior: 'smooth' });
    catalogRow2Ref.current?.scrollTo({ left: 0, behavior: 'smooth' });
    if (dept !== 'All' || subCategory || type !== 'All') {
      setTimeout(() => {
        catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleAddToCart = (product: Product, size: string, qty: number) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product, size, quantity: qty }];
    });
    showToast(`${product.name} added to Shopping Bag`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[0] || 'One Size';
    handleAddToCart(product, defaultSize, 1);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  };

  const newArrivals = useMemo(() => PRODUCTS.filter((p) => p.isNewArrival), []);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeDepartment === 'Offers') {
      list = list.filter((p) => p.isSpecialOffer || (p.discountPercent ?? 0) > 0);
    } else if (activeDepartment !== 'All') {
      list = list.filter((p) => p.department === activeDepartment);
    }

    if (activeType !== 'All') {
      list = list.filter((p) => p.productType === activeType);
    }

    if (activeSubFilter) {
      const needle = activeSubFilter.toLowerCase();
      const subMatches = list.filter(
        (p) =>
          p.subCategory.toLowerCase().includes(needle) ||
          p.productType.toLowerCase().includes(needle) ||
          p.name.toLowerCase().includes(needle)
      );
      if (subMatches.length > 0) {
        list = subMatches;
      }
    }

    if (catalogSearch.trim()) {
      const q = catalogSearch.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
    }

    return list;
  }, [activeDepartment, activeType, activeSubFilter, catalogSearch, sortBy]);

  const catalogRow1Products = useMemo(
    () => filteredProducts.filter((_, idx) => idx % 2 === 0),
    [filteredProducts]
  );

  const catalogRow2Products = useMemo(
    () => filteredProducts.filter((_, idx) => idx % 2 === 1),
    [filteredProducts]
  );

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: 'left' | 'right') => {
    if (!ref.current) return;
    const distance = Math.max(280, Math.round(ref.current.clientWidth * 0.75));
    ref.current.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const catalogTitleLines = useMemo(() => {
    if (activeDepartment === 'Offers') return ['SPECIAL OFFERS'];
    if (activeDepartment === 'All') return ['SPECIAL OFFERS &', 'FEATURED COLLECTION'];
    return [activeDepartment.toUpperCase()];
  }, [activeDepartment]);

  return (
    <MotionConfig reducedMotion="user">
      {designOption === 'option2' ? (
        <Option2Storefront
          activeDepartment={activeDepartment}
          activeType={activeType}
          onSelectDepartment={handleSelectDepartment}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
          cartCount={cartCount}
          userEmail={userEmail}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAccount={() => setIsAccountOpen(true)}
          onOpenInfoPage={(pageId) => setActiveInfoPage(pageId)}
        />
      ) : (
        <div id="top" className="min-h-screen flex flex-col bg-white text-[#141414]">
          <Header
            activeDepartment={activeDepartment}
            activeType={activeType}
            onSelectDepartment={handleSelectDepartment}
            onSelectProduct={setSelectedProduct}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenAccount={() => setIsAccountOpen(true)}
            onOpenInfoPage={(pageId) => setActiveInfoPage(pageId)}
            cartCount={cartCount}
            wishlistCount={wishlist.length}
            userEmail={userEmail}
          />

        <main className="flex-1">
          {/* 1. HERO EDITORIAL SPLIT BANNER (Exact Reference 50/50 Composition + Parallax & Masked Title Reveal) */}
          <section
            ref={heroRef}
            className="relative bg-[#f5f5f5] border-b border-[#e5e5e5] overflow-hidden"
          >
            <div className="max-w-[1440px] mx-auto relative grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[460px] lg:min-h-[540px]">
              {/* Left 50%: Full-bleed Campaign Photography with subtle scroll parallax */}
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[420px] lg:min-h-[540px] overflow-hidden">
                <motion.div style={{ y: heroImageY }} className="w-full h-full lg:h-[108%] lg:-mt-[4%]">
                  <ResilientImage
                    src={EDITORIAL_ASSETS.heroSeasonSale}
                    alt="Olympia Sports Bahrain Season Sale"
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
                <span className="hidden lg:block absolute bottom-3 left-4 text-[10px] font-medium uppercase tracking-[0.14em] text-white/85">
                  OLYMPIA SPORTS BAHRAIN
                </span>
              </div>

              {/* Desktop Straddling Display Headline with Masked Line-by-Line Reveal */}
              <AnimatedTitle
                as="h1"
                immediate
                italicFirstLine
                lines={['SEASON', 'SALE: NEW', 'STYLES ADDED']}
                className="hidden lg:block absolute left-[43.5%] top-[10%] z-20 pointer-events-none font-editorial uppercase text-[46px] xl:text-[58px] leading-[0.9] tracking-[-0.02em] text-black select-none max-w-[380px]"
              />

              {/* Right 50%: Clean #F5F5F5 Canvas with Bottom-Left Copy/CTA + Right Adidas Framed Spotlight */}
              <div className="bg-[#f5f5f5] px-6 py-8 sm:px-10 lg:px-8 lg:py-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Inner Left: Editorial Caption + SHOP NOW */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: LUXURY_EASE }}
                  className="sm:col-span-5 lg:self-end lg:pb-6 lg:pl-4 space-y-3"
                >
                  <AnimatedTitle
                    as="h1"
                    immediate
                    italicFirstLine
                    lines={['SEASON', 'SALE: NEW', 'STYLES ADDED']}
                    className="lg:hidden font-editorial uppercase text-4xl sm:text-5xl leading-[0.92] tracking-tight text-black"
                  />
                  <p className="text-xs sm:text-[13px] text-[#222222] leading-relaxed max-w-[230px]">
                    Free delivery around Bahrain on all orders over BD 50!
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectDepartment('Offers')}
                    className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-black hover:text-[#bf3334] underline underline-offset-4 transition-colors"
                  >
                    SHOP NOW
                  </button>
                </motion.div>

                {/* Inner Right: Official Adidas Portrait Frame with subtle scroll parallax */}
                <div className="sm:col-span-7 flex justify-center lg:justify-end">
                  <motion.div style={{ y: heroInsetY }} className="w-full max-w-[330px]">
                    <button
                      type="button"
                      onClick={() => handleSelectDepartment('Women')}
                      className="group relative w-full aspect-[4/3] sm:aspect-[3/4] overflow-hidden bg-[#eaeaea] block"
                      aria-label="Shop Women's Season Sale"
                    >
                      <ResilientImage
                        src={OLYMPIA_ASSETS.adidasWomenBanner}
                        alt="adidas Women's Collection at Olympia Sports Bahrain"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. TWO-COLUMN EDITORIAL SPLIT (NEW ARRIVALS | HIGHLIGHTED OFFERS) */}
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Left Card: New Arrivals Spotlight */}
              <RevealBlock delay={0} className="flex flex-col">
                <div className="text-center mb-3">
                  <AnimatedTitle
                    as="h2"
                    lines={['NEW ARRIVALS']}
                    className="text-xs font-bold uppercase tracking-[0.18em] text-[#141414]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555555] underline underline-offset-4 hover:text-black"
                  >
                    SHOP NOW
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="group relative aspect-[4/3] w-full bg-[#f6f6f6] border border-[#efefef] overflow-hidden flex items-center justify-center p-8"
                >
                  <ResilientImage
                    src={PRODUCTS[5].image}
                    alt="adidas Swift Run 23 Shoes New Arrivals"
                    className="w-3/4 h-3/4 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors text-white">
                    <span className="font-editorial uppercase text-3xl sm:text-4xl tracking-[0.04em] drop-shadow">
                      NEW ARRIVALS
                    </span>
                    <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]">
                      ADIDAS PERFORMANCE &amp; ORIGINALS
                    </span>
                  </div>
                </button>
              </RevealBlock>

              {/* Right Card: Highlighted Offers (Official Adidas Offers Image) */}
              <RevealBlock delay={0.1} className="flex flex-col">
                <div className="text-center mb-3">
                  <AnimatedTitle
                    as="h2"
                    lines={['HIGHLIGHTED OFFERS']}
                    className="text-xs font-bold uppercase tracking-[0.18em] text-[#141414]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectDepartment('Offers')}
                    className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555555] underline underline-offset-4 hover:text-black"
                  >
                    SHOP NOW
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectDepartment('Offers')}
                  className="group relative aspect-[4/3] w-full bg-[#141414] border border-[#efefef] overflow-hidden"
                >
                  <ResilientImage
                    src={OLYMPIA_ASSETS.adidasOffersBanner}
                    alt="adidas Highlighted Offers at Olympia Sports"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-left text-white">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">
                      SPECIAL OFFERS · UP TO 71% OFF
                    </span>
                    <p className="mt-1 text-lg font-editorial uppercase tracking-[0.04em]">
                      FOOTWEAR, APPAREL &amp; ACCESSORIES
                    </p>
                  </div>
                </button>
              </RevealBlock>
            </div>
          </section>

          {/* 3. THREE-COLUMN DEPARTMENT SHOWCASE (Official Adidas Men, Women, Kids Images) */}
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16">
            <RevealBlock className="text-center mb-8">
              <AnimatedTitle
                as="h2"
                lines={['DEPARTMENTS']}
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#141414]"
              />
              <p className="mt-1.5 text-xs text-[#555555]">
                Shop for adidas shoes, apparel, kids collections &amp; fitness equipment across
                Bahrain ·{' '}
                <button
                  type="button"
                  onClick={() => handleSelectDepartment('All')}
                  className="font-semibold uppercase tracking-[0.1em] text-black underline underline-offset-4 hover:text-[#bf3334]"
                >
                  SHOP NOW
                </button>
              </p>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  title: 'MEN',
                  subtitle: 'FOOTWEAR · APPAREL · ACCESSORIES',
                  image: OLYMPIA_ASSETS.adidasMenBanner,
                  department: 'Men' as Department,
                },
                {
                  title: 'WOMEN',
                  subtitle: 'FOOTWEAR · APPAREL · ACCESSORIES',
                  image: OLYMPIA_ASSETS.adidasWomenBanner,
                  department: 'Women' as Department,
                },
                {
                  title: 'KIDS',
                  subtitle: 'FOOTWEAR · APPAREL · INFANTS',
                  image: OLYMPIA_ASSETS.adidasKidsBanner,
                  department: 'Kids' as Department,
                },
              ].map((card, idx) => (
                <RevealBlock key={card.title} delay={idx * 0.08} className="flex flex-col">
                  <AnimatedTitle
                    as="h3"
                    lines={[card.title]}
                    className="text-center text-xs font-bold uppercase tracking-[0.18em] text-[#141414] mb-3"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectDepartment(card.department)}
                    className="group relative aspect-[4/3] w-full bg-[#f6f6f6] overflow-hidden border border-[#efefef]"
                  >
                    <ResilientImage
                      src={card.image}
                      alt={`adidas ${card.title} Collection`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/25 to-transparent text-left">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/95">
                        {card.subtitle}
                      </span>
                    </div>
                  </button>
                  <div className="text-center mt-3">
                    <button
                      type="button"
                      onClick={() => handleSelectDepartment(card.department)}
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141414] underline underline-offset-4 hover:text-[#bf3334] transition-colors"
                    >
                      SHOP NOW
                    </button>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </section>

          {/* 4. TWO-COLUMN SECONDARY FEATURE (FITNESS EQUIPMENT & SPECIAL OFFERS) */}
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              <RevealBlock delay={0} className="flex flex-col">
                <div className="text-center mb-3">
                  <AnimatedTitle
                    as="h2"
                    lines={['FITNESS EQUIPMENT']}
                    className="text-xs font-bold uppercase tracking-[0.18em] text-[#141414]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectDepartment('Fitness Equipment')}
                    className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555555] underline underline-offset-4 hover:text-black"
                  >
                    SHOP NOW
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectDepartment('Fitness Equipment')}
                  className="group relative aspect-[4/3] w-full bg-[#141414] overflow-hidden"
                >
                  <ResilientImage
                    src={EDITORIAL_ASSETS.fitnessStudio}
                    alt="Fitness Equipment"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-left text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90">
                      CARDIO MACHINES · FREE WEIGHTS · STATIONS · BOXING
                    </span>
                  </div>
                </button>
              </RevealBlock>

              <RevealBlock delay={0.1} className="flex flex-col">
                <div className="text-center mb-3">
                  <AnimatedTitle
                    as="h2"
                    lines={['SPECIAL OFFERS']}
                    className="text-xs font-bold uppercase tracking-[0.18em] text-[#141414]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectDepartment('Offers')}
                    className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555555] underline underline-offset-4 hover:text-black"
                  >
                    SHOP NOW
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectDepartment('Offers')}
                  className="group relative aspect-[4/3] w-full bg-[#f6f6f6] overflow-hidden border border-[#efefef]"
                >
                  <ResilientImage
                    src={OLYMPIA_ASSETS.saleBanner}
                    alt="Season Sale Up To 60% Off"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              </RevealBlock>
            </div>
          </section>

          {/* 5. NEW ARRIVALS HORIZONTAL SLIDER WITH SIDE LEFT/RIGHT ARROWS */}
          <section id="new-arrivals" className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12">
            <RevealBlock className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#848484]">
                ADIDAS LATEST STYLES
              </p>
              <AnimatedTitle
                as="h2"
                lines={['NEW ARRIVALS']}
                className="mt-1 font-editorial uppercase text-3xl sm:text-4xl tracking-[0.02em] text-[#141414]"
              />
            </RevealBlock>

            <div className="relative">
              <button
                type="button"
                onClick={() => scrollTrack(newArrivalsRef, 'left')}
                aria-label="Scroll New Arrivals left"
                className="absolute left-1 sm:left-2 top-[38%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#cccccc] shadow-md hover:border-black hover:bg-black hover:text-white flex items-center justify-center bg-white/95 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={newArrivalsRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x snap-mandatory"
              >
                {newArrivals.map((product) => (
                  <div
                    key={product.id}
                    className="w-[64vw] max-w-[235px] sm:max-w-none sm:w-[245px] lg:w-[265px] shrink-0 snap-start"
                  >
                    <ProductCard
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onSelectProduct={setSelectedProduct}
                      onQuickAdd={handleQuickAdd}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollTrack(newArrivalsRef, 'right')}
                aria-label="Scroll New Arrivals right"
                className="absolute right-1 sm:right-2 top-[38%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#cccccc] shadow-md hover:border-black hover:bg-black hover:text-white flex items-center justify-center bg-white/95 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => handleSelectDepartment('All')}
                className="px-8 py-3 bg-black text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#292929] transition-colors"
              >
                SHOP ALL NEW ARRIVALS
              </button>
            </div>
          </section>

          {/* 6. SPECIAL OFFERS & FEATURED COLLECTION (2-ROW HORIZONTAL SLIDER WITH ARROWS) */}
          <section
            ref={catalogRef}
            id="catalog"
            className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 scroll-mt-24"
          >
            <div className="border-t border-[#e5e5e5] pt-8">
              <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bf3334]">
                    OLYMPIA SPORTS BAHRAIN CATALOG
                  </p>
                  <AnimatedTitle
                    as="h2"
                    lines={catalogTitleLines}
                    className="mt-1 font-editorial uppercase text-3xl sm:text-4xl tracking-[0.02em] text-[#141414]"
                  />
                  {activeSubFilter && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-[#555555]">
                      <span>Filtered by: {activeSubFilter}</span>
                      <button
                        type="button"
                        onClick={() => setActiveSubFilter(null)}
                        className="inline-flex items-center gap-1 underline text-black uppercase text-[11px] font-semibold"
                      >
                        CLEAR <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Search & Sort */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#848484] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      placeholder="Filter products..."
                      className="w-full sm:w-52 pl-9 pr-3 py-2 text-xs border border-[#cccccc] focus:border-black focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 border border-[#cccccc] px-3 py-2 bg-white">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#555555] shrink-0" />
                    <select
                      aria-label="Sort products"
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(
                          e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'discount'
                        )
                      }
                      className="w-full text-xs font-medium text-[#141414] bg-transparent focus:outline-none"
                    >
                      <option value="featured">Featured</option>
                      <option value="discount">Biggest Discount</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </RevealBlock>

              {/* Interactive Department & Type Filter Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#efefef]">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {(
                    ['All', 'Offers', 'Men', 'Women', 'Kids', 'Fitness Equipment'] as const
                  ).map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => {
                        setActiveDepartment(dept);
                        setActiveSubFilter(null);
                        catalogRow1Ref.current?.scrollTo({ left: 0, behavior: 'smooth' });
                        catalogRow2Ref.current?.scrollTo({ left: 0, behavior: 'smooth' });
                      }}
                      className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors border ${
                        activeDepartment === dept
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-[#555555] border-[#e5e5e5] hover:border-black hover:text-black'
                      }`}
                    >
                      {dept === 'Offers' ? 'SPECIAL OFFERS' : dept.toUpperCase()}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs overflow-x-auto no-scrollbar pb-0.5">
                  {(['All', 'Footwear', 'Apparel', 'Equipment'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setActiveType(type);
                        catalogRow1Ref.current?.scrollTo({ left: 0, behavior: 'smooth' });
                        catalogRow2Ref.current?.scrollTo({ left: 0, behavior: 'smooth' });
                      }}
                      className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors ${
                        activeType === type
                          ? 'bg-[#f6f6f6] text-black border border-black'
                          : 'text-[#848484] hover:text-black'
                      }`}
                    >
                      {type === 'All' ? 'ALL TYPES' : type.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Two Separate Independently Scrollable Horizontal Product Rows */}
              {filteredProducts.length === 0 ? (
                <div className="py-16 text-center bg-[#f6f6f6] border border-[#efefef]">
                  <p className="text-sm font-medium text-[#141414]">
                    No products found for this filter combination.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDepartment('All');
                      setActiveType('All');
                      setActiveSubFilter(null);
                      setCatalogSearch('');
                    }}
                    className="mt-4 px-6 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    RESET FILTERS
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Independent Row 1 */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => scrollTrack(catalogRow1Ref, 'left')}
                      aria-label="Scroll Special Offers Row 1 left"
                      className="absolute left-1 sm:left-2 top-[38%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#cccccc] shadow-md hover:border-black hover:bg-black hover:text-white flex items-center justify-center bg-white/95 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div
                      ref={catalogRow1Ref}
                      className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x snap-mandatory"
                    >
                      {catalogRow1Products.map((product) => (
                        <div
                          key={product.id}
                          className="w-[64vw] max-w-[235px] sm:max-w-none sm:w-[245px] lg:w-[265px] shrink-0 snap-start"
                        >
                          <ProductCard
                            product={product}
                            isWishlisted={wishlist.includes(product.id)}
                            onToggleWishlist={handleToggleWishlist}
                            onSelectProduct={setSelectedProduct}
                            onQuickAdd={handleQuickAdd}
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollTrack(catalogRow1Ref, 'right')}
                      aria-label="Scroll Special Offers Row 1 right"
                      className="absolute right-1 sm:right-2 top-[38%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#cccccc] shadow-md hover:border-black hover:bg-black hover:text-white flex items-center justify-center bg-white/95 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Independent Row 2 */}
                  {catalogRow2Products.length > 0 && (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => scrollTrack(catalogRow2Ref, 'left')}
                        aria-label="Scroll Special Offers Row 2 left"
                        className="absolute left-1 sm:left-2 top-[38%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#cccccc] shadow-md hover:border-black hover:bg-black hover:text-white flex items-center justify-center bg-white/95 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <div
                        ref={catalogRow2Ref}
                        className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x snap-mandatory"
                      >
                        {catalogRow2Products.map((product) => (
                          <div
                            key={product.id}
                            className="w-[64vw] max-w-[235px] sm:max-w-none sm:w-[245px] lg:w-[265px] shrink-0 snap-start"
                          >
                            <ProductCard
                              product={product}
                              isWishlisted={wishlist.includes(product.id)}
                              onToggleWishlist={handleToggleWishlist}
                              onSelectProduct={setSelectedProduct}
                              onQuickAdd={handleQuickAdd}
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => scrollTrack(catalogRow2Ref, 'right')}
                        aria-label="Scroll Special Offers Row 2 right"
                        className="absolute right-1 sm:right-2 top-[38%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#cccccc] shadow-md hover:border-black hover:bg-black hover:text-white flex items-center justify-center bg-white/95 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* 7. BRAND SPOTLIGHT TRIPTYCH (Official Adidas Stadium Images + Consistent Uppercase Heading) */}
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16">
            <RevealBlock className="bg-[#f6f6f6] border border-[#e5e5e5] grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left 3-Panel Official Adidas Triptych */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-2 p-2 bg-white items-center">
                <div className="aspect-[4/3] overflow-hidden bg-[#f6f6f6]">
                  <ResilientImage
                    src={OLYMPIA_ASSETS.adidasMenBanner}
                    alt="adidas Men's Collection"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[#f6f6f6]">
                  <ResilientImage
                    src={OLYMPIA_ASSETS.adidasWomenBanner}
                    alt="adidas Women's Collection"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[#f6f6f6]">
                  <ResilientImage
                    src={OLYMPIA_ASSETS.adidasKidsBanner}
                    alt="adidas Kids Collection"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Right Editorial Brand Story Block */}
              <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col items-center justify-center text-center bg-[#f6f6f6]">
                <img
                  src={OLYMPIA_ASSETS.adidasGif}
                  alt="adidas Official Retailer"
                  className="h-12 w-auto object-contain mb-4"
                />
                <AnimatedTitle
                  as="h2"
                  lines={['OLYMPIA SPORTS', 'BAHRAIN']}
                  className="font-editorial uppercase text-2xl sm:text-3xl tracking-[0.03em] text-[#141414]"
                />
                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#848484]">
                  SEEF MALL · SAAR MALL · ESTABLISHED 1987
                </p>
                <p className="mt-4 text-xs sm:text-sm text-[#555555] leading-relaxed max-w-xs">
                  Olympia Sports was established in 1987, as a chain of multi-brand retailing outlets.
                  For over 30 years, Olympia Sports is one of the oldest, well-known and respected
                  name in the Sports industry in the Kingdom of Bahrain.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectDepartment('All')}
                  className="mt-6 px-8 py-3 border border-black text-black text-xs font-semibold uppercase tracking-[0.16em] hover:bg-black hover:text-white transition-colors"
                >
                  SHOP NOW
                </button>
              </div>
            </RevealBlock>
          </section>
        </main>

        <Footer
          onSelectDepartment={handleSelectDepartment}
          onOpenInfoPage={(pageId) => setActiveInfoPage(pageId)}
          onOpenAccount={() => setIsAccountOpen(true)}
        />
        </div>
      )}

      {/* Design Option 1 / Option 2 Switcher */}
      <div
        role="group"
        aria-label="Design layout options"
        className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-50 bg-black text-white shadow-xl border border-white/15 flex items-center p-0.5 text-[10px] font-bold uppercase tracking-[0.12em]"
      >
        <button
          type="button"
          onClick={() => {
            setDesignOption('option1');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-2.5 sm:px-3 py-1.5 sm:py-2 transition-colors ${
            designOption === 'option1' ? 'bg-white text-black' : 'text-white/80 hover:text-white'
          }`}
        >
          OPTION 1
        </button>
        <button
          type="button"
          onClick={() => {
            setDesignOption('option2');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-2.5 sm:px-3 py-1.5 sm:py-2 transition-colors ${
            designOption === 'option2' ? 'bg-white text-black' : 'text-white/80 hover:text-white'
          }`}
        >
          OPTION 2
        </button>
      </div>

      {/* Interactive Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistIds={wishlist}
        onClose={() => setIsWishlistOpen(false)}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={setSelectedProduct}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <AccountModal
        isOpen={isAccountOpen}
        userEmail={userEmail}
        onClose={() => setIsAccountOpen(false)}
        onLogin={(email) => {
          setUserEmail(email);
          showToast(`Signed in as ${email}`);
        }}
        onLogout={() => {
          setUserEmail(null);
          showToast('Signed out');
        }}
      />

      <InfoModal pageId={activeInfoPage} onClose={() => setActiveInfoPage(null)} />

      {/* Subtle Bottom Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-16 left-3 right-3 sm:bottom-5 sm:left-auto sm:right-5 z-50 bg-black text-white px-4 sm:px-5 py-3 text-xs font-medium tracking-[0.06em] shadow-xl border border-white/15 flex items-center justify-between sm:justify-start gap-4"
        >
          <span className="truncate">{toastMessage}</span>
          {toastMessage.includes('Shopping Bag') && (
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              className="underline font-bold uppercase tracking-[0.1em] shrink-0"
            >
              VIEW BAG
            </button>
          )}
        </div>
      )}
    </MotionConfig>
  );
}
