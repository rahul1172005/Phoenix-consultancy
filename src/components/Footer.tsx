import React from 'react';
import { Link } from 'react-router-dom';
import { PhoenixLogo } from './PhoenixLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full overflow-hidden">
      {/* Main Warm Sand Footer */}
      <div className="bg-[#F1ECE4] text-[#0F172A] pt-14 sm:pt-20 pb-12 sm:pb-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 sm:pb-12">
            {/* Col 1: Brand + pill social links */}
            <div className="sm:col-span-2 lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block">
                <PhoenixLogo variant="stacked" size="md" />
              </Link>
              <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#475569] max-w-[340px]">
                Phoenix Education Consultancy is Tamil Nadu’s trusted higher education partner,
                helping students discover, compare, and secure seats in top engineering, medical,
                arts &amp; science, law, and management institutions.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[
                  { label: 'LinkedIn', href: 'https://linkedin.com' },
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'YouTube', href: 'https://youtube.com' },
                  { label: 'Email', href: 'mailto:hello@phoenixconsultancy.in' },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="px-4 py-2 rounded-full bg-[#FAF7F2] text-[#0F172A] text-[13px] font-medium hover:bg-[#064E3B] hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Tamil Nadu Hubs */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-[19px] font-light mb-4 text-[#0F172A]">
                Tamil Nadu Hubs
              </h4>
              <ul className="space-y-2.5 text-[14.5px]">
                {[
                  { label: 'Chennai Colleges', to: '/colleges?city=Chennai' },
                  { label: 'Coimbatore Colleges', to: '/colleges?city=Coimbatore' },
                  { label: 'Tiruchirappalli Colleges', to: '/colleges?city=Tiruchirappalli' },
                  { label: 'Vellore Colleges', to: '/colleges?city=Vellore' },
                  { label: 'Madurai Colleges', to: '/colleges?city=Madurai' },
                  { label: 'Thanjavur Colleges', to: '/colleges?city=Thanjavur' },
                  { label: 'Salem Colleges', to: '/colleges?city=Salem' },
                  { label: 'Virudhunagar & Sivakasi', to: '/colleges?city=Virudhunagar' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-[#475569] hover:text-[#C2410C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-[19px] font-light mb-4 text-[#0F172A]">
                Quick links
              </h4>
              <ul className="space-y-2.5 text-[14.5px]">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Apply to Colleges', to: '/colleges' },
                  { label: 'Engineering Colleges', to: '/colleges?category=Engineering' },
                  { label: 'Medical Colleges', to: '/colleges?category=Medical' },
                  { label: 'Arts & Science', to: '/colleges?category=Arts+%26+Science' },
                  { label: 'Management & Law', to: '/colleges?category=Management' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-[#475569] hover:text-[#C2410C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Consultancy */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-[19px] font-light mb-4 text-[#0F172A]">
                Phoenix Consultancy
              </h4>
              <ul className="space-y-2.5 text-[14.5px]">
                {[
                  { label: 'About Us', to: '/about' },
                  { label: 'Our Counsellors', to: '/about#team' },
                  { label: 'Tamil Nadu Centres', to: '/about#offices' },
                  { label: 'Contact Us', to: '/contact' },
                  { label: 'Student Ethics Charter', to: '/about#ethics' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-[#475569] hover:text-[#C2410C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 text-[13.5px] text-[#475569] leading-relaxed">
                <p className="font-medium text-[#0F172A]">Helpline (Mon–Sat)</p>
                <p>+91 44 4892 3100</p>
                <p>hello@phoenixconsultancy.in</p>
              </div>
            </div>
          </div>

          {/* Ethics Statement Block */}
          <div className="bg-[#FAF7F2] rounded-[20px] p-6 sm:p-7">
            <h5 className="font-display text-[18px] font-light text-[#0F172A] mb-1.5">
              Transparent Admissions &amp; Ethical Guidance Pledge
            </h5>
            <p className="text-[14px] text-[#475569] max-w-[920px] leading-relaxed">
              Phoenix Education Consultancy operates with complete fee transparency and official
              university-aligned counselling practices. We provide unbiased TNEA, NEET, JoSAA, and
              direct-admission guidance based strictly on verified accreditation, NIRF standing, and
              published placement records.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#0F172A] text-white/85 py-4 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] sm:text-[13px] text-center">
          <p>© Copyright 2026 Phoenix Education Consultancy. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/about#ethics" className="hover:text-[#FCD34D] transition-colors">
              Terms of Service
            </Link>
            <Link to="/about#ethics" className="hover:text-[#FCD34D] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#FCD34D] transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
