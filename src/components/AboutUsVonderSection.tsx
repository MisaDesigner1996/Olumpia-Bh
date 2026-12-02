import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { MapPin, Play, Sparkles, X } from 'lucide-react';
import {
  Department,
  EDITORIAL_ASSETS,
  INFO_PAGES,
  OLYMPIA_ASSETS,
  PRODUCTS,
  STORE_LOCATIONS,
} from '../data/olympiaData';
import { ResilientImage } from './ResilientImage';
import { LUXURY_EASE } from './MotionPrimitives';

interface AboutUsVonderSectionProps {
  onOpenInfoPage: (pageId: string) => void;
  onSelectDepartment: (dept: Department | 'Offers' | 'All') => void;
}

const TOTAL_WORDS = 24;

const STORY_CHAPTERS = [
  {
    id: 'heritage',
    eyebrow: 'CHAPTER 01 · EST. 1987',
    title: 'OUR HERITAGE IN THE KINGDOM OF BAHRAIN',
    body: INFO_PAGES['about-us'].sections[0].body,
    image: EDITORIAL_ASSETS.menRunning,
    caption: 'OLYMPIA SPORTS · ESTABLISHED 1987',
  },
  {
    id: 'collections',
    eyebrow: 'CHAPTER 02 · OFFICIAL RETAIL',
    title: 'ADIDAS PERFORMANCE, ORIGINALS & FITNESS',
    body: INFO_PAGES['about-us'].sections[1].body,
    image: OLYMPIA_ASSETS.adidasMenBanner,
    caption: 'MEN · WOMEN · KIDS · FITNESS EQUIPMENT',
  },
  {
    id: 'branches',
    eyebrow: 'CHAPTER 03 · FLAGSHIP MALLS',
    title: 'SEEF MALL & SAAR MALL OUTLETS',
    body: `${STORE_LOCATIONS[0].name}: ${STORE_LOCATIONS[0].details} (${STORE_LOCATIONS[0].hours}). ${STORE_LOCATIONS[1].name}: ${STORE_LOCATIONS[1].details}.`,
    image: OLYMPIA_ASSETS.adidasWomenBanner,
    caption: 'SEEF DISTRICT & SAAR · KINGDOM OF BAHRAIN',
  },
];

export const AboutUsVonderSection: React.FC<AboutUsVonderSectionProps> = ({
  onOpenInfoPage,
  onSelectDepartment,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [storyOpen, setStoryOpen] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [filmHovered, setFilmHovered] = useState(false);
  const [collectionHovered, setCollectionHovered] = useState(false);
  const [heritageHovered, setHeritageHovered] = useState(false);

  const registerWord = (index: number) => (el: HTMLSpanElement | null) => {
    wordRefs.current[index] = el;
  };

  const applyWordProgress = (progress: number) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const normalized = prefersReduced
      ? 1
      : isMobile
      ? Math.min(1, Math.max(0, (progress - 0.02) / 0.34))
      : Math.min(1, Math.max(0, (progress - 0.06) / 0.72));

    wordRefs.current.forEach((el, idx) => {
      if (!el) return;
      const start = (idx / TOTAL_WORDS) * (isMobile ? 0.65 : 0.82);
      const end = start + (isMobile ? 0.35 : 0.18);
      const local = Math.min(1, Math.max(0, (normalized - start) / (end - start)));
      const opacity = (isMobile ? 0.28 : 0.15) + local * (isMobile ? 0.72 : 0.85);
      el.style.setProperty('--word-opacity', opacity.toFixed(3));
    });
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 85%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    applyWordProgress(latest);
  });

  useEffect(() => {
    applyWordProgress(scrollYProgress.get());
  }, [scrollYProgress]);

  const activeChapter = STORY_CHAPTERS[activeChapterIdx];

  return (
    <>
      <section
        ref={sectionRef}
        id="opt2-about-us"
        aria-label="About Olympia Sports Bahrain"
        className="mt-16 relative bg-white text-[#141414] border-y border-[#efefef] py-14 md:py-0 md:h-[195svh] md:px-5 scroll-mt-16"
      >
        <div className="w-full h-full flex flex-col items-center justify-center md:grid md:grid-cols-1 md:grid-rows-1 relative">
          {/* Sticky Center Editorial Statement (Exact Vonder yH9Syq__stickyContent Architecture) */}
          <div className="w-full flex flex-col items-center justify-center md:sticky md:top-0 md:h-[100svh] md:pt-14 md:col-start-1 md:row-start-1 md:self-start z-10 pointer-events-none">
            <div className="pointer-events-auto flex flex-col items-center max-w-[960px] mx-auto px-4 md:px-5">
              {/* Unmodified Olympia Sports Logo Mark & Eyebrow */}
              <div className="mb-6 md:mb-8 flex flex-col items-center gap-2">
                <img
                  src={OLYMPIA_ASSETS.logo}
                  alt="Olympia Sports"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#848484]">
                  ABOUT US · ESTABLISHED 1987
                </span>
              </div>

              {/* Word-by-Word Scroll Reveal + Hover Focus Isolation Paragraph */}
              <div className="vonder-paragraph font-editorial text-center text-[24px] sm:text-[28px] md:text-[35px] leading-[1.12] tracking-[-0.02em] font-normal text-[#141414] select-none md:select-auto">
                <span ref={registerWord(0)} className="vonder-word">
                  Olympia
                </span>{' '}
                <span ref={registerWord(1)} className="vonder-word">
                  Sports
                </span>{' '}
                {/* Inline Animated Crest/Sparkle Chip */}
                <span
                  ref={registerWord(2)}
                  data-group="heritage"
                  className="vonder-word inline-flex items-center justify-center align-middle relative w-6 h-6 md:w-8 md:h-8 -my-1 mx-0.5 -top-[0.04em]"
                  aria-hidden="true"
                >
                  <motion.span
                    animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.08, 1] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center justify-center text-[#bf3334]"
                  >
                    <Sparkles className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.6} />
                  </motion.span>
                </span>{' '}
                <span ref={registerWord(3)} className="vonder-word">
                  was
                </span>{' '}
                <span ref={registerWord(4)} className="vonder-word">
                  established
                </span>
                <br className="hidden md:inline" />{' '}
                <span ref={registerWord(5)} className="vonder-word">
                  in
                </span>{' '}
                {/* Inline Circular Play Button (Paired with "1987,") */}
                <button
                  ref={registerWord(6)}
                  type="button"
                  data-group="film"
                  onMouseEnter={() => setFilmHovered(true)}
                  onMouseLeave={() => setFilmHovered(false)}
                  onClick={() => {
                    setActiveChapterIdx(0);
                    setStoryOpen(true);
                  }}
                  aria-label="Explore Olympia Sports 1987 heritage story"
                  className="vonder-word vonder-hover-word vonder-play-chip hidden md:inline-flex items-center justify-center align-middle w-[24px] h-[24px] rounded-full bg-[#efefef] text-[#141414] hover:bg-black hover:text-white transition-colors relative -top-[0.06em] mx-0.5 pl-[1.5px]"
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                </button>{' '}
                {/* Interactive Hover Word: "1987," */}
                <span
                  ref={registerWord(7)}
                  data-group="film"
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setFilmHovered(true)}
                  onMouseLeave={() => setFilmHovered(false)}
                  onClick={() => {
                    setActiveChapterIdx(0);
                    setStoryOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveChapterIdx(0);
                      setStoryOpen(true);
                    }
                  }}
                  className="vonder-word vonder-hover-word inline-block relative"
                >
                  <span className="relative inline-block">
                    <span className="relative z-10">1987,</span>
                    <span
                      aria-hidden="true"
                      className="block absolute left-0 bottom-[1px] md:bottom-[2px] w-full h-[1px] bg-current/60 md:bg-current pointer-events-none"
                    />
                  </span>
                </span>{' '}
                <span ref={registerWord(8)} className="vonder-word">
                  as
                </span>{' '}
                <span ref={registerWord(9)} className="vonder-word">
                  a
                </span>{' '}
                <span ref={registerWord(10)} className="vonder-word">
                  chain
                </span>{' '}
                <span ref={registerWord(11)} className="vonder-word">
                  of
                </span>{' '}
                <span ref={registerWord(12)} className="vonder-word">
                  multi-brand
                </span>
                <br className="hidden md:inline" />{' '}
                <span ref={registerWord(13)} className="vonder-word">
                  retailing
                </span>{' '}
                <span ref={registerWord(14)} className="vonder-word">
                  outlets
                </span>{' '}
                <span ref={registerWord(15)} className="vonder-word">
                  respected
                </span>{' '}
                <span ref={registerWord(16)} className="vonder-word">
                  for
                </span>{' '}
                <span ref={registerWord(17)} className="vonder-word">
                  over
                </span>{' '}
                <span ref={registerWord(18)} className="vonder-word">
                  30
                </span>{' '}
                <span ref={registerWord(19)} className="vonder-word">
                  years
                </span>
                <br className="hidden md:inline" />{' '}
                <span ref={registerWord(20)} className="vonder-word">
                  in
                </span>{' '}
                <span ref={registerWord(21)} className="vonder-word">
                  the
                </span>{' '}
                {/* Interactive Hover Word: "Sports industry" + Floating Swatch Overlay */}
                <span
                  ref={registerWord(22)}
                  data-group="heritage"
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setHeritageHovered(true)}
                  onMouseLeave={() => setHeritageHovered(false)}
                  onClick={() => onOpenInfoPage('about-us')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenInfoPage('about-us');
                    }
                  }}
                  className="vonder-word vonder-hover-word inline-block relative"
                >
                  <span className="relative inline-block">
                    <span className="relative z-10">Sports industry</span>
                    <span
                      aria-hidden="true"
                      className="block absolute left-0 bottom-[1px] md:bottom-[2px] w-full h-[1px] bg-current/60 md:bg-current pointer-events-none"
                    />
                  </span>

                  {/* Floating Olympia Palette Swatches Overlay (Matching Vonder oY08pG__materialsOverlay) */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#2728100d] backdrop-blur-md border border-black/5 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none transition-opacity duration-300 ${
                      heritageHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full border-[4px] border-white bg-black shadow-sm" />
                    <span className="w-6 h-6 rounded-full border-[4px] border-white bg-[#bf3334] shadow-sm" />
                    <span className="w-6 h-6 rounded-full border-[4px] border-white bg-gradient-to-b from-[#777777] to-[#292929] shadow-sm" />
                  </span>
                </span>{' '}
                <span ref={registerWord(23)} className="vonder-word">
                  across
                </span>
                <br className="hidden md:inline" />{' '}
                {/* Inline Footwear Thumbnail Chip (Paired with "Kingdom of Bahrain.") */}
                <button
                  type="button"
                  data-group="collection"
                  onMouseEnter={() => setCollectionHovered(true)}
                  onMouseLeave={() => setCollectionHovered(false)}
                  onClick={() => {
                    setActiveChapterIdx(1);
                    setStoryOpen(true);
                  }}
                  aria-label="View adidas footwear and Bahrain outlets"
                  className="vonder-word vonder-hover-word inline-flex items-center justify-center align-middle w-[48px] md:w-[76px] aspect-[16/9] -my-1.5 mx-1 relative -top-[0.04em] rounded overflow-hidden border border-[#e5e5e5] bg-[#f6f6f6]"
                  style={{ '--word-opacity': '1' } as React.CSSProperties}
                >
                  <ResilientImage
                    src={PRODUCTS[0].image}
                    alt="adidas Run 80s Shoes"
                    className="w-full h-full object-contain mix-blend-multiply scale-110"
                  />
                </button>{' '}
                {/* Interactive Hover Word: "Kingdom of Bahrain." + Floating Flagship Card Overlay */}
                <span
                  data-group="collection"
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setCollectionHovered(true)}
                  onMouseLeave={() => setCollectionHovered(false)}
                  onClick={() => onOpenInfoPage('store-finder')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenInfoPage('store-finder');
                    }
                  }}
                  className="vonder-word vonder-hover-word inline-block relative"
                  style={{ '--word-opacity': '1' } as React.CSSProperties}
                >
                  <span className="relative inline-block">
                    <span className="relative z-10">Kingdom of Bahrain.</span>
                    <span
                      aria-hidden="true"
                      className="block absolute left-0 bottom-[1px] md:bottom-[2px] w-full h-[1px] bg-current/60 md:bg-current pointer-events-none"
                    />
                  </span>

                  {/* Floating Frosted Card Overlay (Matching Vonder oY08pG__styleOverlay) */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-lg bg-[#2728100d] backdrop-blur-md border border-black/5 absolute bottom-full left-[72%] -translate-x-1/2 mb-2 pointer-events-none transition-opacity duration-300 shadow-sm ${
                      collectionHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="w-[72px] aspect-[112/62] rounded overflow-hidden shrink-0 bg-white">
                      <ResilientImage
                        src={OLYMPIA_ASSETS.adidasMenBanner}
                        alt="Seef Mall and Saar Mall Outlets"
                        className="w-full h-full object-cover object-top"
                      />
                    </span>
                    <span className="font-sans text-[11px] font-medium tracking-[0.05em] uppercase text-[#141414] whitespace-nowrap">
                      SEEF &amp; SAAR MALLS
                    </span>
                  </span>
                </span>
              </div>

              {/* Subtle Action Row Below Statement */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenInfoPage('about-us')}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] underline underline-offset-4 hover:text-[#bf3334] transition-colors"
                >
                  ABOUT US
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfoPage('store-finder')}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#555555] hover:text-black underline underline-offset-4 transition-colors"
                >
                  STORE FINDER
                </button>
              </div>
            </div>

            {/* Mobile Tagline (Matching Vonder yH9Syq__tagline) */}
            <p className="md:hidden font-editorial text-xs text-[#555555] text-center mt-10 mb-3">
              Explore our Bahrain heritage.
            </p>
          </div>

          {/* Bottom-Left Sticky Preview Card (Matching Vonder yH9Syq__videoSticky & c6j5Aa) */}
          <div className="w-[264px] md:w-[275px] mx-auto md:mx-0 md:ml-1 md:mb-6 md:sticky md:top-[calc(100svh-248px)] md:col-start-1 md:row-start-1 md:place-self-start z-20 pointer-events-auto">
            <button
              type="button"
              onClick={() => {
                setActiveChapterIdx(0);
                setStoryOpen(true);
              }}
              onMouseEnter={() => setFilmHovered(true)}
              onMouseLeave={() => setFilmHovered(false)}
              className="group w-full text-left block focus:outline-none"
              aria-label="Open Olympia Sports 1987 Story Showcase"
            >
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#141414]">
                {/* Base Poster Image */}
                <div className="w-full h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.5,0,0,1)] group-hover:scale-105">
                  <ResilientImage
                    src={
                      filmHovered
                        ? OLYMPIA_ASSETS.adidasWomenBanner
                        : EDITORIAL_ASSETS.menRunning
                    }
                    alt="Olympia Sports Bahrain Since 1987"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

                {/* Vonder Centered Rounded-Square Play Icon with Sliding Fill Sweep */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-[8.5px] bg-[#efefef]/90 backdrop-blur-[1.5px] flex items-center justify-center overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black -translate-x-full scale-150 group-hover:translate-x-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.5,0,0,1)]"
                  />
                  <Play className="relative z-10 w-2.5 h-2.5 fill-current text-black group-hover:text-white transition-colors duration-300 ml-0.5" />
                </div>
              </div>

              {/* Uppercase Caption Underneath (Hidden on Mobile just like Vonder, Visible on Desktop) */}
              <div className="hidden md:block pt-2.5 h-[34px]">
                <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#141414] whitespace-nowrap">
                  OUR HERITAGE <em className="not-italic opacity-50">(EST. 1987)</em>
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Full-Screen Heritage Showcase (Vonder Expanded Story Experience with 100% Olympia Content) */}
      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Olympia Sports Bahrain Heritage Showcase"
            className="fixed inset-0 z-[70] bg-[#0e0e0e] text-white flex flex-col overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-6 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-4">
                <img
                  src={OLYMPIA_ASSETS.logo}
                  alt="Olympia Sports"
                  className="h-8 sm:h-9 w-auto object-contain invert"
                />
                <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  KINGDOM OF BAHRAIN · EST. 1987
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStoryOpen(false)}
                aria-label="Close Heritage Showcase"
                className="w-10 h-10 rounded-full border border-white/25 hover:bg-white hover:text-black flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1a1a] border border-white/10"
                >
                  <ResilientImage
                    src={activeChapter.image}
                    alt={activeChapter.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
                    {activeChapter.caption}
                  </p>
                </motion.div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {STORY_CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] border transition-colors ${
                        activeChapterIdx === idx
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-white/70 border-white/20 hover:border-white hover:text-white'
                      }`}
                    >
                      0{idx + 1}. {chap.id.toUpperCase()}
                    </button>
                  ))}
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#bf3334]">
                    {activeChapter.eyebrow}
                  </p>
                  <h2 className="mt-2 font-editorial uppercase text-2xl sm:text-3xl leading-[1.08] tracking-[0.02em] text-white">
                    {activeChapter.title}
                  </h2>
                  <p className="mt-4 text-sm text-white/80 leading-relaxed">
                    {activeChapter.body}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-white/75">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#bf3334] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white uppercase tracking-[0.08em]">
                        Seef Mall Flagship
                      </p>
                      <p className="mt-0.5">Shop 1106, 1190, 1192, 1108 · +973 1758 2344</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#bf3334] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white uppercase tracking-[0.08em]">
                        Saar Mall Outlet
                      </p>
                      <p className="mt-0.5">Saar, Bahrain · WhatsApp +973 3213 5751</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStoryOpen(false);
                      onSelectDepartment('Offers');
                    }}
                    className="px-6 py-3 bg-white text-black text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#f6f6f6] transition-colors"
                  >
                    SHOP SPECIAL OFFERS
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStoryOpen(false);
                      onOpenInfoPage('store-finder');
                    }}
                    className="px-6 py-3 border border-white/30 text-white text-xs font-semibold uppercase tracking-[0.14em] hover:border-white transition-colors"
                  >
                    STORE FINDER
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
