import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'monochrome';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'full',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-7',
    md: 'h-9',
    lg: 'h-12',
    xl: 'h-16',
  };

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Automotive Shield & Piston Vector Icon */}
      <div
        className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-red-700 to-slate-900 p-0.5 shadow-lg shadow-red-900/30 border border-red-500/30 ${iconSizes[size]}`}
      >
        <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle metallic reflection lines */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-red-500/10 to-transparent" />
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-4/5 h-4/5 relative z-10"
          >
            {/* Outer dynamic polygon */}
            <path
              d="M20 4L34 11V23C34 30.5 28 35.5 20 38C12 35.5 6 30.5 6 23V11L20 4Z"
              stroke="#ef4444"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Speed Slash / Wings */}
            <path
              d="M12 18L20 13L28 18L20 22L12 18Z"
              fill="#dc2626"
            />
            <path
              d="M15 23L20 20L25 23L20 26L15 23Z"
              fill="#ffffff"
            />
            {/* Bottom Glow Point */}
            <circle cx="20" cy="30" r="1.8" fill="#f59e0b" />
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      {variant === 'full' && (
        <div className="flex flex-col">
          <div className="flex items-center tracking-tight leading-none">
            <span className="font-extrabold text-white text-lg tracking-wider font-['Outfit']">
              YS
            </span>
            <span className="font-black text-red-500 text-lg tracking-wider ml-1 font-['Outfit'] drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">
              GoRides
            </span>
          </div>
          <span className="text-[9px] font-semibold tracking-[0.2em] text-slate-400 uppercase leading-tight font-['Space_Grotesk']">
            Automotive Lubricants
          </span>
        </div>
      )}
    </div>
  );
};
