import React from 'react';

interface PhoenixLogoProps {
  className?: string;
  wordmarkClass?: string;
  darkText?: boolean;
  compact?: boolean;
}

export const PhoenixLogo: React.FC<PhoenixLogoProps> = ({
  className = '',
  wordmarkClass = '',
  darkText = true,
  compact = false,
}) => {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <span className={`flex flex-col leading-none ${wordmarkClass}`}>
        <span
          className={`font-display-text text-[22px] sm:text-[24px] font-light tracking-[-0.04em] ${
            darkText ? 'text-[#0F172A]' : 'text-white'
          }`}
        >
          Phoenix
        </span>
        {!compact && (
          <span
            className={`text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.18em] mt-1 ${
              darkText ? 'text-[#C2410C]' : 'text-[#FCD34D]'
            }`}
          >
            Education Consultancy
          </span>
        )}
      </span>
    </span>
  );
};
