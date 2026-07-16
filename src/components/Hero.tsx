import React from "react";
import { ChevronRight, Wind } from "lucide-react";
const logoImg = "https://i.postimg.cc/02T18cQ1/Chat-GPT-Image-16-de-jul-de-2026-17-54-49.png";

interface HeroProps {
  onExplore: () => void;
  onNavigate: (page: string) => void;
}

export default function Hero({ onExplore, onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-beige py-16 lg:py-24 border-b border-brand-gold/20">
      {/* Decorative subtle editorial shapes */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero text content (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-gold/10 border border-brand-gold/25 text-brand-gold text-[10px] font-semibold uppercase tracking-[0.2em]">
              <Wind className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
              <span>A Força Sagrada dos Ventos</span>
            </div>

            <div className="border-l-2 border-brand-gold/40 pl-0 lg:pl-6 text-center lg:text-left space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-dark leading-[1.1] tracking-tight">
                Encantos que <span className="text-luxury-gold italic font-normal">transformam</span> e protegem sua caminhada.
              </h1>
              <p className="font-sans text-sm sm:text-base text-brand-dark/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light font-sans">
                Explore uma seleção exclusiva e luxuosa de artigos religiosos de matriz africana, guias consagradas de axé, esculturas raras, turbantes e moda afro real. Peças criadas com devoção profunda para trazer paz, força e espiritualidade ao seu lar.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExplore}
                className="btn-luxury-shimmer"
                id="hero-explore-btn"
              >
                Explorar Vitrine
              </button>
              
              <button
                onClick={() => onNavigate("history")}
                className="btn-editorial"
              >
                História de Oyá
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-brand-gold/20 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block font-serif text-2xl lg:text-3xl font-medium text-brand-red">100%</span>
                <span className="text-[9px] uppercase tracking-[0.15em] text-brand-dark/60 font-semibold font-sans">Consagrado com Axé</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-serif text-2xl lg:text-3xl font-medium text-brand-red">Fios Nobres</span>
                <span className="text-[9px] uppercase tracking-[0.15em] text-brand-dark/60 font-semibold font-sans">Seda & Ouro</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-serif text-2xl lg:text-3xl font-medium text-brand-red">Brasil</span>
                <span className="text-[9px] uppercase tracking-[0.15em] text-brand-dark/60 font-semibold font-sans">Envio Seguro</span>
              </div>
            </div>

          </div>

          {/* Hero Image illustration (5 cols on desktop) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] border border-brand-gold/30 p-2 rounded-[120px] bg-brand-beige/50">
              <div className="w-full h-full bg-brand-brown rounded-[110px] flex items-center justify-center overflow-hidden relative border border-brand-gold/25">
                <img
                  src={logoImg}
                  alt="Logo Encantos de Oyá"
                  className="w-full h-full object-cover object-center bg-brand-beige"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating elegant callout */}
              <div className="absolute -bottom-4 -left-4 bg-brand-beige border border-brand-gold/30 p-4 text-brand-dark shadow-sm max-w-[190px] text-center">
                <p className="font-serif italic text-brand-red text-xs">"Eparrey Oyá!"</p>
                <p className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mt-1">Sopro de Axé</p>
                <p className="text-[10px] text-brand-dark/70 leading-relaxed font-sans mt-1">
                  Ventos que guiam, protegem e iluminam.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
