import React from "react";
import { X, ShoppingCart, ShieldCheck, Truck, RefreshCw, Tag, Sliders } from "lucide-react";
import { Product } from "../types";

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetailsModal({ product, onClose, onAddToCart }: ProductDetailsModalProps) {
  const [quantity, setQuantity] = React.useState(1);

  React.useEffect(() => {
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  const hasPromo = product.promoPrice !== null && product.promoPrice < product.price;
  const displayPrice = hasPromo ? product.promoPrice! : product.price;
  const isOutOfStock = product.stock <= 0;

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-brand-gold/20 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-brand-dark hover:text-brand-red shadow transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          
          {/* Image Stage */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand-beige border border-brand-gold/15 flex items-center justify-center">
            <img
              src={product.images[0] || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600"}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {hasPromo && (
              <span className="absolute top-4 left-4 bg-brand-red text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                Oferta Especial
              </span>
            )}
          </div>

          {/* Product Details Content */}
          <div className="flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              {/* Category */}
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-gold">
                {product.category}
              </span>

              {/* Title */}
              <h2 className="font-serif text-2xl sm:text-3xl text-brand-dark font-bold leading-tight">
                {product.name}
              </h2>

              {/* Prices */}
              <div className="flex items-baseline space-x-3">
                {hasPromo && (
                  <span className="text-sm text-brand-dark/45 line-through font-sans">
                    R$ {product.price.toFixed(2)}
                  </span>
                )}
                <span className="text-2xl font-serif font-bold text-brand-red">
                  R$ {displayPrice.toFixed(2)}
                </span>
              </div>

              {/* Description */}
              <div className="border-t border-brand-gold/15 pt-4 space-y-2">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-brand-gold font-sans">
                  Descrição do Produto
                </h4>
                <p className="text-sm text-brand-dark/80 font-sans leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {product.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-brand-gold/10 text-[10px] font-semibold text-brand-gold uppercase tracking-wider border border-brand-gold/15"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Quantity Selector & Add Action */}
            <div className="space-y-4 pt-4 border-t border-brand-gold/15">
              
              {/* Stock Notice */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-brand-dark/60 font-medium">Estoque Disponível:</span>
                {isOutOfStock ? (
                  <span className="font-bold text-brand-red uppercase">Esgotado</span>
                ) : (
                  <span className="font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    {product.stock} unidades em estoque
                  </span>
                )}
              </div>

              {!isOutOfStock ? (
                <div className="flex items-center space-x-4">
                  {/* Selector controls */}
                  <div className="flex items-center border border-brand-gold/25 rounded-full p-1 bg-brand-beige">
                    <button
                      onClick={handleDecrement}
                      disabled={quantity <= 1}
                      className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-brand-dark hover:bg-white hover:text-brand-red disabled:opacity-40 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-semibold font-sans text-brand-dark">
                      {quantity}
                    </span>
                    <button
                      onClick={handleIncrement}
                      disabled={quantity >= product.stock}
                      className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-brand-dark hover:bg-white hover:text-brand-red disabled:opacity-40 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={handleAdd}
                    className="flex-grow py-3.5 px-6 bg-brand-red hover:bg-brand-red-deep text-white font-semibold rounded-full text-sm uppercase tracking-wider flex items-center justify-center space-x-2.5 transition-all shadow hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <ShoppingCart className="w-4 h-4 stroke-[2]" />
                    <span>Adicionar ao Carrinho</span>
                  </button>
                </div>
              ) : (
                <button
                  disabled
                  className="w-full py-3.5 bg-gray-100 text-gray-400 font-semibold rounded-full text-sm uppercase tracking-wider cursor-not-allowed border border-gray-200"
                >
                  Indisponível no Momento
                </button>
              )}

              {/* Service/Sacred Badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 text-[10px] text-brand-dark/70 font-sans border-t border-brand-gold/10">
                <div className="flex items-center space-x-1.5 bg-brand-beige/50 p-2 rounded-lg border border-brand-gold/5">
                  <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Segurança Garantida</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-brand-beige/50 p-2 rounded-lg border border-brand-gold/5">
                  <Truck className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Envio Com Axé</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-brand-beige/50 p-2 rounded-lg border border-brand-gold/5">
                  <RefreshCw className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Devolução Fácil</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
