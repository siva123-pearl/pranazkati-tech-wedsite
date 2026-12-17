import React from 'react';

interface BrandMarkProps {
  compact?: boolean;
  fullLockup?: boolean;
}

export const PranaZaktiEmblem: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`shrink-0 ${className}`.trim()}
  >
    <defs>
      <linearGradient id="pzLotusGrad" x1="20" y1="8" x2="100" y2="112" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB923C" />
        <stop offset="50%" stopColor="#EA580C" />
        <stop offset="100%" stopColor="#DC2626" />
      </linearGradient>
    </defs>

    {/* 10-petal lotus sunburst mandala ring */}
    <g stroke="url(#pzLotusGrad)" strokeWidth="2.4" fill="url(#pzLotusGrad)" fillOpacity="0.16" strokeLinejoin="round">
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(36 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(72 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(108 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(144 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(180 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(216 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(252 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(288 60 60)" />
      <path d="M60 6 C66 15, 70 20, 66 26 L54 26 C50 20, 54 15, 60 6 Z" transform="rotate(324 60 60)" />
    </g>

    {/* Inner mandala ring */}
    <circle cx="60" cy="60" r="34" fill="#0C1326" stroke="url(#pzLotusGrad)" strokeWidth="2.8" />

    {/* Inverted triangle frame */}
    <path d="M36 44 H84 L60 87 Z" stroke="url(#pzLotusGrad)" strokeWidth="2.4" strokeLinejoin="round" fill="none" />

    {/* Central Prana energy figure */}
    <circle cx="59" cy="39" r="4.2" fill="url(#pzLotusGrad)" />
    <path
      d="M46 47 C54 45, 63 45, 74 47 C67 52, 62 56, 63 63 C64 70, 57 74, 57 81 C54 74, 53 66, 56 59 C57 54, 53 50, 46 47 Z"
      fill="url(#pzLotusGrad)"
    />

    {/* Floating digital pixels */}
    <rect x="44" y="34" width="3.5" height="3.5" rx="0.6" fill="#FB923C" />
    <rect x="49" y="36" width="2.8" height="2.8" rx="0.5" fill="#94A3B8" />
    <rect x="69" y="34" width="3.2" height="3.2" rx="0.6" fill="#FB923C" />
    <rect x="73" y="37" width="3.5" height="3.5" rx="0.6" fill="#94A3B8" />

    {/* Left tilted smartphone icon */}
    <g transform="rotate(-12 37 64)">
      <rect x="31" y="54" width="12" height="20" rx="2.2" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.5" />
      <path d="M35 67 C36 63, 39 62, 39 59 C38 62, 36 64, 35 67 Z" fill="#FB923C" />
    </g>

    {/* Right AI brain & neural circuit */}
    <path
      d="M78 55 C74 55, 72 58, 72 62 C72 67, 74 71, 78 71 V55 Z"
      fill="#334155"
      stroke="#CBD5E1"
      strokeWidth="1.3"
    />
    <g stroke="#FB923C" strokeWidth="1.3" strokeLinecap="round">
      <line x1="79" y1="58" x2="86" y2="56" />
      <line x1="79" y1="62" x2="88" y2="62" />
      <line x1="79" y1="66" x2="86" y2="69" />
      <circle cx="87" cy="56" r="1.4" fill="#FB923C" />
      <circle cx="89" cy="62" r="1.4" fill="#FB923C" />
      <circle cx="87" cy="69" r="1.4" fill="#FB923C" />
    </g>
  </svg>
);

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false, fullLockup = false }) => {
  if (fullLockup) {
    return (
      <div className="inline-flex flex-col items-start gap-2.5 select-none">
        <div className="inline-flex items-center gap-4">
          <PranaZaktiEmblem size={64} className="w-14 h-14 sm:w-16 sm:h-16" />
          <div>
            <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-none">
              <span className="text-[#F8FAFC]">Prana</span>
              <span className="text-[#F97316]">zakti</span>
              <sup className="text-xs font-semibold text-slate-400 ml-0.5">TM</sup>
            </div>
            <div className="font-display text-xs sm:text-sm font-semibold tracking-[0.34em] text-slate-200 mt-1.5">
              TECHNOLOGY
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 w-full">
          <span className="h-px flex-1 bg-[#EA580C]/70" aria-hidden="true" />
          <span className="text-[11px] tracking-[0.18em] text-slate-300 font-medium whitespace-nowrap">
            POWERING A BRIGHTER TOMORROW
          </span>
          <span className="h-px flex-1 bg-[#EA580C]/70" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <PranaZaktiEmblem size={48} className="w-11 h-11 sm:w-12 sm:h-12" />
      <span className="font-display text-lg sm:text-xl xl:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0">
        <span className="text-[#F8FAFC]">Prana</span>
        <span className="text-[#F97316]">zakti</span>
        {!compact && <span className="text-[#F8FAFC] font-semibold ml-1.5">Technology</span>}
      </span>
    </span>
  );
};
