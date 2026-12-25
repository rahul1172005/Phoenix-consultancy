import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PhoenixLogo } from './PhoenixLogo';

interface DropdownItem {
  label: string;
  to: string;
  desc?: string;
}

const HUBS_DROPDOWN: DropdownItem[] = [
  { label: 'Chennai Colleges', to: '/colleges?city=Chennai', desc: 'IITM, Anna Univ, SRM, SSN, Loyola' },
  { label: 'Coimbatore Colleges', to: '/colleges?city=Coimbatore', desc: 'PSG Tech, Amrita, CIT, KCT' },
  { label: 'Trichy & Thanjavur', to: '/colleges?city=Tiruchirappalli', desc: 'NIT Trichy, IIM Trichy, SASTRA' },
  { label: 'Vellore Colleges', to: '/colleges?city=Vellore', desc: 'VIT Vellore, CMC Vellore' },
  { label: 'Madurai & South TN', to: '/colleges?city=Madurai', desc: 'TCE, MKU, Mepco' },
  { label: 'All Tamil Nadu Colleges', to: '/colleges', desc: 'Browse & apply to 45+ campuses' },
];

export const Navbar: React.FC = () => {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={navRef} className="w-full z-50">
      {/* Dismissible Top Announcement Bar */}
      {bannerOpen && (
        <div className="bg-[#0F172A] text-white px-4 py-2.5 text-[12.5px] sm:text-[13.5px]">
          <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
            <span className="text-white/90 font-normal">
              2026 Tamil Nadu Admissions Open — Free TNEA &amp; NEET cutoff counselling
            </span>
            <div className="flex items-center gap-3">
              <Link
                to="/colleges"
                className="bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-medium px-4 py-1 rounded-full text-[12.5px] transition-colors whitespace-nowrap"
              >
                Explore Colleges
              </Link>
              <button
                type="button"
                onClick={() => setBannerOpen(false)}
                className="text-[12px] font-medium text-white/70 hover:text-white px-2 py-0.5 rounded-full cursor-pointer whitespace-nowrap"
                aria-label="Close announcement"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slim Utility Strip */}
      <div className="bg-[#064E3B] text-white/90 h-8 sm:h-9 px-4 sm:px-8 flex items-center justify-between text-[11.5px] sm:text-[12px]">
        <div className="hidden sm:flex items-center gap-6 text-[#E6F4EF]">
          <span>Chennai</span>
          <span>Coimbatore</span>
          <span>Trichy</span>
          <span>Madurai</span>
        </div>
        <Link
          to="/about#offices"
          className="ml-auto text-[11.5px] sm:text-[12px] font-medium text-white hover:text-[#FCD34D] transition-colors whitespace-nowrap"
        >
          Tamil Nadu Centres
        </Link>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#FAF7F2] shadow-[0_2px_12px_rgba(15,23,42,0.04)] w-full">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-[78px] flex items-center justify-between gap-3">
          <Link to="/" className="shrink-0 focus:outline-none">
            <PhoenixLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('hubs')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'hubs' ? null : 'hubs')}
                className="inline-flex items-center py-2 text-[15px] font-normal text-[#0F172A] hover:text-[#C2410C] transition-colors whitespace-nowrap cursor-pointer"
                aria-expanded={openMenu === 'hubs'}
              >
                TN Hubs
              </button>

              {openMenu === 'hubs' && (
                <div className="absolute left-0 top-full pt-2 z-50 min-w-[260px]">
                  <div className="bg-[#FAF7F2] rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] overflow-hidden py-2">
                    {HUBS_DROPDOWN.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="block px-4 py-2.5 hover:bg-[#F1ECE4] transition-colors"
                      >
                        <div className="text-[14px] font-medium text-[#0F172A]">{item.label}</div>
                        {item.desc && (
                          <div className="text-[12px] text-[#475569] mt-0.5">{item.desc}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/colleges"
              className={`text-[15px] transition-colors whitespace-nowrap px-4 py-2 rounded-full ${
                location.pathname === '/colleges'
                  ? 'bg-[#064E3B] text-white font-medium'
                  : 'text-[#0F172A] hover:text-[#C2410C] font-normal'
              }`}
            >
              Apply to Colleges
            </Link>

            <Link
              to="/about"
              className={`text-[15px] transition-colors whitespace-nowrap px-4 py-2 rounded-full ${
                location.pathname === '/about'
                  ? 'bg-[#064E3B] text-white font-medium'
                  : 'text-[#0F172A] hover:text-[#C2410C] font-normal'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`text-[15px] transition-colors whitespace-nowrap px-4 py-2 rounded-full ${
                location.pathname === '/contact'
                  ? 'bg-[#064E3B] text-white font-medium'
                  : 'text-[#0F172A] hover:text-[#C2410C] font-normal'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[14.5px] px-6 py-2.5 rounded-full transition-colors whitespace-nowrap"
            >
              Book free counselling
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden px-4 py-2 rounded-full bg-[#F1ECE4] text-[#0F172A] font-medium text-[13.5px] hover:bg-[#E6F4EF] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#F1ECE4] px-4 py-5 space-y-2.5">
            <Link
              to="/"
              className="block py-3 px-5 rounded-full text-[#0F172A] bg-white font-normal text-[15px] text-center"
            >
              Home
            </Link>
            <Link
              to="/colleges"
              className="block py-3 px-5 rounded-full bg-[#064E3B] text-white font-medium text-[15px] text-center"
            >
              Apply to Colleges
            </Link>
            <Link
              to="/about"
              className="block py-3 px-5 rounded-full text-[#0F172A] bg-white font-normal text-[15px] text-center"
            >
              About Phoenix
            </Link>
            <Link
              to="/contact"
              className="block py-3 px-5 rounded-full text-[#0F172A] bg-white font-normal text-[15px] text-center"
            >
              Contact
            </Link>
            <Link
              to="/contact"
              className="block py-3 px-5 rounded-full bg-[#C2410C] text-white font-medium text-[15px] text-center"
            >
              Book free counselling
            </Link>
          </div>
        )}
      </header>
    </div>
  );
};
