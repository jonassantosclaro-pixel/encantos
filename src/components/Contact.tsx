import React from "react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { StoreSettings } from "../types";

interface ContactProps {
  settings: StoreSettings;
}

export default function Contact({ settings }: ContactProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [isSent, setIsSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Simulate sending message
    setIsSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");

    setTimeout(() => {
      setIsSent(false);
    }, 5000);
  };

  const getWhatsAppDirectLink = () => {
    const text = `Olá, Encantos de Oyá! Gostaria de tirar uma dúvida sobre seus produtos de axé.`;
    return `https://wa.me/55${settings.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="font-sans text-xs text-brand-dark space-y-12 py-16">
      
      {/* Title */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 bg-brand-gold/10 border border-brand-gold/25 text-brand-gold font-bold uppercase tracking-[0.2em] text-[9px]">
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Fale Com Oyá</span>
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-brand-dark">
          Contato & Localização
        </h2>
        <div className="editorial-divider max-w-xs mx-auto mt-4" />
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Contact Info Col (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="card-luxury p-6 bg-white border-brand-gold/25 space-y-6 text-left">
            <div>
              <h3 className="font-serif font-medium text-base text-brand-dark">Canais de Contato</h3>
              <p className="text-[11px] text-brand-dark/60 mt-1 leading-normal font-light">Estamos prontos para atender você com toda a dedicação e carinho.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3.5">
                <div className="p-2 border border-brand-gold/30 bg-brand-gold/5 text-brand-gold shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <span className="block font-bold text-brand-dark/50 uppercase text-[8px] tracking-[0.15em]">Conversar no WhatsApp</span>
                  <a 
                    href={getWhatsAppDirectLink()} 
                    target="_blank" 
                    rel="noreferrer"
                    className="font-serif italic text-brand-dark hover:text-brand-red text-sm transition-all"
                  >
                    (11) 91496-6291
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 border border-brand-red/30 bg-brand-red/5 text-brand-red shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <span className="block font-bold text-brand-dark/50 uppercase text-[8px] tracking-[0.15em]">E-mail Comercial</span>
                  <a 
                    href={`mailto:${settings.email}`} 
                    className="font-serif italic text-brand-dark hover:text-brand-red text-sm transition-all break-all"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 border border-brand-gold/20 bg-brand-beige text-brand-gold shrink-0">
                  <MapPin className="w-4 h-4 text-brand-gold" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <span className="block font-bold text-brand-dark/50 uppercase text-[8px] tracking-[0.15em]">Envios & Sede</span>
                  <p className="font-serif italic text-brand-dark text-sm">
                    São Paulo - SP
                  </p>
                  <p className="text-[11px] text-brand-dark/60 leading-relaxed font-light mt-1">
                    Enviamos para todo o território nacional via Correios e Transportadoras.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Button for Whatsapp */}
            <div className="pt-4 border-t border-brand-gold/15">
              <a
                href={getWhatsAppDirectLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-brand-red hover:bg-brand-dark text-brand-beige border border-brand-red hover:border-brand-dark font-semibold text-xs tracking-[0.15em] uppercase transition-all duration-300 text-center flex items-center justify-center space-x-2 rounded-md"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form Col (7 cols) */}
        <div className="md:col-span-7">
          <div className="card-luxury p-6 sm:p-8 bg-white border-brand-gold/25 text-left">
            
            <div className="mb-6">
              <h3 className="font-serif font-medium text-lg text-brand-dark">Envie uma Mensagem</h3>
              <p className="text-[11px] text-brand-dark/60 mt-1 font-light">Preencha o formulário e responderemos sua dúvida em até 24 horas.</p>
            </div>

            {isSent && (
              <div className="p-4 border border-emerald-200 bg-emerald-50 text-emerald-800 mb-4 font-semibold text-xs animate-fadeIn flex items-center space-x-2">
                <span>✓</span>
                <span>Mensagem enviada com sucesso! Em breve retornaremos o contato.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[9px] uppercase tracking-wider text-brand-dark/70 mb-1">Seu Nome *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Pedro de Souza"
                    className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/20 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all duration-300 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[9px] uppercase tracking-wider text-brand-dark/70 mb-1">Seu E-mail *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: pedro@email.com"
                    className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/20 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all duration-300 rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[9px] uppercase tracking-wider text-brand-dark/70 mb-1">Assunto</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex: Dúvida sobre Guia de Proteção"
                  className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/20 text-xs focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all duration-300 rounded-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-[9px] uppercase tracking-wider text-brand-dark/70 mb-1">Mensagem *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escreva sua dúvida, comentário ou elogio..."
                  className="w-full px-4 py-2.5 border border-brand-gold/30 focus:border-brand-red bg-brand-beige/20 text-xs leading-relaxed font-sans focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all duration-300 rounded-sm"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 bg-brand-red hover:bg-brand-dark text-brand-beige border border-brand-red hover:border-brand-dark font-semibold text-xs tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center space-x-2 rounded-md hover:shadow-[0_4px_12px_rgba(139,30,30,0.15)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Mensagem</span>
                </button>
              </div>
            </form>

          </div>
        </div>

      </div>

    </div>
  );
}
