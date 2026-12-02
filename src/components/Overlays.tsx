import React, { useState } from 'react';
import { X, Search, Heart, Trash2, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import {
  INFO_PAGES,
  Product,
  PRODUCTS,
  STORE_LOCATIONS,
  formatBD,
} from '../data/olympiaData';
import { ResilientImage } from './ResilientImage';

/* ---------------- Search Modal ---------------- */
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.sku.toLowerCase().includes(trimmed) ||
          p.department.toLowerCase().includes(trimmed) ||
          p.subCategory.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-12 sm:pt-20 px-4">
      <div className="w-full max-w-3xl bg-white border border-[#e5e5e5] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-[#e5e5e5]">
          <Search className="w-5 h-5 text-[#848484] shrink-0" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search.."
            className="flex-1 text-base text-[#141414] placeholder:text-[#848484] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-[#141414] hover:text-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[65vh] overflow-y-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#848484] mb-4">
            {trimmed ? `Search Results (${matches.length})` : 'New Arrivals & Popular Searches'}
          </p>

          {matches.length === 0 ? (
            <p className="text-sm text-[#555555] py-8 text-center">
              No products matched &ldquo;{query}&rdquo;. Try searching for Shoes, Leggings, Shorts,
              Bra, or Fitness Equipment.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matches.slice(0, 8).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(p);
                    onClose();
                  }}
                  className="flex items-center gap-4 p-2.5 text-left border border-[#efefef] hover:border-black transition-colors"
                >
                  <div className="w-16 h-16 bg-[#f6f6f6] shrink-0 p-1">
                    <ResilientImage
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#848484]">
                      {p.brand} · {p.department}
                    </p>
                    <p className="text-xs font-semibold text-[#141414] truncate">{p.name}</p>
                    <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                      <span className="text-xs font-bold text-[#141414]">{formatBD(p.price)}</span>
                      {p.originalPrice && (
                        <span className="text-[11px] text-[#848484] line-through">
                          {formatBD(p.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- Wishlist Drawer ---------------- */
interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  wishlistIds,
  onClose,
  onToggleWishlist,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <aside className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#e5e5e5]">
        <div className="px-6 py-5 border-b border-[#e5e5e5] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#141414]">
              Wishlist
            </h2>
            <p className="text-xs text-[#848484] mt-0.5 tabular-nums">
              {savedProducts.length} saved items
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close wishlist" className="p-2 -mr-2">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-10 h-10 text-[#cccccc] mb-4" strokeWidth={1.3} />
              <p className="text-base font-medium text-[#141414]">Your wishlist is empty</p>
              <p className="mt-1 text-xs text-[#848484]">
                Save your favorite adidas footwear, apparel, and fitness gear for later.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#efefef]">
              {savedProducts.map((p) => (
                <li key={p.id} className="py-4 flex gap-4">
                  <div className="w-20 h-20 bg-[#f6f6f6] border border-[#efefef] shrink-0 p-1.5">
                    <ResilientImage
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <p className="text-xs font-semibold text-[#141414] line-clamp-2">{p.name}</p>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(p.id)}
                        aria-label="Remove from wishlist"
                        className="text-[#848484] hover:text-[#bf3334]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-bold text-[#141414] mt-1 tabular-nums">
                      {formatBD(p.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#bf3334]"
                    >
                      Select Size &amp; Add to Bag
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};

/* ---------------- Account Sign In / Register Modal ---------------- */
interface AccountModalProps {
  isOpen: boolean;
  userEmail: string | null;
  onClose: () => void;
  onLogin: (email: string) => void;
  onLogout: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  userEmail,
  onClose,
  onLogin,
  onLogout,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onLogin(email.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white border border-[#e5e5e5] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account dialog"
          className="absolute top-4 right-4 p-1.5 text-[#141414] hover:text-black"
        >
          <X className="w-5 h-5" />
        </button>

        {userEmail ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[#141414]">My Account</h2>
            <p className="text-sm text-[#555555]">
              Signed in as <strong className="text-[#141414]">{userEmail}</strong>
            </p>
            <p className="text-xs text-[#848484]">
              Enjoy free delivery around Bahrain on all orders over BD 50!
            </p>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-3 border border-black text-xs font-semibold uppercase tracking-[0.14em] hover:bg-black hover:text-white transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-6 border-b border-[#efefef] mb-6">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`pb-3 text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
                  mode === 'login' ? 'border-black text-black' : 'border-transparent text-[#848484]'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`pb-3 text-xs font-bold uppercase tracking-[0.14em] border-b-2 transition-colors ${
                  mode === 'register'
                    ? 'border-black text-black'
                    : 'border-transparent text-[#848484]'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#cccccc] focus:border-black focus:outline-none"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] mb-1.5">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#cccccc] focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] mb-1.5">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#cccccc] focus:border-black focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-black text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#292929] transition-colors"
              >
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

/* ---------------- Information / Store Finder / Policies Modal ---------------- */
interface InfoModalProps {
  pageId: string | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ pageId, onClose }) => {
  if (!pageId) return null;
  const page = INFO_PAGES[pageId] || INFO_PAGES['about-us'];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white border border-[#e5e5e5] p-6 sm:p-10 shadow-2xl max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close information dialog"
          className="absolute top-5 right-5 p-1.5 text-[#141414] hover:text-black"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#848484]">
          {page.subtitle}
        </p>
        <h2 className="mt-1 font-editorial text-3xl uppercase tracking-[0.03em] text-[#141414]">
          {page.title}
        </h2>

        {page.id === 'store-finder' ? (
          <div className="mt-6 space-y-5">
            {STORE_LOCATIONS.map((store) => (
              <div key={store.name} className="p-5 bg-[#f6f6f6] border border-[#e5e5e5] space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#141414]">
                  {store.name}
                </h3>
                <p className="text-xs text-[#555555] flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#141414]" />
                  <span>
                    {store.details} · {store.district}
                  </span>
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#141414]">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3.5 h-3.5" />
                    {store.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp: {store.whatsapp}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {store.hours}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {page.sections.map((sec, idx) => (
              <div key={idx} className="border-t border-[#efefef] pt-4 first:border-t-0 first:pt-0">
                {sec.heading && (
                  <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[#141414] mb-1.5">
                    {sec.heading}
                  </h3>
                )}
                <p className="text-sm text-[#555555] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
