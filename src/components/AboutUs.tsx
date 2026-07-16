import React from "react";
import { Wind, Heart, Shield } from "lucide-react";
const logoImg = "https://i.postimg.cc/02T18cQ1/Chat-GPT-Image-16-de-jul-de-2026-17-54-49.png";
import { StoreSettings } from "../types";

interface AboutUsProps {
  settings: StoreSettings;
}

export default function AboutUs({ settings }: AboutUsProps) {
  return (
    <div className="font-sans text-xs text-brand-dark space-y-12 py-16">
      
      {/* Title block */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 bg-brand-gold/10 border border-brand-gold/25 text-brand-gold font-bold uppercase tracking-[0.2em] text-[9px]">
          <Wind className="w-3 h-3 animate-pulse" />
          <span>Nossa Essência</span>
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-brand-dark">
          Sobre a <span className="text-luxury-gold font-normal">Encantos de Oyá</span>
        </h2>
        <div className="editorial-divider max-w-xs mx-auto mt-4" />
      </div>

      {/* Hero presentation with image (Bento Style) */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Logo brand illustration (5 cols) */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[280px] aspect-[4/5] border border-brand-gold/30 p-2 rounded-[120px] bg-brand-beige/50">
            <div className="w-full h-full bg-brand-brown rounded-[110px] flex items-center justify-center overflow-hidden relative border border-brand-gold/25">
              <img 
                src={logoImg} 
                alt="Logo Encantos de Oyá"
                className="w-full h-full object-cover object-center bg-brand-beige"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Content Column (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          <h3 className="font-serif text-2xl font-medium italic text-brand-red leading-snug">
            {settings.aboutText ? "Conectando corações ao axé e ao sagrado" : "Sua ponte para o Axé"}
          </h3>
          <p className="text-sm text-brand-dark/75 leading-relaxed font-sans font-light text-justify">
            {settings.aboutText || "A Encantos de Oyá nasceu do amor, do respeito e da profunda devoção às religiões de matriz africana, à Umbanda e ao Candomblé. Fundada com o propósito de conectar corações ao sagrado, nossa loja oferece artigos religiosos de alta qualidade, moda afro elegante, acessórios cheios de axé e itens cuidadosamente selecionados para rituais e proteção espiritual. Cada produto em nossa loja é tratado com respeito e carinho, pois sabemos que eles carregam fé, devoção e a força dos orixás e guias espirituais. Nosso compromisso é levar beleza, respeito e axé para sua caminhada espiritual."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-brand-gold/20">
            <div className="flex items-start space-x-3.5">
              <div className="p-2 border border-brand-red/30 bg-brand-red/5 text-brand-red shrink-0">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-sm text-brand-dark">Respeito e Fé</h4>
                <p className="text-[11px] text-brand-dark/65 mt-0.5 leading-relaxed font-light">Artigos tratados e embalados com profundo respeito litúrgico.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3.5">
              <div className="p-2 border border-brand-gold/30 bg-brand-gold/5 text-brand-gold shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-sm text-brand-dark">Qualidade Nobre</h4>
                <p className="text-[11px] text-brand-dark/65 mt-0.5 leading-relaxed font-light">Miçangas de vidro premium, metais que não escurecem e tecidos selecionados.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
