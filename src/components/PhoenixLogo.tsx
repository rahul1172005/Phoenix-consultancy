import React from 'react';

interface PhoenixLogoProps {
  className?: string;
  variant?: 'horizontal' | 'stacked' | 'emblem';
  darkText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const PhoenixLogo: React.FC<PhoenixLogoProps> = ({
  className = '',
  variant = 'horizontal',
  darkText = true,
  size = 'md',
}) => {
  if (variant === 'stacked') {
    const heightClass = size === 'lg' ? 'h-32 sm:h-36' : size === 'sm' ? 'h-16' : 'h-24 sm:h-28';
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/images/phoenix-logo.png"
          alt="Phoenix Education Consultancy"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>
    );
  }

  if (variant === 'emblem') {
    const heightClass = size === 'lg' ? 'h-16' : size === 'sm' ? 'h-9' : 'h-12';
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/images/phoenix-emblem.png"
          alt="Phoenix Education Consultancy emblem"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>
    );
  }

  // Default: sleek horizontal lockup using the user's golden phoenix emblem + wordmark
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <img
        src="/images/phoenix-emblem.png"
        alt="Phoenix Education Consultancy"
        className={`${size === 'sm' ? 'h-9' : 'h-11 sm:h-12'} w-auto object-contain shrink-0`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display-text text-[20px] sm:text-[23px] font-light tracking-[0.04em] uppercase ${
            darkText ? 'text-[#0F172A]' : 'text-white'
          }`}
        >
          Phoenix
        </span>
        <span
          className={`text-[8.5px] sm:text-[9.5px] font-medium uppercase tracking-[0.16em] mt-1 whitespace-nowrap ${
            darkText ? 'text-[#9A3412]' : 'text-[#FCD34D]'
          }`}
        >
          Education Consultancy
        </span>
      </span>
    </span>
  );
};
