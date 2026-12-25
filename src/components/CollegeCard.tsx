import React from 'react';
import type { College } from '../data/colleges';

interface CollegeCardProps {
  college: College;
  applied?: boolean;
  onSelect: (college: College) => void;
}

export const CollegeCard: React.FC<CollegeCardProps> = ({ college, applied = false, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(college)}
      className="group text-left bg-white rounded-[20px] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_30px_rgba(15,23,42,0.10)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#064E3B] w-full"
    >
      {/* Clean Logo Image Stage */}
      <div className="relative h-[168px] sm:h-[180px] w-full bg-[#FAF7F2] flex items-center justify-center p-6">
        {applied && (
          <span className="absolute top-3.5 right-3.5 bg-[#064E3B] text-white text-[11px] font-medium uppercase tracking-wide px-3 py-1 rounded-full z-10">
            Applied
          </span>
        )}

        <span className="absolute top-3.5 left-3.5 text-[11px] font-medium uppercase tracking-wide px-3 py-1 rounded-full bg-white text-[#C2410C] z-10">
          {college.category}
        </span>

        <div className="relative z-10 w-full h-full flex items-center justify-center pt-5">
          <img
            src={college.logo}
            alt={`${college.name} logo`}
            width={180}
            height={96}
            className={`max-h-[92px] max-w-[170px] object-contain transition-transform duration-300 group-hover:scale-105 ${
              college.id === 'sastra' ? 'rounded-[10px] p-1 bg-[#0F172A]' : ''
            } ${college.id === 'gct-coimbatore' ? 'contrast-125 brightness-95' : ''}`}
          />
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-display text-[20px] sm:text-[21px] font-light text-[#0F172A] leading-snug group-hover:text-[#064E3B] transition-colors line-clamp-2">
            {college.name}
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-normal text-[#475569]">
            <span>{college.city}, TN</span>
            <span className="text-[#C2410C] font-medium">{college.rankingBadge}</span>
          </div>
          <p className="mt-3 text-[13.5px] text-[#475569] line-clamp-2 leading-relaxed">
            {college.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-[11.5px] font-medium text-[#064E3B] bg-[#E6F4EF] px-3 py-1.5 rounded-full truncate">
            {college.admissionMode}
          </span>
          <span className="text-[13px] font-medium text-[#C2410C] shrink-0">
            Overview
          </span>
        </div>
      </div>
    </button>
  );
};
