import React from "react";
import { Wind, Flame, Sun, Sparkles } from "lucide-react";
import { StoreSettings } from "../types";

interface HistoryOyaProps {
  settings: StoreSettings;
}

export default function HistoryOya({ settings }: HistoryOyaProps) {
  return (
    <div className="font-sans text-xs text-brand-dark space-y-12 py-16 bg-transparent">
      
      {/* Title block */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 bg-brand-red/5 border border-brand-red/20 text-brand-red font-bold uppercase tracking-[0.2em] text-[9px]">
          <Wind className="w-3 h-3 animate-pulse" />
          <span>Iansã / Oyá</span>
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-brand-dark">
          A Força Transformadora de <span className="text-luxury-gold font-normal">Oyá</span>
        </h2>
        <div className="editorial-divider max-w-xs mx-auto mt-4" />
      </div>

      {/* Narrative grid (Editorial style) */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* Left Col: Explanation and History Text */}
        <div className="space-y-6">
          <p className="text-sm text-brand-dark/85 leading-relaxed font-sans font-light text-justify">
            {settings.historyText || "Oyá, também conhecida como Iansã, é a senhora dos ventos, das tempestades e dos raios. Ela representa a força transformadora da natureza, a determinação, a paixão e a coragem inabalável. Inspirados por sua garra e pelo vento que varre as negatividades e traz a renovação, criamos a Encantos de Oyá. Sob a inspiração divina desse orixá guerreiro, buscamos oferecer encantamentos em forma de produtos, transformando vidas e lares com energy positiva, beleza e espiritualidade. Somos guiados pelo sopro de Oyá, que nos impulsiona a propagar a cultura e a fé afro-brasileira com orgulho, brilho e excelência."}
          </p>

          <div className="border-l-2 border-brand-red pl-6 pr-4 py-4 bg-brand-red/5 font-serif italic text-brand-red text-xs relative leading-relaxed">
            <span className="absolute top-2 left-2 text-3xl font-serif leading-none">“</span>
            <p className="pl-3">
              "Oyá é a dona do mundo, é o vento forte que espalha as folhas sagradas, afasta os eguns e abre os caminhos de quem tem fé e coragem."
            </p>
          </div>
        </div>

        {/* Right Col: Attributes and Myth description */}
        <div className="space-y-6">
          <div className="card-luxury p-6 bg-white border-brand-gold/25 space-y-4">
            <h3 className="font-serif font-medium italic text-base text-brand-dark border-b border-brand-gold/15 pb-2">
              Símbolos e Atributos de Oyá
            </h3>

            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-start space-x-3.5">
                <div className="p-1.5 border border-brand-gold/20 bg-brand-gold/5 text-brand-gold shrink-0 mt-0.5">
                  <Wind className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-dark">Eruexim (O Espanta-Espíritos)</h4>
                  <p className="text-brand-dark/70 mt-1 leading-relaxed font-light">O chicote sagrado feito com crina de cavalo preta ou marrom, usado por Oyá para direcionar os ventos, governar as almas e afastar as energias negativas de nossos lares.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-1.5 border border-brand-red/20 bg-brand-red/5 text-brand-red shrink-0 mt-0.5">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-dark">O Raio e o Fogo</h4>
                  <p className="text-brand-dark/70 mt-1 leading-relaxed font-light">Oyá divide com Xangô o poder dos raios e do fogo. Ela traz a justiça rápida, o calor da paixão, a decisão e a coragem para enfrentar quaisquer tempestades e batalhas.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-1.5 border border-brand-gold/20 bg-brand-gold/5 text-brand-gold shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-dark">A Borboleta de Ouro</h4>
                  <p className="text-brand-dark/70 mt-1 leading-relaxed font-light">Representando a leveza do vento, a beleza espiritual e a metamorfose que transforma as dores em glórias douradas. Símbolo do renascimento e da beleza divina de Oyá.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
