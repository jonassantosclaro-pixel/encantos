import React, { useEffect, useRef, useState } from "react";
import { Wind, ShieldCheck, Sparkles, Volume2, VolumeX } from "lucide-react";

interface SplashIntroProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
  life: number;
  maxLife: number;
  amplitude: number;
  frequency: number;
  phase: number;
}

export default function SplashIntro({ onComplete }: SplashIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState(6);
  const [isFading, setIsFading] = useState(false);
  
  // Custom spiritual message rotating or appearing
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quotes = [
    "Sopro de Axé e Proteção",
    "A força dos ventos de Iansã",
    "Artigos Sagrados Feitos com Fé",
    "Eparrei Oyá!"
  ];

  // Rotate quotes during the 6 seconds
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 1800);
    return () => clearInterval(quoteInterval);
  }, []);

  // Lock scroll during splash screen
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle || "unset";
    };
  }, []);

  // Timer Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          triggerFadeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const triggerFadeOut = () => {
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 800); // 800ms match transition duration
  };

  // Canvas Wind & Spark Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    const particles: Particle[] = [];
    const maxParticles = isMobile ? 35 : isTablet ? 70 : 120;

    // Create a single particle
    const createParticle = (isInitial = false): Particle => {
      const life = isInitial ? Math.random() * 100 : 0;
      const maxLife = 100 + Math.random() * 80;
      
      // Determine color palette: pure gold, amber, flame red, divine white
      const colors = [
        "rgba(212, 175, 55, ",  // Gold
        "rgba(232, 198, 112, ", // Light Gold
        "rgba(139, 30, 30, ",   // Brand Red
        "rgba(248, 241, 233, ", // Beige/White
        "rgba(217, 119, 6, ",   // Amber
      ];
      const colorBase = colors[Math.floor(Math.random() * colors.length)];

      return {
        // Start from left side/bottom for wind gust feel, or random if initial
        x: isInitial ? Math.random() * width : -20,
        y: Math.random() * height,
        size: 1 + Math.random() * 3.5,
        speedX: 2 + Math.random() * 4, // Wind moves left to right
        speedY: (Math.random() - 0.5) * 2, // Slight vertical drift
        color: colorBase,
        opacity: Math.random() * 0.7 + 0.3,
        life,
        maxLife,
        amplitude: 10 + Math.random() * 30, // Wave flow
        frequency: 0.005 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
      };
    };

    // Pre-populate particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    // Sacred Wind Gust Lines
    interface WindLine {
      points: { x: number; y: number }[];
      speed: number;
      opacity: number;
      width: number;
      color: string;
    }
    const windLines: WindLine[] = [];
    const maxWindLines = isMobile ? 2 : isTablet ? 4 : 6;

    const createWindLine = (): WindLine => {
      const startY = Math.random() * height;
      const points = [];
      const segmentCount = 8;
      const segmentWidth = width / segmentCount;
      
      for (let i = 0; i <= segmentCount; i++) {
        points.push({
          x: i * segmentWidth + (Math.random() - 0.5) * 50,
          y: startY + Math.sin(i * 0.8) * 40 + (Math.random() - 0.5) * 20,
        });
      }

      return {
        points,
        speed: 3 + Math.random() * 4,
        opacity: 0.1 + Math.random() * 0.25,
        width: 1 + Math.random() * 2,
        color: Math.random() > 0.4 ? "rgba(212, 175, 55, " : "rgba(139, 30, 30, ",
      };
    };

    for (let i = 0; i < maxWindLines; i++) {
      windLines.push(createWindLine());
    }

    // Draw Loop
    const draw = () => {
      // Clear with dark atmospheric background gradient matching Oyá theme
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, "#2c0909"); // Deep red/burgundy
      bgGrad.addColorStop(0.5, "#140404"); // Ultra deep reddish-black
      bgGrad.addColorStop(1, "#080202"); // Pure absolute black
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw wind lines
      windLines.forEach((line) => {
        ctx.beginPath();
        ctx.strokeStyle = `${line.color}${line.opacity})`;
        ctx.lineWidth = line.width;
        
        // Dynamic wave movement
        ctx.moveTo(line.points[0].x, line.points[0].y);
        for (let i = 1; i < line.points.length; i++) {
          const pt = line.points[i];
          // shift point rightwards with time
          pt.x += line.speed;
          // wave drift
          pt.y += Math.sin(pt.x * 0.004) * 0.3;
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        // If line moved off screen, recreate it
        if (line.points[0].x > width) {
          Object.assign(line, createWindLine());
          line.points.forEach((p) => (p.x -= width)); // offset to start on left
        }
      });

      // Draw and update particles
      particles.forEach((p, index) => {
        p.life++;
        // Apply sinusoidal wind wave movement
        p.x += p.speedX;
        p.y += p.speedY + Math.sin(p.x * p.frequency + p.phase) * 0.4;
        
        const agePercent = p.life / p.maxLife;
        const currentOpacity = p.opacity * Math.sin(agePercent * Math.PI);

        // Draw particle
        ctx.beginPath();
        // Fire particles glow
        const radGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        radGrad.addColorStop(0, `${p.color}${currentOpacity})`);
        radGrad.addColorStop(1, `${p.color}0)`);
        ctx.fillStyle = radGrad;
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // If particle died or off screen, reset
        if (p.life >= p.maxLife || p.x > width + 20) {
          particles[index] = createParticle();
        }
      });

      // Sacred rays of golden light emanating from center
      const timeFactor = Date.now() * 0.0005;
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.strokeStyle = "rgba(212, 175, 55, 0.02)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8 + timeFactor * (i % 2 === 0 ? 1 : -1) * 0.1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * (width * 0.4), Math.sin(angle) * (width * 0.4));
        ctx.stroke();
      }
      ctx.restore();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="splash-intro"
      className={`fixed inset-0 z-100 flex flex-col items-center justify-between py-12 px-6 overflow-hidden transition-all duration-1000 select-none ${
        isFading ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Background Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Decorative Top Sacred Geometry Borders */}
      <div className="relative z-10 w-full max-w-lg flex flex-col items-center opacity-75">
        <div className="flex items-center space-x-4 w-full">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-brand-gold flex-grow" />
          <Wind className="w-5 h-5 text-brand-gold animate-pulse shrink-0" />
          <div className="h-[1px] bg-gradient-to-l from-transparent via-brand-gold/30 to-brand-gold flex-grow" />
        </div>
        <p className="text-[10px] font-mono tracking-[0.3em] text-brand-gold/80 uppercase mt-2 text-center">
          Encantos de Oyá • Portal do Axé
        </p>
      </div>

      {/* Center Cinematic Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-xl px-4 flex-grow my-auto">
        {/* Glowing aura background behind the logo */}
        <div className="absolute w-96 h-96 bg-brand-gold/20 rounded-full blur-3xl animate-[pulse-subtle_4s_infinite_ease-in-out] -z-10" />
        <div className="absolute w-80 h-80 bg-brand-red/15 rounded-full blur-2xl animate-[pulse-subtle_3s_infinite_ease-in-out_delay-150] -z-10" />

        {/* Brand Logo - Bigger, free of circular bounds, with powerful glowing drop-shadow effects */}
        <div className="relative mb-10 transition-transform duration-700 hover:scale-105 flex items-center justify-center">
          
          {/* Majestic golden sacred geometry/halo background that rotates slowly */}
          <div className="absolute w-72 h-72 md:w-96 md:h-96 border border-dashed border-brand-gold/30 rounded-full animate-[rotate-slow_20s_linear_infinite]" />
          <div className="absolute w-64 h-64 md:w-80 md:h-80 border-2 border-dotted border-brand-gold/15 rounded-full animate-[rotate-reverse_25s_linear_infinite]" />
          
          {/* Outward pointing golden ray triangles forming an ethereal mandala star */}
          <div className="absolute w-80 h-80 md:w-[400px] md:h-[400px] opacity-15 pointer-events-none select-none">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-[rotate-slow_40s_linear_infinite]">
              <polygon points="50,5 90,85 10,85" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5" />
              <polygon points="50,95 90,15 10,15" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5" />
              <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#8b1e1e" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Actual Free-Floating Logo with custom filters */}
          <div className="w-56 h-56 md:w-76 md:h-76 relative z-10 animate-float">
            <img
              src="https://i.postimg.cc/02T18cQ1/Chat-GPT-Image-16-de-jul-de-2026-17-54-49.png"
              alt="Encantos de Oyá Logo"
              className="w-full h-full object-contain filter-drop-glow"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Enhanced sparkle particles */}
          <div className="absolute -top-6 -right-6 text-brand-gold animate-[bounce_3s_infinite] delay-100">
            <Sparkles className="w-7 h-7 filter drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
          </div>
          <div className="absolute -bottom-4 -left-6 text-brand-gold animate-[pulse_2s_infinite] delay-500">
            <Sparkles className="w-6 h-6 filter drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
          </div>
          <div className="absolute top-1/2 -left-12 text-brand-gold animate-[bounce_4s_infinite] delay-300">
            <Sparkles className="w-4 h-4 opacity-70" />
          </div>
          <div className="absolute top-1/3 -right-12 text-brand-gold animate-[pulse_3s_infinite] delay-700">
            <Sparkles className="w-5 h-5 opacity-80" />
          </div>
        </div>

        {/* Sacred Branding Title Typography */}
        <div className="space-y-4">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.1em] text-white font-normal drop-shadow-md">
            Encantos de Oyá
          </h1>
          
          <div className="editorial-divider max-w-xs mx-auto my-3" />
          
          {/* Spiritual quotes or values rotating gracefully */}
          <div className="h-6 flex items-center justify-center">
            <p className="text-xs md:text-sm font-sans font-light tracking-widest text-brand-gold-light uppercase transition-all duration-500 animate-fadeIn">
              {quotes[quoteIndex]}
            </p>
          </div>
        </div>
      </div>

      {/* Footer controls: Time display & Skip option */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center space-y-6">
        
        {/* Countdown Ring representing temporal cycle */}
        <div className="flex flex-col items-center space-y-2">
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* SVG Countdown circle */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-white/10"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-brand-gold transition-all duration-1000"
                strokeWidth="2.5"
                fill="none"
                strokeDasharray="125.6"
                strokeDashoffset={125.6 - (125.6 * timeLeft) / 6}
                strokeLinecap="round"
              />
            </svg>
            <span className="font-mono text-xs text-white/90 font-medium">{timeLeft}s</span>
          </div>
          <span className="text-[9px] font-sans tracking-[0.2em] text-white/45 uppercase">
            Aguardando abertura dos portais
          </span>
        </div>

        {/* Skip button with luxury branding */}
        <button
          onClick={triggerFadeOut}
          className="group relative px-6 py-2.5 border border-brand-gold/30 hover:border-brand-gold bg-black/30 hover:bg-black/50 text-brand-gold hover:text-white text-[10px] font-sans font-semibold uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center space-x-1">
            <span>Pular Introdução</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </span>
          <div className="absolute inset-0 bg-brand-gold/5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
        </button>
      </div>

      {/* Inline custom animations styled specifically for extreme visual feedback */}
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        #splash-intro {
          background: #080202;
        }
        .animate-fadeIn {
          animation: fIn 0.8s ease-out forwards;
        }
        @keyframes fIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .filter-drop-glow {
          filter: drop-shadow(0 0 15px rgba(212, 175, 55, 0.5)) drop-shadow(0 0 35px rgba(139, 30, 30, 0.3));
          animation: drop-glow-pulse 4s infinite ease-in-out;
        }
        @keyframes drop-glow-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 12px rgba(212, 175, 55, 0.45)) drop-shadow(0 0 25px rgba(139, 30, 30, 0.2));
          }
          50% {
            filter: drop-shadow(0 0 32px rgba(212, 175, 55, 0.9)) drop-shadow(0 0 55px rgba(139, 30, 30, 0.65));
          }
        }
        .animate-float {
          animation: float-logo 5s infinite ease-in-out;
        }
        @keyframes float-logo {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(1deg);
          }
        }
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes rotate-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulse-subtle {
          0%, 100% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
