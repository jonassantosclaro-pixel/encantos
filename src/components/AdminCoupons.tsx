import React from "react";
import { PlusCircle, Trash2, Tag, Percent, DollarSign, AlertCircle } from "lucide-react";
import { Coupon } from "../types";
import { collection, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

interface AdminCouponsProps {
  coupons: Coupon[];
  onRefresh: () => void;
}

export default function AdminCoupons({ coupons, onRefresh }: AdminCouponsProps) {
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  
  // Form fields
  const [code, setCode] = React.useState("");
  const [type, setType] = React.useState<"fixed" | "percentage">("percentage");
  const [value, setValue] = React.useState("");
  const [minPurchase, setMinPurchase] = React.useState("");
  const [isActive, setIsActive] = React.useState(true);

  const handleOpenAddForm = () => {
    setCode("");
    setType("percentage");
    setValue("");
    setMinPurchase("");
    setIsActive(true);
    setIsFormOpen(true);
  };

  const handleDeleteCoupon = async (couponId: string) => {
    if (!window.confirm("Deseja realmente deletar este cupom de desconto?")) return;
    try {
      await deleteDoc(doc(db, "coupons", couponId));
      alert("Cupom excluído com sucesso!");
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Erro ao excluir cupom.");
    }
  };

  const handleToggleActive = async (coupon: Coupon) => {
    try {
      await updateDoc(doc(db, "coupons", coupon.id), {
        isActive: !coupon.isActive
      });
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Erro ao alterar status do cupom.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !value || !minPurchase) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const payload = {
      code: code.trim().toUpperCase(),
      type,
      value: parseFloat(value),
      minPurchase: parseFloat(minPurchase),
      isActive
    };

    try {
      // Use code as document ID to prevent duplicates easily, or standard push
      await addDoc(collection(db, "coupons"), payload);
      alert("Cupom cadastrado com sucesso!");
      setIsFormOpen(false);
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Erro ao cadastrar cupom.");
    }
  };

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-brand-dark">Gerenciamento de Cupons</h2>
          <p className="text-xs text-brand-dark/60 mt-1 font-light">
            Crie códigos promocionais de desconto fixo ou porcentagem para impulsionar suas vendas e rituais de compras.
          </p>
        </div>
        <button
          onClick={handleOpenAddForm}
          className="px-5 py-3 bg-brand-red hover:bg-brand-red-deep text-white text-[10px] uppercase tracking-wider font-semibold transition-colors flex items-center space-x-2 border border-brand-red cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-white" />
          <span>Cadastrar Novo Cupom</span>
        </button>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white overflow-hidden max-w-md w-full border border-brand-gold/25 shadow-2xl">
            
            <div className="p-6 border-b border-brand-gold/15 flex justify-between items-center bg-brand-beige/10">
              <h3 className="font-serif text-lg font-medium text-brand-dark">Criar Novo Cupom</h3>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="p-1.5 border border-brand-gold/20 hover:border-brand-red text-brand-dark hover:text-brand-red cursor-pointer transition-all text-xs"
              >
                Voltar
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Código do Cupom *</label>
                <input
                  type="text"
                  required
                  placeholder="EX: VENTOS20"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 font-mono tracking-widest uppercase focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Tipo de Desconto *</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as "fixed" | "percentage")}
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 font-medium focus:outline-none cursor-pointer transition-all"
                  >
                    <option value="percentage">Porcentagem (%)</option>
                    <option value="fixed">Fixo em Reais (R$)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Valor do Desconto *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder={type === "percentage" ? "10 (% )" : "20.00 (R$)"}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-brand-dark/70 mb-1">Compra Mínima Ativadora (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="50.00"
                  value={minPurchase}
                  onChange={(e) => setMinPurchase(e.target.value)}
                  className="w-full px-4 py-2 border border-brand-gold/20 focus:border-brand-red text-sm bg-brand-beige/5 focus:outline-none transition-all"
                />
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 border-brand-gold/25 text-brand-red focus:ring-brand-red cursor-pointer"
                />
                <label htmlFor="isActive" className="text-[10px] font-semibold uppercase tracking-wider text-brand-dark/80 select-none cursor-pointer">
                  Cupom Ativo
                </label>
              </div>

              {/* Form buttons */}
              <div className="pt-4 border-t border-brand-gold/15 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 bg-brand-beige/20 border border-brand-gold/20 text-brand-dark font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brand-red hover:bg-brand-red-deep text-white font-semibold text-xs uppercase tracking-wider border border-brand-red cursor-pointer transition-all"
                >
                  Salvar Cupom
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grid of Coupons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.length === 0 ? (
          <div className="col-span-full border border-brand-gold/25 bg-white p-12 text-center text-brand-dark/50 font-light">
            Nenhum cupom de desconto cadastrado no momento.
          </div>
        ) : (
          coupons.map((coupon) => (
            <div 
              key={coupon.id} 
              className={`bg-white border p-6 flex flex-col justify-between ${
                coupon.isActive ? "border-brand-gold/20" : "border-gray-200 opacity-60 bg-gray-50/50"
              }`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="px-3 py-1.5 border border-dashed border-brand-gold bg-brand-gold/5 font-mono text-xs font-semibold tracking-widest text-brand-red">
                    {coupon.code}
                  </div>
                  
                  {/* Status Toggle Switch inside UI */}
                  <button
                    onClick={() => handleToggleActive(coupon)}
                    className={`px-2.5 py-1 text-[9px] font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                      coupon.isActive 
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-150" 
                        : "bg-gray-100 text-gray-500 border border-gray-200"
                    }`}
                  >
                    {coupon.isActive ? "Ativo" : "Inativo"}
                  </button>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-brand-dark font-sans text-sm">
                    {coupon.type === "percentage" ? (
                      <Percent className="w-4 h-4 text-brand-gold" />
                    ) : (
                      <DollarSign className="w-4 h-4 text-brand-gold" />
                    )}
                    <span className="font-semibold text-brand-dark">
                      Desconto de {coupon.type === "percentage" ? `${coupon.value}%` : `R$ ${coupon.value.toFixed(2)}`}
                    </span>
                  </div>
                  
                  <p className="text-brand-dark/65 font-sans leading-normal text-xs font-light">
                    Disponível em compras acima de <span className="font-semibold text-brand-dark">R$ {coupon.minPurchase.toFixed(2)}</span>.
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-brand-gold/10 flex justify-end">
                <button
                  onClick={() => handleDeleteCoupon(coupon.id)}
                  className="py-1.5 px-3 bg-transparent border border-brand-red/20 hover:bg-brand-red hover:text-white text-brand-red text-[10px] uppercase tracking-wider font-semibold transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Excluir</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
