import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Globe,
  ChevronDown,
  Phone,
  MapPin,
  Plus,
  Minus,
} from 'lucide-react';
import {
  ANNOUNCEMENT_TEXT,
  Department,
  NAV_DEPARTMENTS,
  NavDepartment,
  OLYMPIA_ASSETS,
  Product,
  PRODUCTS,
  ProductType,
  formatBD,
} from '../data/olympiaData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeDepartment: Department | 'Offers' | 'All';
  activeType?: ProductType | 'All';
  onSelectDepartment: (
    dept: Department | 'Offers' | 'All',
    subCategory?: string,
    type?: ProductType | 'All'
  ) => void;
  onSelectProduct: (product: Product) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenInfoPage: (pageId: string) => void;
  cartCount: number;
  wishlistCount: number;
  userEmail: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  activeDepartment,
  activeType = 'All',
  onSelectDepartment,
  onSelectProduct,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
  onOpenInfoPage,
  cartCount,
  wishlistCount,
  userEmail,
}) => {
  const [hoveredDept, setHoveredDept] = useState<NavDepartment | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileDept, setExpandedMobileDept] = useState<string | null>('Men');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchMatches = searchQuery.trim()
    ? PRODUCTS.filter((p) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchMatches.length > 0) {
      onSelectProduct(searchMatches[0]);
      setSearchFocused(false);
    } else {
      onOpenSearch();
    }
  };

  const getMegaMenuForLabel = (label: string): NavDepartment | null => {
    const map: Record<string, string> = {
      MEN: 'Men',
      WOMEN: 'Women',
      KIDS: 'Kids',
      'FITNESS EQUIPMENT': 'Fitness Equipment',
      'SPECIAL OFFERS': 'Offers',
    };
    const key = map[label];
    if (!key) return null;
    return NAV_DEPARTMENTS.find((d) => d.label === key) || null;
  };

  const tier3Links: {
    label: string;
    isAccent?: boolean;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      label: 'NEW ARRIVALS',
      isActive: false,
      onClick: () => {
        onSelectDepartment('All');
        document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'FOOTWEAR',
      isActive: activeType === 'Footwear',
      onClick: () => onSelectDepartment('All', undefined, 'Footwear'),
    },
    {
      label: 'APPAREL',
      isActive: activeType === 'Apparel',
      onClick: () => onSelectDepartment('All', undefined, 'Apparel'),
    },
    {
      label: 'ACCESSORIES',
      isActive: false,
      onClick: () => onSelectDepartment('All', 'Accessories'),
    },
    {
      label: 'MEN',
      isActive: activeDepartment === 'Men' && activeType === 'All',
      onClick: () => onSelectDepartment('Men'),
    },
    {
      label: 'WOMEN',
      isActive: activeDepartment === 'Women' && activeType === 'All',
      onClick: () => onSelectDepartment('Women'),
    },
    {
      label: 'KIDS',
      isActive: activeDepartment === 'Kids' && activeType === 'All',
      onClick: () => onSelectDepartment('Kids'),
    },
    {
      label: 'FITNESS EQUIPMENT',
      isActive: activeDepartment === 'Fitness Equipment',
      onClick: () => onSelectDepartment('Fitness Equipment'),
    },
    {
      label: 'SPECIAL OFFERS',
      isAccent: true,
      isActive: activeDepartment === 'Offers',
      onClick: () => onSelectDepartment('Offers'),
    },
  ];

  return (
    <header
      className="sticky top-0 z-40 bg-white"
      onMouseLeave={() => {
        setHoveredDept(null);
        setHelpOpen(false);
      }}
    >
      {/* TIER 1: Slim White Utility Bar (Exact Reference Top Strip) */}
      <div className="border-b border-[#efefef] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-8 flex items-center justify-between gap-2 sm:gap-4 text-[11px] text-[#333333]">
          {/* Top-Left Brand Links */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onSelectDepartment('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-bold uppercase tracking-[0.14em] text-black whitespace-nowrap"
            >
              OLYMPIA SPORTS
            </button>
            <button
              type="button"
              onClick={() => onSelectDepartment('All')}
              className="font-semibold lowercase tracking-[0.08em] text-[#777777] hover:text-black transition-colors whitespace-nowrap"
            >
              adidas
            </button>
          </div>

          {/* Top-Right Utility Controls (Globe | EN | BHD | Need Help? v | SIGN IN v) */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-[#333333] whitespace-nowrap">
              <Globe className="w-3.5 h-3.5 text-[#141414]" strokeWidth={1.6} />
              <span aria-hidden="true" className="text-[#d4d4d4]">
                |
              </span>
              <span>EN</span>
              <span aria-hidden="true" className="text-[#d4d4d4]">
                |
              </span>
              <span>BHD</span>
            </div>

            {/* Need Help? Dropdown */}
            <div
              className="relative hidden md:block"
              onMouseEnter={() => setHelpOpen(true)}
              onMouseLeave={() => setHelpOpen(false)}
            >
              <button
                type="button"
                onClick={() => setHelpOpen((v) => !v)}
                className="flex items-center gap-1 text-[11px] text-[#333333] hover:text-black whitespace-nowrap py-1"
              >
                <span>Need Help?</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {helpOpen && (
                <div className="absolute right-0 top-full w-64 bg-white border border-[#e5e5e5] shadow-lg p-4 z-50 space-y-2.5 text-left">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenInfoPage('store-finder');
                      setHelpOpen(false);
                    }}
                    className="w-full flex items-center gap-2 text-xs text-[#141414] hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>Store Finder (Seef Mall · Saar Mall)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenInfoPage('delivery-and-return-information');
                      setHelpOpen(false);
                    }}
                    className="block w-full text-left text-xs text-[#555555] hover:text-black hover:underline"
                  >
                    Delivery and Return Information
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenInfoPage('faq');
                      setHelpOpen(false);
                    }}
                    className="block w-full text-left text-xs text-[#555555] hover:text-black hover:underline"
                  >
                    FAQ&apos;s
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenInfoPage('about-us');
                      setHelpOpen(false);
                    }}
                    className="block w-full text-left text-xs text-[#555555] hover:text-black hover:underline"
                  >
                    About Us
                  </button>
                  <div className="pt-2 border-t border-[#efefef] text-[11px] text-[#555555] space-y-1 tabular-nums">
                    <a
                      href="tel:+97332135751"
                      className="flex items-center gap-1.5 text-[#141414] font-medium hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      +973 32135751
                    </a>
                    <p>info@olympiasports.bh</p>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenAccount}
              className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.06em] text-black hover:text-[#bf3334] transition-colors whitespace-nowrap"
            >
              <span>{userEmail ? userEmail : 'SIGN IN'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* TIER 2: Main 3-Zone Header Bar (Left Sentence-Case Depts | Dead-Center Logo | Underlined Search + Heart + Bag) */}
      <div className="bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 md:h-[60px] flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
          {/* Left Zone: Mobile Hamburger / Desktop Sentence-Case Department Links */}
          <div className="flex items-center gap-5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-1.5 -ml-1.5 text-[#141414] hover:text-black"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden lg:flex items-center gap-5 text-[12px] font-normal text-[#444444]">
              {(['Women', 'Men', 'Kids', 'Fitness Equipment'] as Department[]).map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => onSelectDepartment(dept)}
                  className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b ${
                    activeDepartment === dept
                      ? 'text-black border-black font-medium'
                      : 'border-transparent hover:text-black'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Center Zone: Exact Original Olympia Sports Logo (Dead-Center) */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectDepartment('All');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-black"
            aria-label="Olympia Sports Bahrain Home"
          >
            <img
              src={OLYMPIA_ASSETS.logo}
              alt="Olympia Sports"
              className="h-9 sm:h-10 md:h-11 w-auto object-contain"
            />
          </a>

          {/* Right Zone: Underlined Search Input + Wishlist Heart + Shopping Bag (Exact Reference Structure) */}
          <div className="flex items-center justify-end gap-3 sm:gap-4 min-w-0">
            {/* Inline Underlined Search Input (Desktop & Tablet) */}
            <div ref={searchWrapperRef} className="relative hidden sm:block w-40 md:w-52 lg:w-60">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center border-b border-[#cccccc] focus-within:border-black pb-1 transition-colors"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search.."
                  aria-label="Search products"
                  className="w-full bg-transparent text-xs text-[#141414] placeholder:text-[#848484] focus:outline-none pr-2"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="text-[#141414] hover:text-black shrink-0"
                >
                  <Search className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </form>

              {/* Live Ajax-style Search Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-[#e5e5e5] shadow-xl z-50 p-3">
                  {searchMatches.length === 0 ? (
                    <p className="text-xs text-[#555555] py-3 text-center">
                      No products matched &ldquo;{searchQuery}&rdquo;
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#efefef]">
                      {searchMatches.map((p) => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectProduct(p);
                              setSearchFocused(false);
                              setSearchQuery('');
                            }}
                            className="w-full flex items-center gap-3 py-2 text-left hover:bg-[#f6f6f6] px-1.5 transition-colors"
                          >
                            <div className="w-10 h-10 bg-[#f6f6f6] shrink-0 p-0.5">
                              <ResilientImage
                                src={p.image}
                                alt={p.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[11px] font-semibold text-[#141414] truncate">
                                {p.name}
                              </p>
                              <p className="text-[11px] text-[#555555] tabular-nums">
                                {formatBD(p.price)}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Search Icon */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="sm:hidden p-1.5 text-[#141414] hover:text-black"
            >
              <Search className="w-5 h-5" strokeWidth={1.6} />
            </button>

            {/* Wishlist Heart */}
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-1.5 text-[#141414] hover:text-black transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 bg-black text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Bag"
              className="relative p-1.5 -mr-1.5 text-[#141414] hover:text-black transition-colors flex items-center gap-1"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="text-[11px] font-semibold tabular-nums">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* TIER 3: Centered Uppercase Category Sub-Navigation Row (Matching Reference Row 3) */}
      <nav
        aria-label="Primary categories"
        className="hidden lg:block bg-white border-b border-[#e5e5e5]"
      >
        <div className="max-w-[1440px] mx-auto px-8 h-10 flex items-center justify-center gap-6 xl:gap-8 text-[11px] font-medium uppercase tracking-[0.12em]">
          {tier3Links.map((link) => {
            const mega = getMegaMenuForLabel(link.label);
            return (
              <div
                key={link.label}
                className="h-full flex items-center"
                onMouseEnter={() => setHoveredDept(mega)}
              >
                <button
                  type="button"
                  onClick={() => {
                    link.onClick();
                    setHoveredDept(null);
                  }}
                  className={`h-full flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    link.isAccent
                      ? link.isActive
                        ? 'text-[#bf3334] border-[#bf3334] font-semibold'
                        : 'text-[#bf3334] border-transparent hover:border-[#bf3334]'
                      : link.isActive
                      ? 'text-black border-black font-semibold'
                      : 'text-[#222222] border-transparent hover:text-black hover:border-black'
                  }`}
                >
                  {link.label}
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Mega Menu Dropdown */}
      {hoveredDept && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#e5e5e5] shadow-lg z-50"
          onMouseLeave={() => setHoveredDept(null)}
        >
          <div className="max-w-[1440px] mx-auto px-8 py-8">
            <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#efefef]">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-black">
                {hoveredDept.label}
              </h3>
              <button
                type="button"
                onClick={() => {
                  onSelectDepartment(hoveredDept.department);
                  setHoveredDept(null);
                }}
                className="text-xs font-semibold uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#bf3334]"
              >
                View All {hoveredDept.label}
              </button>
            </div>
            <div className="grid grid-cols-5 gap-8">
              {hoveredDept.groups.map((group) => (
                <div key={group.heading}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-black mb-3">
                    {group.heading}
                  </p>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDepartment(
                              hoveredDept.department,
                              item.startsWith('View All') ? undefined : item
                            );
                            setHoveredDept(null);
                          }}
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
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

            <div className="p-5 space-y-6 flex-1">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#848484] pb-2">
                  Departments
                </p>
                {NAV_DEPARTMENTS.map((dept) => {
                  const isExpanded = expandedMobileDept === dept.label;
                  return (
                    <div key={dept.label} className="border-b border-[#efefef]">
                      <div className="flex items-center justify-between min-h-[46px]">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDepartment(dept.department);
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
                                onSelectDepartment(dept.department, g.heading);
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
                              onSelectDepartment(dept.department);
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

              <div className="space-y-2.5 text-xs text-[#555555]">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#848484]">
                  Information
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoPage('about-us');
                    setMobileMenuOpen(false);
                  }}
                  className="block py-1 hover:text-black"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoPage('store-finder');
                    setMobileMenuOpen(false);
                  }}
                  className="block py-1 hover:text-black"
                >
                  Store Finder
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoPage('delivery-and-return-information');
                    setMobileMenuOpen(false);
                  }}
                  className="block py-1 hover:text-black"
                >
                  Delivery and Return Information
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoPage('faq');
                    setMobileMenuOpen(false);
                  }}
                  className="block py-1 hover:text-black"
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
    </header>
  );
};
