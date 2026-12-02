import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { Product, formatBD } from '../data/olympiaData';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}) => {
  return (
    <article className="group flex flex-col h-full bg-white transition-transform duration-200 hover:-translate-y-0.5">
      {/* Studio Product Image Frame — preserves 1:1 original aspect ratio without cropping */}
      <div className="relative aspect-square w-full bg-[#f6f6f6] overflow-hidden border border-[#efefef]">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="w-full h-full flex items-center justify-center p-4 focus-visible:outline-2 focus-visible:outline-black"
          aria-label={`View ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {/* Discount Tag */}
        {product.discountPercent && (
          <span className="absolute top-2.5 left-2.5 bg-[#bf3334] text-white text-[10px] font-bold tracking-[0.08em] px-2 py-0.5 tabular-nums">
            -{product.discountPercent}%
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white text-[#141414] transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#bf3334] text-[#bf3334]' : 'text-[#141414]'
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Subtle Hover Quick Add Bar */}
        <div className="absolute inset-x-0 bottom-0 p-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="w-full py-2 bg-black text-white text-[11px] font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 hover:bg-[#292929] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>QUICK ADD</span>
          </button>
        </div>
      </div>

      {/* Product Metadata — uniform height & consistent uppercase typography across every card */}
      <div className="pt-3 flex-1 flex flex-col justify-between gap-1.5">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#848484]">
            <span>{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.department}</span>
          </div>
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="mt-1 text-left text-[12px] font-semibold uppercase tracking-[0.04em] text-[#141414] leading-snug hover:underline underline-offset-4 line-clamp-2 min-h-[2.6em]"
          >
            {product.name}
          </button>
        </div>

        <div className="pt-1 flex items-baseline gap-2 tabular-nums">
          <span className="text-[13.5px] font-semibold text-[#141414]">
            {formatBD(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[11.5px] text-[#848484] line-through">
              {formatBD(product.originalPrice)}
            </span>
          )}
          {product.originalPrice && (
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#bf3334] ml-auto">
              SALE
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
