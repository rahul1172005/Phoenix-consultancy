import React from 'react';
import { Link } from 'react-router-dom';
import { COLLEGES, type College } from '../data/colleges';

interface CollegeMarqueeProps {
  compact?: boolean;
  headingPrefix?: string;
  headingRest?: string;
}

const LogoChip: React.FC<{ college: College }> = ({ college }) => (
  <Link
    to={`/colleges?college=${college.id}`}
    title={`View ${college.name} overview & apply`}
    className="group shrink-0 flex items-center gap-3 bg-[#FAF7F2] hover:bg-[#E6F4EF] rounded-full pl-2.5 pr-5 py-2 mx-2 transition-colors duration-200"
  >
    <div className="w-10 h-10 flex items-center justify-center shrink-0 bg-white rounded-full p-1.5">
      <img
        src={college.logo}
        alt={`${college.shortName} logo`}
        width={32}
        height={32}
        className="max-w-full max-h-full object-contain transition-transform duration-200 group-hover:scale-110"
      />
    </div>
    <div className="flex flex-col leading-tight max-w-[160px]">
      <span className="font-display-text text-[13.5px] font-medium text-[#0F172A] group-hover:text-[#064E3B] transition-colors truncate">
        {college.shortName}
      </span>
      <span className="text-[11px] font-normal text-[#475569] truncate">
        {college.city}, {college.category}
      </span>
    </div>
  </Link>
);

export const CollegeMarquee: React.FC<CollegeMarqueeProps> = ({
  compact = false,
  headingPrefix = '45+',
  headingRest = 'Tamil Nadu partner & premier colleges',
}) => {
  const row1 = COLLEGES.slice(0, 15);
  const row2 = COLLEGES.slice(15, 30);
  const row3 = COLLEGES.slice(30);

  return (
    <section
      className={`bg-white w-full overflow-hidden ${compact ? 'py-10' : 'py-16 sm:py-24'}`}
      aria-label="Tamil Nadu Colleges Logo Marquee"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10 sm:mb-12">
        <h2
          className={`font-display font-light text-[#0F172A] leading-[1.12] ${
            compact ? 'text-[26px] sm:text-[36px]' : 'text-[30px] sm:text-[46px] lg:text-[54px]'
          }`}
        >
          <span className="text-[#C2410C]">{headingPrefix}</span> {headingRest}
        </h2>
        {!compact && (
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#475569] max-w-[640px] mx-auto leading-relaxed">
            Explore current logos from Tamil Nadu’s top engineering, medical, arts &amp; science,
            law, management, and agricultural institutions. Click any college to inspect its briefing.
          </p>
        )}
      </div>

      {/* 3-row infinite horizontal logo marquee */}
      <div className="relative marquee-wrapper space-y-3.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden">
          <div className="animate-marquee-left">
            {[...row1, ...row1].map((college, idx) => (
              <LogoChip key={`r1-${college.id}-${idx}`} college={college} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right">
            {[...row2, ...row2].map((college, idx) => (
              <LogoChip key={`r2-${college.id}-${idx}`} college={college} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-left-slow">
            {[...row3, ...row3].map((college, idx) => (
              <LogoChip key={`r3-${college.id}-${idx}`} college={college} />
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-10 text-center px-4">
          <Link
            to="/colleges"
            className="inline-flex items-center justify-center bg-[#064E3B] hover:bg-[#053E2F] text-white font-medium text-[15px] sm:text-[16px] px-8 py-3.5 rounded-full transition-colors w-full sm:w-auto"
          >
            Browse &amp; Apply to All Colleges
          </Link>
        </div>
      )}
    </section>
  );
};
