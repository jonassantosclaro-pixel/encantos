import React from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, Shield } from "lucide-react";
import { StoreSettings } from "../types";
import PaymentAndSecurityBadges from "./PaymentAndSecurityBadges";

interface FooterProps {
  onNavigate: (page: string) => void;
  settings: StoreSettings;
}

export default function Footer({ onNavigate, settings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-brand-beige/90 pt-16 pb-8 border-t border-brand-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-brand-gold bg-brand-gold/5 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://i.postimg.cc/02T18cQ1/Chat-GPT-Image-16-de-jul-de-2026-17-54-49.png" 
                  alt="Encantos de Oyá" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="font-serif font-medium text-lg tracking-wide text-white">
                Encantos de Oyá
              </h2>
            </div>
            <p className="text-xs text-brand-beige/70 leading-relaxed font-sans font-light">
              E-commerce de luxo especializado em artigos afro-brasileiros, Umbanda, Candomblé, moda afro e espiritualidade. Encantos que guiam, protegem e transformam seu caminhar.
            </p>
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://instagram.com/useencantosdeoya" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark hover:scale-105 transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com/useencantosdeoya" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 border border-brand-gold/30 rounded-full flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark hover:scale-105 transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h3 className="font-serif text-xs font-semibold text-brand-gold uppercase tracking-[0.15em] border-b border-brand-gold/15 pb-3 mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <button onClick={() => onNavigate("home")} className="hover:text-brand-gold transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("store")} className="hover:text-brand-gold transition-colors">
                  Produtos & Artigos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-brand-gold transition-colors">
                  Sobre Nós
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("history")} className="hover:text-brand-gold transition-colors">
                  História de Oyá
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("contact")} className="hover:text-brand-gold transition-colors">
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="font-serif text-xs font-semibold text-brand-gold uppercase tracking-[0.15em] border-b border-brand-gold/15 pb-3 mb-4">
              Fale Conosco
            </h3>
            <ul className="space-y-3 text-xs font-light">
              <li className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <a 
                  href={`https://wa.me/55${settings.whatsapp}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-brand-gold transition-colors font-sans"
                >
                  (11) 91496-6291
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <a 
                  href={`mailto:${settings.email}`} 
                  className="hover:text-brand-gold transition-colors break-all font-sans"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-brand-beige/70 leading-relaxed">
                  São Paulo - SP | Envio para todo o Brasil
                </span>
              </li>
            </ul>
          </div>

          {/* Safety & Sacred Col */}
          <div className="space-y-4">
            <h3 className="font-serif text-xs font-semibold text-brand-gold uppercase tracking-[0.15em] border-b border-brand-gold/15 pb-3 mb-4">
              Segurança e Axé
            </h3>
            <p className="text-[11px] text-brand-beige/70 leading-relaxed font-sans font-light">
              Nossa plataforma de pagamentos é integrada de forma 100% segura via PagBank, garantindo proteção total aos seus dados por criptografia SSL.
            </p>
            <div className="p-3 bg-white/5 border border-brand-gold/15 flex items-center space-x-3">
              <Shield className="w-5 h-5 text-brand-gold shrink-0" />
              <div className="text-[10px] text-brand-beige/80 font-sans">
                <span className="block font-semibold">PagBank Protegido</span>
                <span>PIX, Cartão e Boleto</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Payment Methods and Security Badges Section */}
      <div className="mt-8">
        <PaymentAndSecurityBadges />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Bottom */}
        <div className="border-t border-brand-gold/15 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-brand-beige/50">
          <p className="font-light">© {currentYear} Encantos de Oyá. Todos os direitos reservados.</p>
          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <button 
              onClick={() => onNavigate("admin")} 
              className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-[0.15em] text-brand-gold hover:text-brand-dark hover:bg-brand-gold border border-brand-gold/30 rounded-full py-2.5 px-5 transition-all duration-300 hover:shadow-[0_4px_12px_rgba(212,175,55,0.2)]"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Área do Administrador</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
