import React from "react";
import { ShoppingBag, User, Menu, X, ShieldCheck } from "lucide-react";
import { CartItem } from "../types";

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onNavigate: (page: string) => void;
  activePage: string;
  onOpenAdminLogin: () => void;
  isAdminLoggedIn: boolean;
  onAdminLogout: () => void;
}

export default function Header({
  cart,
  onOpenCart,
  onNavigate,
  activePage,
  onOpenAdminLogin,
  isAdminLoggedIn,
  onAdminLogout
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navItems = [
    { label: "Início", value: "home" },
    { label: "Produtos", value: "store" },
    { label: "Sobre Nós", value: "about" },
    { label: "História de Oyá", value: "history" },
    { label: "Contato", value: "contact" }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-beige/90 backdrop-blur-md border-b border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22">
          
          {/* Logo Brand */}
          <div 
            onClick={() => onNavigate("home")} 
            className="flex items-center space-x-4 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-full border border-brand-gold bg-brand-beige flex items-center justify-center overflow-hidden">
              <img 
                src="https://i.postimg.cc/02T18cQ1/Chat-GPT-Image-16-de-jul-de-2026-17-54-49.png" 
                alt="Encantos de Oyá Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="border-l border-brand-gold/20 pl-4 py-1">
              <h1 className="font-serif text-xl tracking-wide text-brand-dark group-hover:text-brand-red transition-colors font-medium">
                Encantos de Oyá
              </h1>
              <p className="text-[8px] uppercase tracking-[0.25em] text-brand-gold font-semibold">
                Encantos que transformam
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`font-sans text-[10px] tracking-[0.2em] uppercase transition-all relative py-2.5 ${
                  activePage === item.value 
                    ? "text-brand-red font-bold" 
                    : "text-brand-dark/70 hover:text-brand-red"
                }`}
              >
                {item.label}
                {activePage === item.value && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-red" />
                )}
              </button>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            
            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-brand-dark hover:text-brand-red transition-colors focus:outline-none"
              aria-label="Carrinho de compras"
              id="header-cart-btn"
            >
              <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-beige animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Profile Icon */}
            {isAdminLoggedIn ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onNavigate("admin")}
                  className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 text-xs text-brand-gold hover:bg-brand-gold/20 transition-all font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Painel Admin</span>
                </button>
                <button
                  onClick={onAdminLogout}
                  className="text-xs text-brand-red/80 hover:text-brand-red underline py-1 px-2"
                >
                  Sair
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="p-2 text-brand-dark hover:text-brand-red transition-colors focus:outline-none"
                aria-label="Login Administrador"
              >
                <User className="w-6 h-6 stroke-[1.5]" />
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-brand-dark hover:text-brand-red transition-colors focus:outline-none"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-beige border-b border-brand-gold/15 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => {
                onNavigate(item.value);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2 px-3 rounded-lg text-sm transition-all ${
                activePage === item.value 
                  ? "bg-brand-red/10 text-brand-red font-semibold" 
                  : "text-brand-dark/80 hover:bg-brand-gold/5"
              }`}
            >
              {item.label}
            </button>
          ))}
          {isAdminLoggedIn && (
            <button
              onClick={() => {
                onNavigate("admin");
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 w-full text-left py-2 px-3 rounded-lg text-sm bg-brand-gold/10 text-brand-gold font-semibold"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Painel do Administrador</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
