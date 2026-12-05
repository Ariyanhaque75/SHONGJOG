import React from 'react';

interface LogoProps {
  variant?: 'default' | 'light' | 'compact';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'default', showTagline = false }) => {
  const isLight = variant === 'light';
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-[#16A36A] flex items-center justify-center shadow-sm shrink-0">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5 12C5 8.134 8.134 5 12 5H17.5C18.3284 5 19 5.67157 19 6.5C19 7.32843 18.3284 8 17.5 8H12C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16H13.5"
            stroke="white"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M19 12C19 15.866 15.866 19 12 19H6.5C5.67157 19 5 18.3284 5 17.5C5 16.6716 5.67157 16 6.5 16H12C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8H10.5"
            stroke="#D1F2E4"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {variant !== 'compact' && (
        <div className="leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-bold tracking-tight text-lg ${
                isLight ? 'text-white' : 'text-[#17231D]'
              }`}
            >
              SHONGJOG
            </span>
            <span
              className={`font-bengali text-xs font-semibold px-1.5 py-0.5 rounded ${
                isLight
                  ? 'bg-white/15 text-[#D1F2E4]'
                  : 'bg-[#EBF8F2] text-[#104B36]'
              }`}
            >
              সংযোগ
            </span>
          </div>
          {showTagline && (
            <p
              className={`text-[11px] mt-0.5 ${
                isLight ? 'text-emerald-100/80' : 'text-[#738078]'
              }`}
            >
              Smarter Stock. Stronger Connections.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
