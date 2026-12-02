import React, { useState } from 'react';
import { X, Trash2, CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Product, OLYMPIA_ASSETS, formatBD } from '../data/olympiaData';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 50;
const DELIVERY_FEE = 2;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'BenefitPay' | 'Card'>('COD');
  const [orderRef, setOrderRef] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const deliveryCost = items.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryCost;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(1000 + Math.random() * 9000);
    setOrderRef(`OLY-${num}`);
    onClearCart();
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('bag');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50" onClick={resetAndClose} />

      <aside
        className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#e5e5e5]"
        aria-label="Shopping Cart"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#e5e5e5] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#141414]">
              {step === 'bag'
                ? 'Shopping Cart'
                : step === 'checkout'
                ? 'Bahrain Delivery Checkout'
                : 'Order Confirmed'}
            </h2>
            <p className="text-xs text-[#848484] mt-0.5 tabular-nums">
              {step === 'confirmed'
                ? `Reference #${orderRef}`
                : `${items.reduce((s, i) => s + i.quantity, 0)} items`}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close shopping cart"
            className="p-2 -mr-2 text-[#141414] hover:text-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#f6f6f6] border-b border-[#e5e5e5] text-xs">
            {qualifiesFreeDelivery ? (
              <p className="font-medium text-[#141414]">
                Free delivery around Bahrain unlocked on this order!
              </p>
            ) : (
              <p className="text-[#555555] tabular-nums">
                Add <strong className="text-[#141414]">{formatBD(remainingForFree)}</strong> more for
                free delivery around Bahrain (orders over BD 50).
              </p>
            )}
            <div className="mt-2 h-1 w-full bg-[#e5e5e5] overflow-hidden">
              <div
                className="h-full bg-black transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 mx-auto text-black" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-[#141414]">
                Order #{orderRef} Confirmed — Preparing Shipment
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Thank you, {customerName || 'Valued Customer'}. Estimated delivery within 48 business
                hours across the Kingdom of Bahrain. Payment Method: <strong>{paymentMethod}</strong>.
              </p>
              <div className="pt-4 border-t border-[#efefef] text-xs text-[#555555] space-y-1">
                <p>WhatsApp Support: +973 32135751</p>
                <p>Email: info@olympiasports.bh</p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 w-full py-3.5 bg-black text-white text-xs font-semibold uppercase tracking-[0.16em]"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#cccccc] mb-4" strokeWidth={1.3} />
              <p className="text-base font-medium text-[#141414]">Your cart is empty!</p>
              <p className="mt-1 text-xs text-[#848484] max-w-xs">
                Free delivery around Bahrain on all orders over BD 50!
              </p>
              <img
                src={OLYMPIA_ASSETS.paymentOption}
                alt="Payment Options"
                className="mt-6 h-7 w-auto object-contain opacity-80"
              />
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-8 px-8 py-3 bg-black text-white text-xs font-semibold uppercase tracking-[0.14em]"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : step === 'bag' ? (
            <ul className="divide-y divide-[#efefef]">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.size}`} className="py-4 flex gap-4">
                  <div className="w-20 h-20 bg-[#f6f6f6] border border-[#efefef] shrink-0 p-1.5">
                    <ResilientImage
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <p className="text-xs font-semibold text-[#141414] leading-snug line-clamp-2">
                        {item.product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#848484] hover:text-[#bf3334] shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#848484] mt-0.5">
                      Size: {item.size} · SKU: {item.product.sku}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#cccccc]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                          className="w-7 h-7 text-xs hover:bg-[#f6f6f6]"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                          className="w-7 h-7 text-xs hover:bg-[#f6f6f6]"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#141414] tabular-nums">
                        {formatBD(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form id="olympia-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141414] mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#cccccc] focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141414] mb-1.5">
                  Bahrain Mobile / WhatsApp
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+973 3XXX XXXX"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#cccccc] focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141414] mb-1.5">
                  Delivery Address (Kingdom of Bahrain)
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat/Villa, Building, Road, Block, Area (e.g. Seef, Saar, Riffa)"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#cccccc] focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#141414] mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['COD', 'BenefitPay', 'Card'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-2 text-xs font-semibold border transition-colors ${
                        paymentMethod === method
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-[#141414] border-[#cccccc] hover:border-black'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery' : method}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-[#555555] leading-relaxed">
                Delivery fee: BHD 2.000 for orders below BHD 50.000; free delivery above BHD 50.000
                within max 48 business hours.
              </p>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#e5e5e5] bg-white space-y-4">
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-[#555555]">
                <span>Subtotal</span>
                <span>{formatBD(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#555555]">
                <span>Bahrain Delivery</span>
                <span>{deliveryCost === 0 ? 'FREE' : formatBD(deliveryCost)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#141414] pt-2 border-t border-[#efefef]">
                <span>Total</span>
                <span>{formatBD(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 bg-black text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#292929] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-3 border border-black text-black text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#f6f6f6] transition-colors"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3.5 border border-[#cccccc] text-xs font-semibold uppercase tracking-[0.12em] hover:border-black"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="olympia-checkout-form"
                  className="flex-1 py-3.5 bg-black text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#292929]"
                >
                  Confirm Order · {formatBD(total)}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
