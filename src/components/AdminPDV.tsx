import React from "react";
import { Search, ShoppingCart, Plus, Minus, Trash2, DollarSign, User, FileText, CheckCircle, Sliders } from "lucide-react";
import { Product, CartItem } from "../types";
import { addDoc, collection, doc, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";

interface AdminPDVProps {
  products: Product[];
  onRefreshProducts: () => void;
  onRefreshOrders: () => void;
}

export default function AdminPDV({
  products,
  onRefreshProducts,
  onRefreshOrders
}: AdminPDVProps) {
  const [search, setSearch] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("Todas");

  // PDV Cart State
  const [pdvCart, setPdvCart] = React.useState<CartItem[]>([]);

  // Customer State
  const [customerName, setCustomerName] = React.useState("Cliente Presencial");
  const [customerPhone, setCustomerPhone] = React.useState("Presencial");

  // Discount State
  const [discountType, setDiscountType] = React.useState<"fixed" | "percentage">("percentage");
  const [discountValue, setDiscountValue] = React.useState("0");

  // Payment Method
  const [paymentMethod, setPaymentMethod] = React.useState<"pix" | "card" | "cash">("cash");

  // PDV Submit State
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successOrderId, setSuccessOrderId] = React.useState<string | null>(null);

  const categories = [
    "Guias e Fios",
    "Imagens e Esculturas",
    "Moda Afro",
    "Acessórios e Joias",
    "Cosmética e Aromas",
    "Banhos e Ervas",
    "Artigos de Altar",
    "Outros"
  ];

  // Cart operations
  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert("Produto esgotado no estoque!");
      return;
    }

    const existingIndex = pdvCart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const currentQty = pdvCart[existingIndex].quantity;
      if (currentQty >= product.stock) {
        alert(`Não é possível adicionar mais. Limite de estoque: ${product.stock} un.`);
        return;
      }
      const updated = [...pdvCart];
      updated[existingIndex].quantity += 1;
      setPdvCart(updated);
    } else {
      setPdvCart([...pdvCart, { product, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (productId: string, qty: number) => {
    const item = pdvCart.find((i) => i.product.id === productId);
    if (!item) return;

    if (qty > item.product.stock) {
      alert(`Quantidade desejada excede o estoque disponível (${item.product.stock}).`);
      return;
    }

    if (qty <= 0) {
      handleRemoveItem(productId);
      return;
    }

    const updated = pdvCart.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i));
    setPdvCart(updated);
  };

  const handleRemoveItem = (productId: string) => {
    setPdvCart(pdvCart.filter((i) => i.product.id !== productId));
  };

  // Calculation helpers
  const subtotal = pdvCart.reduce((total, item) => {
    const price = item.product.promoPrice !== null ? item.product.promoPrice : item.product.price;
    return total + price * item.quantity;
  }, 0);

  const discountValNum = parseFloat(discountValue) || 0;
  let calculatedDiscount = 0;
  if (discountType === "percentage") {
    calculatedDiscount = subtotal * (discountValNum / 100);
  } else {
    calculatedDiscount = discountValNum;
  }

  if (calculatedDiscount > subtotal) calculatedDiscount = subtotal;
  const total = subtotal - calculatedDiscount;

  // Complete PDV Ring Up
  const handlePDVSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pdvCart.length === 0) {
      alert("Adicione produtos antes de finalizar!");
      return;
    }

    setIsSubmitting(true);
    try {
      const orderItems = pdvCart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.promoPrice !== null ? item.product.promoPrice : item.product.price,
        image: item.product.images[0]
      }));

      const orderData = {
        customerName: customerName.trim() || "Cliente Presencial",
        customerPhone: customerPhone.trim() || "Presencial",
        customerAddress: "Venda Presencial - PDV",
        customerCep: "PDV",
        customerCity: "São Paulo",
        customerState: "SP",
        items: orderItems,
        subtotal,
        shippingFee: 0,
        discount: calculatedDiscount,
        total,
        couponCode: discountValNum > 0 ? `PDV_${discountType.toUpperCase()}` : null,
        paymentMethod: paymentMethod === "cash" ? "pix" : paymentMethod, // Store cash or custom
        status: "Pago" as const, // PDV sales are instantly finalized
        createdAt: new Date().toISOString(),
        isPDV: true
      };

      // 1. Create order in Firestore
      const docRef = await addDoc(collection(db, "orders"), orderData);
      setSuccessOrderId(docRef.id);

      // 2. Adjust inventories in Firestore
      for (const item of pdvCart) {
        const productRef = doc(db, "products", item.product.id);
        await updateDoc(productRef, {
          stock: increment(-item.quantity)
        });
      }

      // 3. Clear cart and reset states
      setPdvCart([]);
      setCustomerName("Cliente Presencial");
      setCustomerPhone("Presencial");
      setDiscountValue("0");
      setPaymentMethod("cash");

      // 4. Refresh parent stores
      onRefreshProducts();
      onRefreshOrders();
    } catch (err) {
      console.error(err);
      alert("Erro ao finalizar a venda PDV.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(search.toLowerCase()) || 
                          prod.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "Todas" || prod.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Head */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-brand-dark">PDV - Frente de Caixa Inteligente</h2>
        <p className="text-xs text-brand-dark/60 mt-0.5">
          Realize vendas físicas, presenciais ou de balcão de forma ágil, com baixa automática de estoque e emissão de ticket.
        </p>
      </div>

      {successOrderId && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center justify-between animate-fadeIn">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold">Venda PDV Registrada com Sucesso!</p>
              <p className="text-[10px] text-emerald-700 font-mono">Pedido ID: #{successOrderId}</p>
            </div>
          </div>
          <button 
            onClick={() => setSuccessOrderId(null)}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold font-sans tracking-wide uppercase transition-colors"
          >
            Ok, Novo Registro
          </button>
        </div>
      )}

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Grid: Catalog browsing (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="luxury-card rounded-2xl p-4 bg-white space-y-4">
            
            {/* Catalog Filter Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-dark/40 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Pesquisar produto..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-brand-gold/15 focus:border-brand-red rounded-xl bg-brand-beige/10"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-brand-gold/15 focus:border-brand-red rounded-xl bg-brand-beige/10 font-semibold"
              >
                <option value="Todas">Todas as Categorias</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* List products in dense grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-1">
              {filteredProducts.map((prod) => {
                const isOutOfStock = prod.stock <= 0;
                const priceStr = prod.promoPrice !== null ? prod.promoPrice : prod.price;
                return (
                  <div
                    key={prod.id}
                    onClick={() => !isOutOfStock && handleAddToCart(prod)}
                    className={`p-2.5 rounded-xl border border-brand-gold/10 hover:border-brand-gold/40 hover:shadow-md bg-white cursor-pointer transition-all flex flex-col justify-between text-left relative ${
                      isOutOfStock ? "opacity-55 cursor-not-allowed" : ""
                    }`}
                  >
                    <div>
                      <div className="aspect-square rounded-lg bg-brand-beige overflow-hidden mb-2 relative">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {isOutOfStock && (
                          <div className="absolute inset-0 bg-brand-dark/30 flex items-center justify-center">
                            <span className="bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Zero</span>
                          </div>
                        )}
                      </div>
                      <h4 className="font-serif font-bold text-brand-dark leading-tight line-clamp-1">{prod.name}</h4>
                      <p className="text-[9px] text-brand-dark/50">{prod.category}</p>
                    </div>

                    <div className="pt-2 mt-2 border-t border-brand-gold/5 flex items-center justify-between">
                      <span className="font-bold text-brand-red">R$ {priceStr.toFixed(2)}</span>
                      <span className="text-[9px] text-brand-dark/40 font-semibold">Est: {prod.stock}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Right Grid: Checkout form (5 cols) */}
        <div className="lg:col-span-5">
          <form onSubmit={handlePDVSubmit} className="luxury-card rounded-2xl bg-white overflow-hidden flex flex-col">
            
            {/* Header Form */}
            <div className="p-4 bg-brand-beige/50 border-b border-brand-gold/15 flex items-center space-x-2">
              <ShoppingCart className="w-4.5 h-4.5 text-brand-red" />
              <h3 className="font-serif font-bold text-sm text-brand-dark">Cupom de Venda Ativo</h3>
            </div>

            {/* Cart list panel */}
            <div className="p-4 border-b border-brand-gold/10 min-h-[160px] max-h-[250px] overflow-y-auto space-y-2">
              {pdvCart.length === 0 ? (
                <div className="h-28 flex flex-col items-center justify-center text-center text-brand-dark/45 space-y-1">
                  <p>Fila de vendas vazia.</p>
                  <p className="text-[10px]">Clique nos produtos da vitrine para começar.</p>
                </div>
              ) : (
                pdvCart.map((item) => {
                  const productPrice = item.product.promoPrice !== null ? item.product.promoPrice : item.product.price;
                  return (
                    <div key={item.product.id} className="flex items-center justify-between bg-brand-beige/25 p-2 rounded-lg border border-brand-gold/10">
                      <div className="min-w-0 flex-grow pr-3">
                        <p className="font-bold text-brand-dark truncate">{item.product.name}</p>
                        <p className="text-[9px] text-brand-dark/55">R$ {productPrice.toFixed(2)} un</p>
                      </div>

                      <div className="flex items-center space-x-3 shrink-0">
                        {/* Selector */}
                        <div className="flex items-center border border-brand-gold/20 rounded bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="w-5 h-5 flex items-center justify-center hover:bg-gray-100 font-bold"
                          >
                            -
                          </button>
                          <span className="w-5 text-center font-bold text-[10px]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-5 h-5 flex items-center justify-center hover:bg-gray-100 font-bold"
                          >
                            +
                          </button>
                        </div>

                        {/* Total in row */}
                        <span className="font-bold text-brand-dark w-16 text-right">
                          R$ {(productPrice * item.quantity).toFixed(2)}
                        </span>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.product.id)}
                          className="text-brand-dark/40 hover:text-brand-red p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Inputs settings customer & discount */}
            <div className="p-4 space-y-4 border-b border-brand-gold/10">
              
              {/* Client Info */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-dark/70 mb-1">
                    Nome do Cliente
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nome"
                    className="w-full px-3 py-1.5 border border-brand-gold/15 focus:border-brand-red rounded bg-brand-beige/5"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-dark/70 mb-1">
                    Telefone Comprador
                  </label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Fone"
                    className="w-full px-3 py-1.5 border border-brand-gold/15 focus:border-brand-red rounded bg-brand-beige/5"
                  />
                </div>
              </div>

              {/* PDV Custom Discount */}
              <div className="grid grid-cols-3 gap-3 items-end">
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-dark/70 mb-1">
                    Desconto Manual
                  </label>
                  <div className="flex rounded border border-brand-gold/15 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setDiscountType("percentage")}
                      className={`px-2.5 py-1.5 font-bold border-r border-brand-gold/15 ${
                        discountType === "percentage" ? "bg-brand-gold text-brand-dark" : "bg-white text-gray-500"
                      }`}
                    >
                      %
                    </button>
                    <button
                      type="button"
                      onClick={() => setDiscountType("fixed")}
                      className={`px-2.5 py-1.5 font-bold border-r border-brand-gold/15 ${
                        discountType === "fixed" ? "bg-brand-gold text-brand-dark" : "bg-white text-gray-500"
                      }`}
                    >
                      $
                    </button>
                    <input
                      type="number"
                      step="0.01"
                      value={discountValue}
                      onChange={(e) => setDiscountValue(e.target.value)}
                      placeholder="0"
                      className="w-full px-3 py-1.5 focus:outline-none bg-brand-beige/5"
                    />
                  </div>
                </div>

                {/* Calculated Discount notice */}
                <div className="text-right pb-1">
                  <span className="block text-[9px] text-brand-dark/50">Valor desc:</span>
                  <span className="font-bold text-emerald-600">- R$ {calculatedDiscount.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Method Option */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-dark/70 mb-1.5">
                  Forma de Recebimento
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`p-2 rounded border flex flex-col items-center justify-center space-y-1 transition-all ${
                      paymentMethod === "cash"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700 font-bold"
                        : "border-brand-gold/15 bg-white text-brand-dark"
                    }`}
                  >
                    <DollarSign className="w-4 h-4 shrink-0" />
                    <span className="text-[9px]">Dinheiro / Caixa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("pix")}
                    className={`p-2 rounded border flex flex-col items-center justify-center space-y-1 transition-all ${
                      paymentMethod === "pix"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700 font-bold"
                        : "border-brand-gold/15 bg-white text-brand-dark"
                    }`}
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="text-[9px]">PIX Balcão</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-2 rounded border flex flex-col items-center justify-center space-y-1 transition-all ${
                      paymentMethod === "card"
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700 font-bold"
                        : "border-brand-gold/15 bg-white text-brand-dark"
                    }`}
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span className="text-[9px]">Máquina Cartão</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Calculations panel and checkout ring */}
            <div className="p-4 bg-brand-beige/35 space-y-3">
              <div className="space-y-1.5 font-sans">
                <div className="flex justify-between">
                  <span>Subtotal itens:</span>
                  <span className="font-semibold text-brand-dark">R$ {subtotal.toFixed(2)}</span>
                </div>
                {calculatedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Desconto concedido:</span>
                    <span>- R$ {calculatedDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-brand-red border-t border-brand-gold/10 pt-2">
                  <span>Total PDV:</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || pdvCart.length === 0}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold rounded-lg uppercase tracking-wider shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>Finalizar Venda Caixa</span>
              </button>
            </div>

          </form>
        </div>

      </div>

    </div>
  );
}
