import React, { useState, useEffect } from 'react';
import { X, Heart, Check, ExternalLink, Truck } from 'lucide-react';
import { Product, formatBD } from '../data/olympiaData';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, qty: number) => void;
  onToggleWishlist: (id: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'One Size');
      setQty(1);
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedSize, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="relative w-full max-w-4xl bg-white border border-[#e5e5e5] shadow-2xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-white border border-[#e5e5e5] flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Product Gallery */}
        <div className="bg-[#f6f6f6] p-6 sm:p-8 flex items-center justify-center min-h-[240px] sm:min-h-[300px] md:min-h-[460px] relative">
          {product.discountPercent && (
            <span className="absolute top-4 left-4 bg-[#bf3334] text-white text-xs font-bold tracking-[0.08em] px-2.5 py-1 tabular-nums">
              -{product.discountPercent}% · SALE
            </span>
          )}
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full max-w-[340px] aspect-square object-contain"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#848484]">
              <span>{product.brand}</span>
              <span aria-hidden="true">/</span>
              <span>{product.department}</span>
              <span aria-hidden="true">/</span>
              <span>{product.subCategory}</span>
            </div>

            <h2 className="mt-2 text-xl sm:text-2xl font-semibold uppercase tracking-[0.03em] text-[#141414] leading-snug">
              {product.name}
            </h2>

            <p className="mt-1 text-xs text-[#848484] tabular-nums">SKU: {product.sku}</p>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-bold text-[#141414]">{formatBD(product.price)}</span>
              {product.originalPrice && (
                <span className="text-sm text-[#848484] line-through">
                  {formatBD(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm text-[#555555] leading-relaxed">{product.description}</p>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]">
                <span className="font-semibold text-[#141414]">Select Size</span>
                <span className="text-[#848484]">{selectedSize}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] px-3 py-2 text-xs font-medium border transition-colors ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-[#141414] border-[#cccccc] hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#141414]">
                Quantity
              </span>
              <div className="inline-flex items-center border border-[#cccccc]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-sm hover:bg-[#f6f6f6]"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 text-center text-xs font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-sm hover:bg-[#f6f6f6]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3 pt-5 border-t border-[#efefef]">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 bg-black text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#292929] transition-colors flex items-center justify-center gap-2"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Shopping Bag</span>
                  </>
                ) : (
                  <span>Add to Shopping Bag</span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className="w-12 border border-[#cccccc] hover:border-black flex items-center justify-center transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#bf3334] text-[#bf3334]' : 'text-[#141414]'
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#555555] pt-1">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 shrink-0" />
                <span>Free delivery around Bahrain on all orders over BD 50!</span>
              </span>
              <a
                href={product.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#141414] hover:underline shrink-0"
              >
                <span>olympiasports.bh</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
