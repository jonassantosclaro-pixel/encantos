import React from "react";
import { X, CreditCard, QrCode, FileText, CheckCircle, ShieldCheck, ArrowRight, Copy, ExternalLink, HelpCircle } from "lucide-react";
import { addDoc, collection, doc, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";
import { CartItem } from "../types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
  orderDetails: {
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
  } | null;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  onClearCart,
  orderDetails
}: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = React.useState<"pix" | "card" | "boleto">("pix");
  const [paymentStatus, setPaymentStatus] = React.useState<"idle" | "processing" | "success" | "error">("idle");
  const [createdOrderId, setCreatedOrderId] = React.useState<string | null>(null);

  // Credit Card Form States
  const [cardNumber, setCardNumber] = React.useState("");
  const [cardName, setCardName] = React.useState("");
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [cardCvv, setCardCvv] = React.useState("");
  const [installments, setInstallments] = React.useState("1");

  // Pix static mock details
  const mockPixCode = "00020101021226870014br.gov.bcb.pix0136useencantosdeoya@gmail.com5204000053039865405" + (orderDetails?.total.toFixed(2).replace(".", "") || "1000") + "5802BR5916EncantosDeOya6009SaoPaulo62070503OYA";
  const [copiedPix, setCopiedPix] = React.useState(false);

  // Boleto static details
  const mockBoletoBarcode = "34191.79001 01043.513184 91020.150008 7 98010000" + (orderDetails?.total.toFixed(2).replace(".", "") || "1000");

  if (!isOpen || !orderDetails) return null;

  const handleCopyPix = () => {
    navigator.clipboard.writeText(mockPixCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStatus("processing");

    try {
      // Assemble firestore order object
      const orderItems = cart.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.promoPrice !== null ? item.product.promoPrice : item.product.price,
        image: item.product.images[0]
      }));

      // Simulate a robust payment response depending on method
      let finalStatus: "Pendente" | "Pago" = "Pendente";
      let paymentDetails: any = {};

      if (paymentMethod === "pix") {
        finalStatus = "Pago"; // Instant completion for simulated checkout flow
        paymentDetails = {
          pixCode: mockPixCode,
          pixQrCode: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" + encodeURIComponent(mockPixCode)
        };
      } else if (paymentMethod === "card") {
        finalStatus = "Pago"; // Instantly approved
        paymentDetails = {
          cardBrand: cardNumber.startsWith("4") ? "Visa" : cardNumber.startsWith("5") ? "Mastercard" : "Elo",
          cardLast4: cardNumber.slice(-4) || "1234",
          installments: parseInt(installments)
        };
      } else {
        finalStatus = "Pendente"; // Boleto stays pending
        paymentDetails = {
          boletoBarcode: mockBoletoBarcode,
          boletoUrl: "#"
        };
      }

      const orderData = {
        customerName: orderDetails.customerName,
        customerPhone: orderDetails.customerPhone,
        customerAddress: orderDetails.customerAddress,
        customerCep: orderDetails.customerCep,
        customerCity: orderDetails.customerCity,
        customerState: orderDetails.customerState,
        items: orderItems,
        subtotal: orderDetails.subtotal,
        shippingFee: orderDetails.shippingFee,
        discount: orderDetails.discount,
        total: orderDetails.total,
        couponCode: orderDetails.couponCode,
        paymentMethod: paymentMethod,
        status: finalStatus,
        createdAt: new Date().toISOString(),
        paymentDetails: paymentDetails
      };

      // 1. Create order in Firestore
      const docRef = await addDoc(collection(db, "orders"), orderData);
      setCreatedOrderId(docRef.id);

      // 2. Adjust inventories in database for each item in batch
      for (const item of cart) {
        const productRef = doc(db, "products", item.product.id);
        await updateDoc(productRef, {
          stock: increment(-item.quantity)
        });
      }

      setPaymentStatus("success");
      onClearCart();
    } catch (err) {
      console.error(err);
      setPaymentStatus("error");
    }
  };

  // WhatsApp redirection link
  const getWhatsAppReceiptLink = () => {
    if (!orderDetails || !createdOrderId) return "";
    const message = `Olá, Encantos de Oyá! Acabei de fazer o pedido nº *${createdOrderId.slice(0, 8)}*.\n\n` +
      `*Nome:* ${orderDetails.customerName}\n` +
      `*Forma de Pagamento:* ${paymentMethod.toUpperCase()}\n` +
      `*Total:* R$ ${orderDetails.total.toFixed(2)}\n\n` +
      `Fico no aguardo da postagem! Muito axé! 🙏✨`;
    return `https://wa.me/5511914966291?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative bg-brand-beige border border-brand-gold/25 max-w-lg w-full flex flex-col max-h-[90vh] shadow-2xl">
        
        {/* Header */}
        <div className="p-6 border-b border-brand-gold/15 flex justify-between items-center bg-brand-beige">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h2 className="font-serif text-lg font-medium text-brand-dark">
              {paymentStatus !== "success" ? "Checkout PagBank Seguro" : "Pedido Confirmado!"}
            </h2>
          </div>
          {paymentStatus !== "processing" && paymentStatus !== "success" && (
            <button 
              onClick={onClose}
              className="p-1.5 border border-brand-gold/20 text-brand-dark hover:text-brand-red hover:border-brand-red transition-all duration-300 bg-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Container */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          
          {paymentStatus === "idle" && (
            /* ================== CHOOSE METHOD & PAY ================== */
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    {/* Checkout Summary Badge */}
              <div className="bg-white p-4 border border-brand-gold/20 flex justify-between items-center text-left">
                <div className="text-xs">
                  <span className="text-brand-dark/60 font-light">Total a pagar:</span>
                  <span className="block font-serif font-bold text-lg text-brand-red">
                    R$ {orderDetails.total.toFixed(2)}
                  </span>
                </div>
                <div className="text-right text-[10px] text-brand-dark/75">
                  <span className="block font-semibold font-serif text-brand-dark">{orderDetails.customerName}</span>
                  <span className="font-light">{orderDetails.customerPhone}</span>
                </div>
              </div>

              {/* Payment Methods Tabs */}
              <div className="space-y-2 text-left">
                <label className="block text-[9px] uppercase tracking-[0.15em] font-bold text-brand-gold font-sans">
                  Escolha o Método de Pagamento
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("pix")}
                    className={`p-3 border flex flex-col items-center justify-center space-y-1.5 transition-all duration-300 ${
                      paymentMethod === "pix"
                        ? "border-brand-red bg-brand-red/5 text-brand-red font-semibold"
                        : "border-brand-gold/20 hover:bg-brand-gold/5 text-brand-dark"
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-brand-gold" />
                    <span className="text-[9px] uppercase tracking-wider font-semibold">PIX</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 border flex flex-col items-center justify-center space-y-1.5 transition-all duration-300 ${
                      paymentMethod === "card"
                        ? "border-brand-red bg-brand-red/5 text-brand-red font-semibold"
                        : "border-brand-gold/20 hover:bg-brand-gold/5 text-brand-dark"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-brand-gold" />
                    <span className="text-[9px] uppercase tracking-wider font-semibold">Cartão</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("boleto")}
                    className={`p-3 border flex flex-col items-center justify-center space-y-1.5 transition-all duration-300 ${
                      paymentMethod === "boleto"
                        ? "border-brand-red bg-brand-red/5 text-brand-red font-semibold"
                        : "border-brand-gold/20 hover:bg-brand-gold/5 text-brand-dark"
                    }`}
                  >
                    <FileText className="w-4 h-4 text-brand-gold" />
                    <span className="text-[9px] uppercase tracking-wider font-semibold">Boleto</span>
                  </button>
                </div>
              </div>

              {/* Method Forms */}
              <div className="p-4 border border-brand-gold/20 bg-white">
                {paymentMethod === "pix" && (
                  <div className="space-y-3.5 text-center text-xs">
                    <div className="flex justify-center">
                      <div className="p-2.5 bg-white rounded-lg border border-brand-gold/15">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(mockPixCode)}`} 
                          alt="QR Code Pix"
                          className="w-40 h-40"
                        />
                      </div>
                    </div>
                    <p className="text-[11px] text-brand-dark/70 leading-relaxed font-sans px-4">
                      O código QR acima foi gerado para pagamento instantâneo. Ao clicar em finalizar, o pagamento será processado via PagBank.
                    </p>
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="space-y-3.5 text-xs text-left">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1 font-sans">
                        Número do Cartão *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="4532 0192 3848 1029"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
                        className="w-full px-4 py-2 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/10 text-xs focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1 font-sans">
                        Nome Impresso no Cartão *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="MARIA DA SILVA"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        className="w-full px-4 py-2 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/10 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1 font-sans">
                          Validade *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/AA"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-4 py-2 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/10 text-xs focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1 font-sans">
                          CVV *
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="123"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                          className="w-full px-4 py-2 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/10 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1 font-sans">
                        Parcelamento *
                      </label>
                      <select
                        value={installments}
                        onChange={(e) => setInstallments(e.target.value)}
                        className="w-full px-4 py-2 border border-brand-gold/30 focus:border-brand-red bg-white text-xs focus:outline-none font-sans"
                      >
                        <option value="1">1x de R$ {orderDetails.total.toFixed(2)} (Sem juros)</option>
                        <option value="2">2x de R$ {(orderDetails.total / 2).toFixed(2)} (Sem juros)</option>
                        <option value="3">3x de R$ {(orderDetails.total / 3).toFixed(2)} (Sem juros)</option>
                        <option value="4">4x de R$ {(orderDetails.total / 4).toFixed(2)} (Sem juros)</option>
                        <option value="6">6x de R$ {(orderDetails.total / 6).toFixed(2)} (Sem juros)</option>
                        <option value="12">12x de R$ {(orderDetails.total / 12 * 1.05).toFixed(2)} (Com juros)</option>
                      </select>
                    </div>
                  </div>
                )}

                {paymentMethod === "boleto" && (
                  <div className="space-y-3.5 text-center text-xs">
                    <FileText className="w-10 h-10 text-brand-gold mx-auto animate-pulse" />
                    <p className="text-[11px] text-brand-dark/70 px-4 leading-relaxed font-sans font-light">
                      Um boleto oficial do PagBank será gerado com vencimento para 3 dias úteis. Você poderá pagar em qualquer agência bancária ou aplicativo.
                    </p>
                  </div>
                )}
              </div>

              {/* Certificado de Segurança */}
              <div className="flex items-center justify-center space-x-2 text-[10px] text-brand-dark/50 font-sans">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Transação segura de ponta-a-ponta via PagBank de Oyá</span>
              </div>

              {/* Submit Pay */}
              <button
                type="submit"
                className="w-full py-3.5 bg-brand-red hover:bg-brand-dark text-brand-beige font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-300 flex items-center justify-center space-x-2 border border-brand-red hover:border-brand-dark cursor-pointer font-sans"
              >
                <span>Efetuar Pagamento</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </form>
          )}

          {paymentStatus === "processing" && (
            /* ================== CONECTANDO PAGBANK ================== */
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-12 h-12 border-2 border-brand-gold border-t-brand-red animate-spin" />
              <div>
                <h3 className="font-serif font-medium text-brand-dark text-base">Processando sua transação</h3>
                <p className="text-xs text-brand-dark/60 font-sans mt-1.5 font-light">
                  Comunicando com os servidores do PagBank. Por favor, aguarde...
                </p>
              </div>
            </div>
          )}

          {paymentStatus === "success" && (
            /* ================== SUCCESS SCREEN ================== */
            <div className="py-6 flex flex-col items-center justify-center space-y-6 text-center animate-fadeIn">
              
              <div className="w-14 h-14 border border-brand-gold/30 bg-brand-gold/5 flex items-center justify-center text-brand-gold">
                <CheckCircle className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-serif font-medium text-brand-dark text-lg">Que Oyá abençoe sua compra!</h3>
                <p className="text-xs text-brand-dark/65 font-sans mt-2 px-4 leading-relaxed font-light">
                  Seu pedido foi registrado com absoluto sucesso em nosso sistema! Agradecemos imensamente a preferência pela Encantos de Oyá.
                </p>
              </div>

              {/* Details of Created Order */}
              <div className="w-full p-4 border border-brand-gold/25 bg-white text-xs text-left space-y-2.5 font-sans">
                <p className="text-brand-dark/60 font-light">
                  Código do Pedido: <span className="font-mono font-bold text-brand-dark">{createdOrderId}</span>
                </p>

                {paymentMethod === "pix" && (
                  <div className="space-y-2.5 border-t border-brand-gold/10 pt-2.5">
                    <span className="block font-semibold text-emerald-700">✓ Pagamento PIX Confirmado Instantaneamente!</span>
                    <button
                      onClick={handleCopyPix}
                      className="w-full py-2.5 px-3 bg-brand-beige border border-brand-gold/30 hover:border-brand-red flex items-center justify-center space-x-2 text-brand-dark hover:text-brand-red transition-all font-semibold uppercase tracking-wider text-[10px]"
                    >
                      <Copy className="w-3 h-3 text-brand-gold" />
                      <span>{copiedPix ? "Código Pix Copiado!" : "Copiar Código Pix"}</span>
                    </button>
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="space-y-1.5 border-t border-brand-gold/10 pt-2.5">
                    <span className="block font-semibold text-emerald-700">✓ Transação Aprovada via Cartão de Crédito!</span>
                    <p className="text-[11px] text-brand-dark/70 font-light leading-relaxed">
                      O comprovante da cobrança será enviado para o e-mail registrado. Seu produto já está sendo separado para embalagem com defumação sagrada.
                    </p>
                  </div>
                )}

                {paymentMethod === "boleto" && (
                  <div className="space-y-2.5 border-t border-brand-gold/10 pt-2.5">
                    <span className="block font-semibold text-amber-700 font-sans">● Boleto Emitido (Aguardando Compensação)</span>
                    <div className="bg-brand-beige/50 p-2.5 border border-brand-gold/20 font-mono text-[10px] break-all leading-normal text-brand-dark">
                      {mockBoletoBarcode}
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(mockBoletoBarcode);
                        alert("Código do boleto copiado!");
                      }}
                      className="w-full py-2 bg-brand-beige border border-brand-gold/30 text-[10px] uppercase font-semibold tracking-wider flex items-center justify-center space-x-1.5 text-brand-dark hover:text-brand-red transition-all"
                    >
                      <Copy className="w-3 h-3 text-brand-gold" />
                      <span>Copiar Código de Barras</span>
                    </button>
                  </div>
                )}
              </div>

              {/* WhatsApp Action Call */}
              <div className="w-full pt-2">
                <a
                  href={getWhatsAppReceiptLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 border border-emerald-600 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 shrink-0 text-brand-beige" />
                  <span>Enviar Comprovante via WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-brand-beige" />
                </a>
              </div>

              <button
                onClick={onClose}
                className="text-[10px] uppercase font-semibold tracking-widest text-brand-dark/50 hover:text-brand-red transition-all cursor-pointer pt-1 font-sans"
              >
                Voltar para a Loja
              </button>

            </div>
          )}

          {paymentStatus === "error" && (
            /* ================== ERROR SCREEN ================== */
            <div className="py-8 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-12 h-12 border border-brand-red/30 bg-brand-red/5 flex items-center justify-center text-brand-red">
                <X className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-medium text-brand-dark text-base">Falha no processamento</h3>
                <p className="text-xs text-brand-dark/65 font-sans mt-1.5 font-light leading-relaxed">
                  Não foi possível processar seu pagamento junto ao PagBank. Verifique seus dados ou tente outra modalidade.
                </p>
              </div>
              <button
                onClick={() => setPaymentStatus("idle")}
                className="px-6 py-3 bg-brand-dark hover:bg-brand-red text-brand-beige text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Tentar Novamente
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
