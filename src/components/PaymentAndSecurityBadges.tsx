import React from "react";

// Crisp real vector SVGs for all requested payment methods and security seals

export function MastercardLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#1A1A1A" />
      <circle cx="38" cy="30" r="18" fill="#EB001B" />
      <circle cx="62" cy="30" r="18" fill="#F79E1B" />
      <path d="M50 16.2A17.9 17.9 0 0157.8 30 17.9 17.9 0 0150 43.8 17.9 17.9 0 0142.2 30 17.9 17.9 0 0150 16.2z" fill="#FF5F00" />
      <text x="50" y="53" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.5">mastercard</text>
    </svg>
  );
}

export function VisaLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#1A1F71" />
      <path d="M38.5 40L33 20H26L18.5 35.5L16.2 21.5C15.8 20.2 14.7 19.5 13.5 19.5H2L1.8 20.3C5 21.1 9.8 22.8 13.2 24.8L19.8 40H26.5L38.5 40ZM48.2 20.5C45.2 20.5 42.8 21.8 42.8 23.8C42.8 28.2 49 28.5 49 31C49 32.2 47.5 33.2 45.2 33.2C42.2 33.2 39.5 32 38 31.2L36.8 36.8C38.5 37.8 41.8 38.8 45.2 38.8C52 38.8 55.8 35.2 55.8 30.5C55.8 24.2 47.8 23.8 47.8 21.8C47.8 21 49 20.2 51.2 20.2C53.5 20.2 56 21 57.2 21.8L58.5 16.2C56.8 15.5 53.8 14.8 50.2 14.8L48.2 20.5ZM71 20H65.8C64.2 20 63 20.8 62.5 22.2L53.5 40H60.2L61.5 36.2H69.8L70.5 40H76.2L71 20ZM63.2 31.5L66.5 22.2L68.5 31.5H63.2ZM88.2 20L82.8 40H76.2L81.5 20H88.2Z" fill="#FFFFFF" />
      <path d="M18.5 35.5L16.2 21.5C15.8 20.2 14.7 19.5 13.5 19.5H2L1.8 20.3C5 21.1 9.8 22.8 13.2 24.8" fill="#FAA61A" />
    </svg>
  );
}

export function AmexLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#006FCF" />
      <rect x="8" y="8" width="84" height="44" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2" />
      <text x="50" y="28" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" textAnchor="middle" letterSpacing="1">AMERICAN</text>
      <text x="50" y="42" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" textAnchor="middle" letterSpacing="1">EXPRESS</text>
    </svg>
  );
}

export function DinersLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#004A97" />
      <circle cx="38" cy="30" r="16" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
      <circle cx="62" cy="30" r="16" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
      <line x1="50" y1="14" x2="50" y2="46" stroke="#004A97" strokeWidth="6" />
      <line x1="50" y1="14" x2="50" y2="46" stroke="#FFFFFF" strokeWidth="2.5" />
      <text x="50" y="54" fontSize="7" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.5">Diners Club</text>
    </svg>
  );
}

export function HipercardLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#B31317" />
      <text x="50" y="36" fontSize="15" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fill="#FFFFFF" textAnchor="middle" letterSpacing="-0.5">Hipercard</text>
    </svg>
  );
}

export function HiperLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#2D2D2D" />
      <text x="50" y="38" fontSize="20" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fill="#E31837" textAnchor="middle">Hiper</text>
    </svg>
  );
}

export function EloLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#000000" />
      <g transform="translate(18, 12)">
        <circle cx="16" cy="18" r="10" fill="none" stroke="#FF0000" strokeWidth="4" />
        <circle cx="30" cy="18" r="10" fill="none" stroke="#FFCC00" strokeWidth="4" />
        <circle cx="44" cy="18" r="10" fill="none" stroke="#0099FF" strokeWidth="4" />
        <text x="32" y="38" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" textAnchor="middle">elo</text>
      </g>
    </svg>
  );
}

export function PixLogo({ className = "h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="60" rx="6" fill="#32BCAD" />
      <g transform="translate(18, 12)">
        <path d="M18.8 8.4L24.4 2.8C25.2 2 26.5 2 27.3 2.8L32.9 8.4C33.7 9.2 33.7 10.5 32.9 11.3L27.3 16.9C26.5 17.7 25.2 17.7 24.4 16.9L18.8 11.3C18 10.5 18 9.2 18.8 8.4Z" fill="#FFFFFF" />
        <path d="M2.8 18.8L8.4 13.2C9.2 12.4 10.5 12.4 11.3 13.2L16.9 18.8C17.7 19.6 17.7 20.9 16.9 21.7L11.3 27.3C10.5 28.1 9.2 28.1 8.4 27.3L2.8 21.7C2 20.9 2 19.6 2.8 18.8Z" fill="#FFFFFF" opacity="0.8" />
        <path d="M34.8 18.8L40.4 13.2C41.2 12.4 42.5 12.4 43.3 13.2L48.9 18.8C49.7 19.6 49.7 20.9 48.9 21.7L43.3 27.3C42.5 28.1 41.2 28.1 40.4 27.3L34.8 21.7C34 20.9 34 19.6 34.8 18.8Z" fill="#FFFFFF" opacity="0.8" />
        <path d="M18.8 29.2L24.4 23.6C25.2 22.8 26.5 22.8 27.3 23.6L32.9 29.2C33.7 30 33.7 31.3 32.9 32.1L27.3 37.7C26.5 38.5 25.2 38.5 24.4 37.7L18.8 32.1C18 31.3 18 30 18.8 29.2Z" fill="#FFFFFF" />
      </g>
      <text x="72" y="36" fontSize="15" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" textAnchor="middle">pix</text>
    </svg>
  );
}

// SECURITY BADGES REPLICATING SCREENSHOT EXACTLY

export function SiteBlindadoBadge({ className = "h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 45" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="170" height="45" rx="4" fill="#1C2024" />
      {/* Green Shield */}
      <g transform="translate(10, 8)">
        <path d="M14 2L2 7V15C2 22.5 7.1 29.4 14 31C20.9 29.4 26 22.5 26 15V7L14 2Z" fill="#23B241" />
        <path d="M11 16L8 13L6 15L11 20L22 9L20 7L11 16Z" fill="#FFFFFF" />
      </g>
      <text x="42" y="27" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" letterSpacing="0.5">SITE BLINDADO</text>
    </svg>
  );
}

export function GoogleSafeBrowsingBadge({ className = "h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 185 45" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="185" height="45" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      <g transform="translate(12, 9)">
        {/* Google Green Shield */}
        <path d="M13 2L3 6V13C3 19.5 7.3 25.5 13 27C18.7 25.5 23 19.5 23 13V6L13 2Z" fill="#0F9D58" />
        <path d="M13 6C9.1 6 6 9.1 6 13C6 16.9 9.1 20 13 20C17.5 20 20.3 16.8 20 12.8H13V15.2H17.4C17.1 16.7 15.6 17.8 13 17.8C10.3 17.8 8.2 15.6 8.2 13C8.2 10.4 10.3 8.2 13 8.2C14.2 8.2 15.3 8.7 16.1 9.4L17.8 7.7C16.5 6.6 14.9 6 13 6Z" fill="#FFFFFF" />
      </g>
      <text x="44" y="21" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#3C4043">Google</text>
      <text x="44" y="33" fontSize="10" fontFamily="Arial, sans-serif" fontWeight="normal" fill="#5F6368">Safe Browsing</text>
    </svg>
  );
}

export function GreatPlaceToWorkBadge({ className = "h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 110 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Red Certificada Ribbon Shield */}
      <rect width="110" height="120" rx="6" fill="#E31837" />
      <path d="M0 120L55 140L110 120V110H0V120Z" fill="#B3122A" />
      <text x="12" y="24" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF">Great</text>
      <text x="12" y="38" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF">Place</text>
      <text x="12" y="52" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF">To</text>
      <text x="12" y="66" fontSize="13" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF">Work®</text>
      
      <rect x="0" y="78" width="110" height="32" fill="#0D1C38" />
      <text x="55" y="93" fontSize="10" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">Certificada</text>
      <text x="55" y="104" fontSize="7" fontFamily="Arial, sans-serif" fontWeight="normal" fill="#CBD5E1" textAnchor="middle">Nov/2024 - Nov/2025</text>
      <text x="55" y="125" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" textAnchor="middle">BRASIL</text>
    </svg>
  );
}

export function LugarIncrivelBadge({ className = "h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 110 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="110" height="140" rx="8" fill="#EE6C11" />
      <path d="M8 8H102V115L55 134L8 115V8Z" fill="#0D1C38" />
      <text x="55" y="25" fontSize="7" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.5">LU GAR</text>
      <text x="55" y="37" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="900" fill="#FFFFFF" textAnchor="middle">INCRÍVEL</text>
      <text x="55" y="47" fontSize="7" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle" letterSpacing="0.5">PARA TRABALHAR</text>

      <rect x="25" y="54" width="60" height="26" rx="3" fill="#1E293B" stroke="#EE6C11" strokeWidth="1" />
      <text x="55" y="66" fontSize="10" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">2025</text>
      <text x="55" y="75" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="900" fill="#EE6C11" textAnchor="middle">FIA</text>

      <text x="55" y="95" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">CERTIFICADO DE CLIMA</text>
      <text x="55" y="103" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">ORGANIZACIONAL</text>
    </svg>
  );
}

export default function PaymentAndSecurityBadges() {
  return (
    <div className="w-full bg-white text-brand-dark py-10 px-4 sm:px-6 lg:px-8 border-t border-brand-gold/20 shadow-inner">
      <div className="max-w-4xl mx-auto space-y-10 text-center">
        
        {/* Formas de pagamento */}
        <div className="space-y-5">
          <h3 className="font-sans text-lg sm:text-xl font-bold tracking-tight text-neutral-800">
            Formas de pagamento
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto">
            <MastercardLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <VisaLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <AmexLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <DinersLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <HipercardLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <HiperLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <EloLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
            <PixLogo className="h-8 sm:h-9 hover:scale-105 transition-transform" />
          </div>
        </div>

        {/* Compra 100% segura */}
        <div className="space-y-6 pt-4 border-t border-neutral-100">
          <h3 className="font-sans text-lg sm:text-xl font-bold tracking-tight text-neutral-800">
            Compra 100% segura
          </h3>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
            {/* Security Seals */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <SiteBlindadoBadge className="h-10 hover:scale-105 transition-transform" />
              <GoogleSafeBrowsingBadge className="h-10 hover:scale-105 transition-transform" />
            </div>

            {/* Certifications Seals */}
            <div className="flex items-center justify-center gap-4">
              <GreatPlaceToWorkBadge className="h-24 hover:scale-105 transition-transform" />
              <LugarIncrivelBadge className="h-24 hover:scale-105 transition-transform" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
