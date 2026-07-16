import React from "react";
import { Search, ShoppingBag, Eye, Calendar, User, MapPin, Phone, CreditCard, Tag, Truck, RefreshCw, AlertCircle } from "lucide-react";
import { Order } from "../types";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

interface AdminOrdersProps {
  orders: Order[];
  onRefresh: () => void;
  selectedOrderForModal: Order | null;
  onSetSelectedOrder: (order: Order | null) => void;
}

export default function AdminOrders({
  orders,
  onRefresh,
  selectedOrderForModal,
  onSetSelectedOrder
}: AdminOrdersProps) {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("Todos");

  const handleUpdateStatus = async (orderId: string, newStatus: Order["status"]) => {
    try {
      await updateDoc(doc(db, "orders", orderId), {
        status: newStatus
      });
      alert(`Status do pedido atualizado para: ${newStatus}`);
      onRefresh();
      
      // Update modal order if it's currently open
      if (selectedOrderForModal && selectedOrderForModal.id === orderId) {
        onSetSelectedOrder({
          ...selectedOrderForModal,
          status: newStatus
        });
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar o status do pedido.");
    }
  };

  const getStatusBadgeStyles = (status: Order["status"]) => {
    switch (status) {
      case "Pago":
        return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Enviado":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "Entregue":
        return "bg-purple-50 text-purple-600 border-purple-100";
      default:
        return "bg-amber-50 text-amber-600 border-amber-100";
    }
  };

  // Filter orders
  const filteredOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .filter((order) => {
      const matchesSearch = order.customerName.toLowerCase().includes(search.toLowerCase()) || 
                            order.id.toLowerCase().includes(search.toLowerCase()) || 
                            order.customerPhone.includes(search);
      const matchesStatus = statusFilter === "Todos" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Title */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-brand-dark">Gestão Geral de Pedidos</h2>
        <p className="text-xs text-brand-dark/60 mt-0.5">
          Acompanhe os pedidos recebidos, altere o status de postagem e acione o contato do WhatsApp do comprador instantaneamente.
        </p>
      </div>

      {/* Filter panel */}
      <div className="luxury-card rounded-2xl p-4 bg-white flex flex-col md:flex-row gap-4 items-center">
        
        {/* Search */}
        <div className="relative w-full md:flex-grow">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-dark/40 w-4.5 h-4.5" />
          <input
            type="text"
            placeholder="Buscar por código, nome do cliente ou telefone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-brand-gold/15 focus:border-brand-red focus:ring-1 focus:ring-brand-red text-xs bg-brand-beige/10"
          />
        </div>

        {/* Status Tab buttons */}
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {["Todos", "Pendente", "Pago", "Enviado", "Entregue"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2.5 rounded-full border text-[11px] font-semibold transition-all ${
                statusFilter === status
                  ? "bg-brand-red text-white border-brand-red font-bold shadow-sm"
                  : "bg-white text-brand-dark border-brand-gold/15 hover:border-brand-gold/25"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

      </div>

      {/* Table List of Orders */}
      <div className="luxury-card rounded-2xl bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-beige/10 text-brand-dark/60 font-semibold border-b border-brand-gold/10">
                <th className="p-4">Pedido ID</th>
                <th className="p-4">Data</th>
                <th className="p-4">Cliente</th>
                <th className="p-4">Canal</th>
                <th className="p-4">Método</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gold/10">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-brand-dark/50 font-sans">
                    Nenhum pedido encontrado nos filtros selecionados.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-brand-beige/5">
                    <td className="p-4 font-mono font-bold text-brand-dark/80">
                      #{order.id.slice(0, 8)}...
                    </td>
                    <td className="p-4 text-brand-dark/65">
                      {new Date(order.createdAt).toLocaleDateString("pt-BR")}{" "}
                      <span className="text-[10px] text-brand-dark/45 block">
                        {new Date(order.createdAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-semibold text-brand-dark">{order.customerName}</div>
                      <div className="text-[10px] text-brand-dark/50">{order.customerPhone}</div>
                    </td>
                    <td className="p-4">
                      {order.isPDV ? (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                          <span>PDV</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                          <span>Online</span>
                        </span>
                      )}
                    </td>
                    <td className="p-4 uppercase font-bold text-brand-dark/70 font-sans">
                      {order.paymentMethod}
                    </td>
                    <td className="p-4 font-bold text-brand-dark text-sm">
                      R$ {order.total.toFixed(2)}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusBadgeStyles(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => onSetSelectedOrder(order)}
                        className="px-3.5 py-1.5 bg-brand-beige hover:bg-brand-red text-brand-dark hover:text-white border border-brand-gold/25 hover:border-brand-red rounded-lg font-bold transition-all"
                      >
                        Ver Detalhes
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Order Modal Dialog */}
      {selectedOrderForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-brand-gold/20 shadow-2xl flex flex-col">
            
            {/* Modal header */}
            <div className="p-6 border-b border-brand-gold/15 flex justify-between items-center bg-brand-beige/50">
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-dark">Detalhamento do Pedido</h3>
                <p className="text-[10px] font-mono text-brand-dark/50 mt-0.5">ID: {selectedOrderForModal.id}</p>
              </div>
              <button 
                onClick={() => onSetSelectedOrder(null)}
                className="p-1.5 rounded-full hover:bg-brand-gold/10 text-brand-dark hover:text-brand-red"
              >
                <AlertCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-6 space-y-6 flex-grow">
              
              {/* Order Status Controller Panel */}
              <div className="p-4 rounded-xl border border-brand-gold/15 bg-brand-beige/25 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brand-dark/50">Status Atual:</span>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyles(selectedOrderForModal.status)}`}>
                      {selectedOrderForModal.status}
                    </span>
                  </div>
                </div>
                
                {/* Status transitions selectors */}
                <div className="space-y-1.5 text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-dark/50 text-left sm:text-right">Ações de Status:</span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => handleUpdateStatus(selectedOrderForModal.id, "Pendente")}
                      disabled={selectedOrderForModal.status === "Pendente"}
                      className="px-2.5 py-1 rounded bg-white hover:bg-amber-50 text-amber-600 border border-amber-200 disabled:opacity-40 transition-colors"
                    >
                      Pendente
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedOrderForModal.id, "Pago")}
                      disabled={selectedOrderForModal.status === "Pago"}
                      className="px-2.5 py-1 rounded bg-white hover:bg-emerald-50 text-emerald-600 border border-emerald-200 disabled:opacity-40 transition-colors"
                    >
                      Marcar Pago
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedOrderForModal.id, "Enviado")}
                      disabled={selectedOrderForModal.status === "Enviado"}
                      className="px-2.5 py-1 rounded bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 disabled:opacity-40 transition-colors"
                    >
                      Marcar Enviado
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedOrderForModal.id, "Entregue")}
                      disabled={selectedOrderForModal.status === "Entregue"}
                      className="px-2.5 py-1 rounded bg-white hover:bg-purple-50 text-purple-600 border border-purple-200 disabled:opacity-40 transition-colors"
                    >
                      Entregue
                    </button>
                  </div>
                </div>
              </div>

              {/* Client & Address Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                
                {/* Buyer Column */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-brand-gold border-b border-brand-gold/10 pb-1.5 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Dados do Comprador</span>
                  </h4>
                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-brand-dark">{selectedOrderForModal.customerName}</p>
                    <p className="text-brand-dark/70 flex items-center space-x-1">
                      <Phone className="w-3 h-3 text-brand-gold shrink-0" />
                      <a 
                        href={`https://wa.me/55${selectedOrderForModal.customerPhone}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="hover:text-brand-red underline"
                      >
                        {selectedOrderForModal.customerPhone} (Conversar WhatsApp)
                      </a>
                    </p>
                    <p className="text-brand-dark/70 flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-brand-gold shrink-0" />
                      <span>Registrado em {new Date(selectedOrderForModal.createdAt).toLocaleString("pt-BR")}</span>
                    </p>
                  </div>
                </div>

                {/* Delivery address Column */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-brand-gold border-b border-brand-gold/10 pb-1.5 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Local de Entrega</span>
                  </h4>
                  <div className="space-y-1 text-xs leading-relaxed text-brand-dark/85">
                    <p>{selectedOrderForModal.customerAddress}</p>
                    <p className="font-bold text-brand-dark font-sans text-[10px] tracking-wide mt-1 bg-brand-gold/10 inline-block px-2 py-0.5 rounded border border-brand-gold/25">
                      CEP: {selectedOrderForModal.customerCep}
                    </p>
                  </div>
                </div>

              </div>

              {/* Order Items list */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-bold text-brand-gold border-b border-brand-gold/10 pb-1.5">
                  Itens Comprados
                </h4>
                <div className="divide-y divide-brand-gold/10 border border-brand-gold/15 rounded-xl overflow-hidden bg-brand-beige/5">
                  {selectedOrderForModal.items.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between p-3">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-10 h-10 object-cover rounded border border-brand-gold/10 bg-white"
                          referrerPolicy="no-referrer"
                        />
                        <div className="text-xs">
                          <p className="font-semibold text-brand-dark line-clamp-1">{item.name}</p>
                          <p className="text-brand-dark/55">{item.quantity} x R$ {item.price.toFixed(2)}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-brand-dark">
                        R$ {(item.quantity * item.price).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Calculation breakdown */}
              <div className="p-4 rounded-xl border border-brand-gold/10 bg-brand-beige/10 space-y-1.5 text-xs text-brand-dark/80 font-sans">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold">R$ {selectedOrderForModal.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frete (Correios):</span>
                  <span className="font-semibold">R$ {selectedOrderForModal.shippingFee.toFixed(2)}</span>
                </div>
                {selectedOrderForModal.discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span className="flex items-center space-x-1">
                      <Tag className="w-3.5 h-3.5 shrink-0" />
                      <span>Desconto ({selectedOrderForModal.couponCode || "Cupom"}):</span>
                    </span>
                    <span>- R$ {selectedOrderForModal.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-brand-red border-t border-brand-gold/10 pt-2">
                  <span>Total Pago:</span>
                  <span>R$ {selectedOrderForModal.total.toFixed(2)}</span>
                </div>
              </div>

            </div>

            {/* Modal footer */}
            <div className="p-4 border-t border-brand-gold/15 bg-brand-beige/50 flex justify-end">
              <button
                type="button"
                onClick={() => onSetSelectedOrder(null)}
                className="px-6 py-2.5 bg-brand-dark hover:bg-brand-red text-white font-bold rounded-full text-xs uppercase"
              >
                Fechar Detalhes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
