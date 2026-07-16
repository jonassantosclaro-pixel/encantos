import React from "react";
import { X, Trash2, Plus, Minus, Tag, MapPin, Phone, User, ShoppingCart, Truck, AlertCircle } from "lucide-react";
import { CartItem, Coupon } from "../types";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: (orderDetails: {
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    customerCep: string;
    customerCity: string;
    customerState: string;
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
    couponCode: string | null;
  }) => void;
}

export default function CartModal({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}: CartModalProps) {
  const [step, setStep] = React.useState<1 | 2>(1); // 1 = Items list, 2 = Customer details

  // Form states
  const [fullName, setFullName] = React.useState("");
  const [whatsapp, setWhatsapp] = React.useState("");
  const [cep, setCep] = React.useState("");
  const [street, setStreet] = React.useState("");
  const [number, setNumber] = React.useState("");
  const [complement, setComplement] = React.useState("");
  const [neighborhood, setNeighborhood] = React.useState("");
  const [city, setCity] = React.useState("");
  const [state, setState] = React.useState("");

  // Coupon states
  const [couponCode, setCouponCode] = React.useState("");
  const [appliedCoupon, setAppliedCoupon] = React.useState<Coupon | null>(null);
  const [couponError, setCouponError] = React.useState("");
  const [couponSuccess, setCouponSuccess] = React.useState("");

  // Shipping state
  const [shippingFee, setShippingFee] = React.useState(0);
  const [isSearchingCep, setIsSearchingCep] = React.useState(false);
  const [cepError, setCepError] = React.useState("");

  React.useEffect(() => {
    if (isOpen) {
      setStep(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((total, item) => {
    const price = item.product.promoPrice !== null ? item.product.promoPrice : item.product.price;
    return total + price * item.quantity;
  }, 0);

  // Validate coupon
  const handleApplyCoupon = async () => {
    setCouponError("");
    setCouponSuccess("");
    if (!couponCode.trim()) return;

    try {
      const q = query(
        collection(db, "coupons"),
        where("code", "==", couponCode.trim().toUpperCase()),
        where("isActive", "==", true)
      );
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setCouponError("Cupom inválido ou expirado.");
        setAppliedCoupon(null);
        return;
      }

      const couponDoc = querySnapshot.docs[0];
      const couponData = couponDoc.data() as Coupon;

      if (subtotal < couponData.minPurchase) {
        setCouponError(`Compra mínima para este cupom é R$ ${couponData.minPurchase.toFixed(2)}.`);
        setAppliedCoupon(null);
        return;
      }

      setAppliedCoupon(couponData);
      setCouponSuccess(`Cupom ${couponData.code} aplicado com sucesso!`);
    } catch (err) {
      console.error(err);
      setCouponError("Erro ao validar cupom.");
    }
  };

  // CEP Lookup integration
  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawCep = e.target.value.replace(/\D/g, "");
    setCep(rawCep);
    setCepError("");

    if (rawCep.length === 8) {
      setIsSearchingCep(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
        const data = await response.json();

        if (data.erro) {
          setCepError("CEP não encontrado.");
          setShippingFee(0);
        } else {
          setStreet(data.logradouro || "");
          setNeighborhood(data.bairro || "");
          setCity(data.localidade || "");
          setState(data.uf || "");

          // Calculate shipping based on region
          // SP = R$ 15, Southeast/South = R$ 22, Other = R$ 32
          const uf = (data.uf || "").toUpperCase();
          if (uf === "SP") {
            setShippingFee(15.0);
          } else if (["RJ", "MG", "ES", "PR", "SC", "RS"].includes(uf)) {
            setShippingFee(22.0);
          } else {
            setShippingFee(32.0);
          }
        }
      } catch (err) {
        console.error(err);
        setCepError("Erro ao consultar o CEP.");
      } finally {
        setIsSearchingCep(false);
      }
    } else {
      setShippingFee(0);
    }
  };

  // Discount calculation
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === "percentage") {
      discount = subtotal * (appliedCoupon.value / 100);
    } else {
      discount = appliedCoupon.value;
    }
  }

  // Prevent discount from exceeding subtotal
  if (discount > subtotal) discount = subtotal;

  const total = subtotal + shippingFee - discount;

  const handleNextStep = () => {
    if (cart.length === 0) return;
    setStep(2);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !whatsapp.trim() || !cep.trim() || !street.trim() || !number.trim() || !city.trim() || !state.trim()) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    const completeAddress = `${street}, Nº ${number}${complement ? `, ${complement}` : ""}, ${neighborhood} - ${city}/${state}`;

    onProceedToCheckout({
      customerName: fullName,
      customerPhone: whatsapp,
      customerAddress: completeAddress,
      customerCep: cep,
      customerCity: city,
      customerState: state,
      subtotal,
      shippingFee,
      discount,
      total,
      couponCode: appliedCoupon ? appliedCoupon.code : null
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-brand-dark/50 backdrop-blur-xs animate-fadeIn">
      {/* Background close trigger */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Cart Slider Drawer */}
      <div className="relative w-full max-w-md bg-brand-beige h-full shadow-2xl flex flex-col border-l border-brand-gold/25 animate-slideLeft">
        
        {/* Header */}
        <div className="p-6 border-b border-brand-gold/20 flex justify-between items-center bg-brand-beige">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-4 h-4 text-brand-red" />
            <h2 className="font-serif text-lg font-medium text-brand-dark">
              {step === 1 ? "Seu Carrinho de Axé" : "Dados de Envio"}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 border border-brand-gold/20 text-brand-dark hover:text-brand-red hover:border-brand-red transition-all duration-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="bg-brand-beige/50 px-6 py-2.5 flex items-center justify-between text-[10px] border-b border-brand-gold/15 text-brand-dark/60 font-sans uppercase tracking-wider">
          <span className={step === 1 ? "font-bold text-brand-red" : ""}>1. Itens Escolhidos</span>
          <span className="h-px bg-brand-gold/20 flex-grow mx-4" />
          <span className={step === 2 ? "font-bold text-brand-red" : ""}>2. Entrega & Checkout</span>
        </div>

        {/* Dynamic Step Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {step === 1 ? (
            /* ================== STEP 1: ITEMS LIST ================== */
            cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-12">
                <div className="w-14 h-14 border border-brand-gold/30 bg-brand-gold/5 flex items-center justify-center text-brand-gold">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-medium text-brand-dark text-base">Seu carrinho está vazio</h3>
                  <p className="text-[11px] text-brand-dark/65 font-sans mt-1.5 max-w-xs leading-relaxed font-light">
                    Que tal conhecer nossas guias de proteção, esculturas e roupas afro cheias de energia?
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-brand-red hover:bg-brand-dark text-brand-beige text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300"
                >
                  Ir às Compras
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => {
                  const productPrice = item.product.promoPrice !== null ? item.product.promoPrice : item.product.price;
                  return (
                    <div 
                      key={item.product.id} 
                      className="flex items-center space-x-4 p-4 border border-brand-gold/20 bg-white"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover border border-brand-gold/20 bg-brand-beige"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-grow min-w-0">
                        <span className="text-[8px] uppercase font-bold tracking-[0.2em] text-brand-gold block mb-0.5">
                          {item.product.category}
                        </span>
                        <h4 className="font-serif font-medium text-brand-dark text-sm truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs font-semibold text-brand-red mt-1 font-sans">
                          R$ {productPrice.toFixed(2)} <span className="text-[10px] text-brand-dark/45 font-light">cada</span>
                        </p>
                      </div>

                      <div className="flex flex-col items-end justify-between space-y-3 shrink-0">
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-brand-dark/40 hover:text-brand-red p-1 transition-colors"
                          title="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        
                        <div className="flex items-center border border-brand-gold/30 bg-transparent">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-brand-gold/10 text-brand-dark disabled:opacity-30"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold text-brand-dark">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-brand-gold/10 text-brand-dark disabled:opacity-30"
                            disabled={item.quantity >= item.product.stock}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            /* ================== STEP 2: SHIPPING FORM ================== */
            <form onSubmit={handleCheckoutSubmit} className="space-y-5 font-sans text-xs">
              
              {/* Customer details section */}
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-brand-gold border-b border-brand-gold/15 pb-2 flex items-center space-x-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Seus Dados Pessoais</span>
                </h3>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Como podemos lhe chamar?"
                    className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                    WhatsApp (com DDD) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ""))}
                    placeholder="Ex: 11914966291"
                    className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Shipping address section */}
              <div className="space-y-4 pt-2">
                <h3 className="text-[10px] uppercase tracking-[0.15em] font-bold text-brand-gold border-b border-brand-gold/15 pb-2 flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Endereço de Entrega</span>
                </h3>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                      CEP *
                    </label>
                    <input
                      type="text"
                      maxLength={8}
                      required
                      value={cep}
                      onChange={handleCepChange}
                      placeholder="Ex: 01311000"
                      className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs font-mono focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end pb-1.5">
                    {isSearchingCep ? (
                      <span className="text-[9px] uppercase tracking-wider text-brand-gold animate-pulse flex items-center space-x-1 font-semibold">
                        <Truck className="w-3.5 h-3.5 animate-bounce shrink-0" />
                        <span>Buscando...</span>
                      </span>
                    ) : cepError ? (
                      <span className="text-[9px] uppercase tracking-wider text-brand-red flex items-center space-x-1 font-semibold">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Erro CEP</span>
                      </span>
                    ) : cep.length === 8 && shippingFee > 0 ? (
                      <span className="text-[9px] uppercase tracking-wider text-emerald-600 font-bold flex items-center space-x-1">
                        <span>CEP OK</span>
                      </span>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                    Rua / Avenida *
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Logradouro"
                    className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                      Número *
                    </label>
                    <input
                      type="text"
                      required
                      value={number}
                      onChange={(e) => setNumber(e.target.value)}
                      placeholder="Nº"
                      className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                      Complemento (opcional)
                    </label>
                    <input
                      type="text"
                      value={complement}
                      onChange={(e) => setComplement(e.target.value)}
                      placeholder="Ap, bloco, etc."
                      className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                      Bairro
                    </label>
                    <input
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Bairro"
                      className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-white/50 text-brand-dark placeholder:text-brand-dark/30 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-brand-dark/70 mb-1">
                      Cidade / UF
                    </label>
                    <input
                      type="text"
                      disabled
                      value={city && state ? `${city} - ${state}` : ""}
                      placeholder="Auto preenchido"
                      className="w-full px-4 py-2.5 border border-brand-gold/15 bg-brand-gold/5 text-brand-dark/50 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Area with Price Summaries and Actions */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-brand-gold/20 bg-brand-beige space-y-4">
            
            {/* Coupon Application Drawer (In both steps or at checkout) */}
            <div className="space-y-1.5">
              <label className="block text-[9px] uppercase tracking-[0.15em] font-bold text-brand-gold">
                Possui Cupom de Desconto?
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="EX: OYA10"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-grow px-3.5 py-2 border border-brand-gold/30 focus:border-brand-red text-xs uppercase tracking-widest font-mono bg-white text-brand-dark focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-brand-dark hover:bg-brand-red text-brand-beige text-xs font-semibold uppercase tracking-wider transition-all duration-300 border border-brand-dark hover:border-brand-red shrink-0"
                >
                  Aplicar
                </button>
              </div>

              {couponError && (
                <p className="text-[10px] text-brand-red font-semibold flex items-center space-x-1 font-sans">
                  <span>●</span> <span>{couponError}</span>
                </p>
              )}
              {couponSuccess && (
                <p className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1 font-sans">
                  <span>✓</span> <span>{couponSuccess}</span>
                </p>
              )}
            </div>

            {/* Price Calculations breakdown */}
            <div className="space-y-2 text-xs font-sans pt-2 border-t border-brand-gold/15 text-brand-dark/85">
              <div className="flex justify-between">
                <span className="font-light">Subtotal dos itens:</span>
                <span className="font-semibold text-brand-dark">R$ {subtotal.toFixed(2)}</span>
              </div>

              {step === 2 && (
                <div className="flex justify-between items-center text-brand-dark/70">
                  <span className="flex items-center space-x-1.5 font-light">
                    <Truck className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>Frete estimado (Correios):</span>
                  </span>
                  <span className="font-semibold text-brand-dark">
                    {shippingFee > 0 ? `R$ ${shippingFee.toFixed(2)}` : "Preencha o CEP"}
                  </span>
                </div>
              )}

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span className="flex items-center space-x-1">
                    <Tag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Desconto ({appliedCoupon?.code}):</span>
                  </span>
                  <span>- R$ {discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-base font-serif font-semibold text-brand-red border-t border-brand-gold/15 pt-2.5">
                <span>Total Geral:</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
            </div>

            {/* Dynamic Buttons */}
            <div className="pt-2">
              {step === 1 ? (
                <button
                  onClick={handleNextStep}
                  disabled={cart.length === 0}
                  className="w-full py-3.5 bg-brand-red hover:bg-brand-dark disabled:opacity-40 text-brand-beige font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-300 flex items-center justify-center space-x-2 border border-brand-red"
                >
                  <span>Prosseguir para Entrega</span>
                </button>
              ) : (
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-3.5 bg-transparent hover:bg-brand-gold text-brand-dark border border-brand-gold/40 text-xs font-semibold uppercase tracking-wider transition-all duration-300 text-center"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    onClick={handleCheckoutSubmit}
                    disabled={!fullName || !whatsapp || !cep || !street || !number || shippingFee === 0}
                    className="w-2/3 py-3.5 bg-brand-red hover:bg-brand-dark disabled:opacity-40 text-brand-beige font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-300 flex items-center justify-center space-x-2 border border-brand-red"
                  >
                    <span>Finalizar Pedido</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
