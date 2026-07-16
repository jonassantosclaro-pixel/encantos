import React from "react";
import { 
  BarChart2, 
  ShoppingBag, 
  Tag, 
  Package, 
  Settings, 
  ChevronRight, 
  LogOut, 
  UserCheck, 
  MonitorPlay,
  ShieldCheck,
  ShoppingBagIcon
} from "lucide-react";

interface AdminLayoutProps {
  onLogout: () => void;
  activeTab: string;
  onChangeTab: (tab: string) => void;
  children: React.ReactNode;
}

export default function AdminLayout({
  onLogout,
  activeTab,
  onChangeTab,
  children
}: AdminLayoutProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart2 },
    { id: "products", label: "Produtos & Estoque", icon: Package },
    { id: "coupons", label: "Cupons de Desconto", icon: Tag },
    { id: "orders", label: "Pedidos", icon: ShoppingBag },
    { id: "pdv", label: "PDV (Ponto de Venda)", icon: MonitorPlay },
    { id: "settings", label: "Configurações Loja", icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-brand-beige/30 flex flex-col md:flex-row">
      
      {/* Sidebar navigation */}
      <aside className="w-full md:w-64 bg-brand-dark text-brand-beige border-r border-brand-gold/15 flex flex-col shrink-0 font-sans">
        {/* Header brand inside Admin */}
        <div className="p-6 border-b border-brand-gold/15 bg-black/10 flex items-center space-x-3">
          <div className="w-9 h-9 border border-brand-gold bg-brand-gold/10 flex items-center justify-center shrink-0 overflow-hidden">
            <img 
              src="https://i.postimg.cc/02T18cQ1/Chat-GPT-Image-16-de-jul-de-2026-17-54-49.png" 
              alt="Encantos de Oyá" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="font-serif font-medium text-sm tracking-wider text-white">
              Painel de Controle
            </h2>
            <p className="text-[9px] uppercase tracking-[0.15em] text-brand-gold font-medium">
              Encantos de Oyá
            </p>
          </div>
        </div>

        {/* Sidebar Navigation items */}
        <nav className="flex-grow p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-brand-gold text-brand-dark font-bold border-l-2 border-brand-red"
                    : "text-brand-beige/70 hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-brand-dark" : "text-brand-gold/80"}`} />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "rotate-90 text-brand-dark" : "opacity-30"}`} />
              </button>
            );
          })}
        </nav>

        {/* Logout section */}
        <div className="p-4 border-t border-brand-gold/10 bg-black/10">
          <div className="flex items-center justify-between text-xs text-brand-beige/55 mb-3 px-2">
            <div className="flex items-center space-x-1.5 uppercase tracking-wider text-[9px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
              <span>Admin Logado</span>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 text-xs uppercase tracking-wider font-semibold text-brand-red hover:text-white bg-transparent hover:bg-brand-red transition-all border border-brand-red/35 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sair do Painel</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Window */}
      <main className="flex-grow p-6 sm:p-8 overflow-x-hidden">
        <div className="max-w-6xl mx-auto space-y-6">
          {children}
        </div>
      </main>

    </div>
  );
}
