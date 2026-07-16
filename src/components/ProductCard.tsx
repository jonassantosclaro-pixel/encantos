import React from "react";
import { ShoppingCart, Eye, Tag } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const hasPromo = product.promoPrice !== null && product.promoPrice < product.price;
  const displayPrice = hasPromo ? product.promoPrice! : product.price;
  const discountPercent = hasPromo 
    ? Math.round(((product.price - product.promoPrice!) / product.price) * 100) 
    : 0;

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="group relative bg-white border border-brand-gold/15 rounded-lg transition-all duration-500 flex flex-col h-full p-4 card-luxury shadow-[0_4px_20px_-8px_rgba(92,64,51,0.08)]">
      
      {/* Product Image Stage */}
      <div className="relative aspect-square overflow-hidden bg-[#F5EFE8] rounded-md border border-brand-gold/15 mb-4">
        
        {/* Promotion Badge */}
        {hasPromo && (
          <div className="absolute top-2.5 left-2.5 z-10 bg-brand-red text-brand-beige text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1 shadow-md rounded-sm">
            <span>-{discountPercent}% OFF</span>
          </div>
        )}

        {/* Stock status badge */}
        {isOutOfStock ? (
          <div className="absolute inset-0 bg-brand-dark/30 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="bg-brand-red text-brand-beige text-[10px] font-bold tracking-widest uppercase px-4 py-2 shadow-lg">
              Esgotado
            </span>
          </div>
        ) : product.stock <= 3 ? (
          <span className="absolute top-2.5 right-2.5 z-10 bg-[#5C4033] text-brand-beige text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1 shadow-sm rounded-sm">
            Últimas {product.stock}
          </span>
        ) : null}

        <img
          src={product.images[0] || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600"}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />

        {/* Quick hover action layer */}
        {!isOutOfStock && (
          <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
            <button
              onClick={() => onViewDetails(product)}
              className="p-3 bg-white hover:bg-brand-dark hover:text-white text-brand-dark rounded-full transition-all duration-300 shadow-md hover:scale-110"
              title="Visualizar detalhes"
            >
              <Eye className="w-4 h-4 stroke-[2]" />
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="p-3 bg-brand-red hover:bg-brand-dark text-brand-beige rounded-full transition-all duration-300 shadow-md hover:scale-110"
              title="Adicionar ao carrinho"
            >
              <ShoppingCart className="w-4 h-4 stroke-[2]" />
            </button>
          </div>
        )}
      </div>

      {/* Product Information Body */}
      <div className="flex flex-col flex-grow justify-between">
        <div className="space-y-1.5">
          <span className="text-[9px] font-sans font-bold uppercase tracking-[0.22em] text-brand-gold">
            {product.category}
          </span>
          <h3 
            onClick={() => onViewDetails(product)}
            className="font-serif text-base text-brand-dark hover:text-brand-red cursor-pointer transition-colors line-clamp-1 font-medium"
          >
            {product.name}
          </h3>
          <p className="text-[11px] text-brand-dark/60 font-sans line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Primary Call to Action */}
        <div className="pt-3 mt-4 border-t border-brand-gold/15 flex items-center justify-between">
          <div className="flex flex-col">
            {hasPromo && (
              <span className="text-[10px] text-brand-dark/40 line-through font-sans">
                R$ {product.price.toFixed(2)}
              </span>
            )}
            <span className="text-base font-serif font-bold text-brand-red">
              R$ {displayPrice.toFixed(2)}
            </span>
          </div>

          {!isOutOfStock ? (
            <button
              onClick={() => onAddToCart(product)}
              className="px-4 py-2 bg-transparent text-brand-dark group-hover:bg-brand-red group-hover:text-white border border-brand-gold/40 group-hover:border-brand-red text-[10px] font-bold tracking-[0.1em] uppercase transition-all duration-300 rounded-sm hover:shadow-[0_4px_12px_rgba(139,30,30,0.15)]"
            >
              Comprar
            </button>
          ) : (
            <button
              disabled
              className="px-4 py-2 bg-transparent text-brand-dark/30 border border-brand-dark/10 text-[10px] font-semibold tracking-[0.1em] uppercase cursor-not-allowed rounded-sm"
            >
              Indisponível
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
