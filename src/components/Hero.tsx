import React, { useState, useEffect, useRef } from "react";
import { ChevronRight, ChevronLeft, Wind, Sparkles, Pause, Play } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
  onNavigate: (page: string) => void;
}

export interface BannerSlide {
  id: number;
  image: string;
  fallbackImage: string;
  category: string;
  title: string;
  highlightText: string;
  description: string;
  tagline: string;
  saudacao: string;
}

export const HERO_BANNERS: BannerSlide[] = [
  {
    id: 1,
    image: "https://iili.io/CNqy8BI.jpg",
    fallbackImage: "/imagens/banner1.jpg",
    category: "Moda Afro & Ritual Luxo",
    title: "Trajes de Baiana",
    highlightText: "Rendas & Rechilieu",
    description: "Vestidos e conjuntos femininos confeccionados em laço nobre, laise e richelieu de altíssimo padrão com ojá combinando.",
    tagline: "Eparrey Oyá!",
    saudacao: "Força & Proteção"
  },
  {
    id: 2,
    image: "https://iili.io/CNqyeXp.jpg",
    fallbackImage: "/imagens/banner2.jpg",
    category: "Linha Masculina de Axé",
    title: "Conjuntos de Ração",
    highlightText: "Linho & Filá Tradicional",
    description: "Roupas de ração masculinas com bordados verticais refinados e filá exclusivo para babalorixás, ogãs e filhos de santo.",
    tagline: "Axé e Tradição",
    saudacao: "Pureza & Respeito"
  },
  {
    id: 3,
    image: "https://iili.io/CNqyS1t.jpg",
    fallbackImage: "/imagens/banner3.jpg",
    category: "Vestuário de Orixá & Rituais",
    title: "Saias de Iemanjá",
    highlightText: "Estampas Ilustradas Sagradas",
    description: "Saia luxuosa de Iemanjá com ricas estampas marinhas, babados em renda guipir azul e acabamento dourado divino.",
    tagline: "Odoyá Yemanjá!",
    saudacao: "Soberana dos Mares"
  },
  {
    id: 4,
    image: "https://iili.io/CNqykLN.jpg",
    fallbackImage: "/imagens/banner4.jpg",
    category: "Entidades & Boiadeiros",
    title: "Kits Boiadeiro",
    highlightText: "Paramentos Xetruá & Chapéu",
    description: "Conjunto completo com calça rendada, avental e broches em estampa de couro com motivos de ferradura, berrante e chapéu.",
    tagline: "Xetruá Navizala!",
    saudacao: "Força do Sertão"
  },
  {
    id: 5,
    image: "https://iili.io/CNqyUrX.jpg",
    fallbackImage: "/imagens/banner5.jpg",
    category: "Linha Infantil & Erês",
    title: "Vestidos Infantis",
    highlightText: "Delicadeza & Renda para Erês",
    description: "Vestidos brancos puríssimos com acabamento em renda macia e lenço de cabeça para a proteção e encanto dos pequenos.",
    tagline: "Onibejada!",
    saudacao: "Alegria & Pureza"
  }
];

export default function Hero({ onExplore, onNavigate }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_BANNERS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  const currentBanner = HERO_BANNERS[currentIndex];

  return (
    <section 
      className="relative overflow-hidden bg-brand-beige py-8 sm:py-12 lg:py-16 border-b border-brand-gold/20"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Main Banner Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[500px]">
          
          {/* Banner Text Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
            
            {/* Top Category Badge */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-[10px] font-bold uppercase tracking-[0.22em] rounded-full shadow-sm">
              <Wind className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
              <span>{currentBanner.category}</span>
              <span className="text-brand-red font-serif italic text-xs ml-1">({currentBanner.saudacao})</span>
            </div>

            {/* Title with Gold Gradient Highlight */}
            <div className="border-l-2 border-brand-gold/50 pl-0 lg:pl-6 space-y-3">
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-dark leading-[1.1] tracking-tight transition-all duration-500">
                {currentBanner.title}{" "}
                <span className="text-luxury-gold italic block sm:inline font-normal mt-1 sm:mt-0">
                  {currentBanner.highlightText}
                </span>
              </h1>
              <p className="font-sans text-sm sm:text-base text-brand-dark/75 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light transition-opacity duration-300">
                {currentBanner.description}
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 pt-2">
              <button
                onClick={onExplore}
                className="btn-luxury-shimmer w-full sm:w-auto"
                id="hero-explore-btn"
              >
                Explorar Coleção
              </button>
              
              <button
                onClick={() => onNavigate("history")}
                className="btn-editorial w-full sm:w-auto flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                <span>História de Oyá</span>
              </button>
            </div>

            {/* Banner Rotator Navigation & Progress Indicator */}
            <div className="pt-6 border-t border-brand-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Slide Navigation Controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={prevSlide}
                  className="p-2.5 bg-white border border-brand-gold/30 hover:border-brand-red text-brand-dark hover:text-brand-red rounded-full transition-all duration-300 shadow-sm hover:scale-105 active:scale-95"
                  aria-label="Banner anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Indicators dots */}
                <div className="flex items-center space-x-1.5 px-2">
                  {HERO_BANNERS.map((banner, index) => (
                    <button
                      key={banner.id}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        currentIndex === index
                          ? "w-8 bg-brand-red"
                          : "w-2.5 bg-brand-gold/30 hover:bg-brand-gold"
                      }`}
                      aria-label={`Ir para banner ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextSlide}
                  className="p-2.5 bg-white border border-brand-gold/30 hover:border-brand-red text-brand-dark hover:text-brand-red rounded-full transition-all duration-300 shadow-sm hover:scale-105 active:scale-95"
                  aria-label="Próximo banner"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Play/Pause toggle */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2.5 text-brand-dark/50 hover:text-brand-red transition-colors"
                  title={isPlaying ? "Pausar rotação" : "Iniciar rotação"}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Banner Counter badge */}
              <div className="text-[11px] font-sans text-brand-dark/60 font-medium tracking-widest uppercase">
                Coleção <span className="text-brand-red font-bold font-serif text-sm">0{currentIndex + 1}</span> / 0{HERO_BANNERS.length}
              </div>

            </div>

          </div>

          {/* Banner Image Stage (5 cols) */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            
            {/* Outer Frame with Gold Border & Shadows */}
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] border-2 border-brand-gold/40 p-2.5 rounded-2xl bg-white/80 shadow-xl backdrop-blur-sm transition-all duration-500 hover:border-brand-gold">
              
              <div className="w-full h-full rounded-xl overflow-hidden relative group">
                
                {/* Rotating Images */}
                {HERO_BANNERS.map((banner, index) => (
                  <div
                    key={banner.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      currentIndex === index ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105 pointer-events-none"
                    }`}
                  >
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = banner.fallbackImage;
                      }}
                    />

                    {/* Gradient Overlay for contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent pointer-events-none" />

                    {/* Tagline floating badge */}
                    <div className="absolute top-4 right-4 bg-brand-dark/80 backdrop-blur-md border border-brand-gold/40 px-3 py-1.5 text-brand-gold text-[10px] font-bold tracking-widest uppercase rounded-sm shadow-md">
                      {banner.tagline}
                    </div>
                  </div>
                ))}

              </div>

              {/* Floating Callout Box */}
              <div className="absolute -bottom-5 -left-5 bg-white border border-brand-gold/40 p-3.5 text-brand-dark shadow-2xl rounded-lg max-w-[210px] text-left z-20">
                <div className="flex items-center space-x-1 text-brand-red font-serif italic text-xs font-bold">
                  <Sparkles className="w-3 h-3 text-brand-gold" />
                  <span>"{currentBanner.tagline}"</span>
                </div>
                <p className="text-[9px] uppercase tracking-widest text-brand-gold font-bold mt-0.5">
                  {currentBanner.category}
                </p>
                <p className="text-[10px] text-brand-dark/80 leading-snug font-sans mt-1">
                  Disponível em nossa vitrine oficial com garantia de axé.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

