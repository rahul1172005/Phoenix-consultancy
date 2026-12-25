import React from 'react';
import { Link } from 'react-router-dom';
import { COUNSELLORS, OFFICES } from '../data/siteData';

export const AboutPage: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-white overflow-x-hidden">
      <section className="bg-[#0F172A] text-white py-14 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-[#F59E0B] text-[#0F172A] text-[11.5px] font-medium uppercase tracking-wider px-4 py-1.5 rounded-full">
              Since 2012
            </span>
            <h1 className="font-display text-[34px] sm:text-[50px] lg:text-[56px] font-light leading-[1.06]">
              About <span className="text-[#FCD34D]">Phoenix Education Consultancy</span>
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-white/80 leading-relaxed max-w-[600px]">
              Founded in Chennai in 2012, Phoenix Education Consultancy has guided more than 45,000
              students and families into Tamil Nadu’s most respected engineering, medical, arts &amp;
              science, law, and management institutions — built on radical fee transparency and
              data-backed mentoring.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/colleges"
                className="inline-flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium px-7 py-3.5 rounded-full transition-colors"
              >
                Explore TN Colleges
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-white/12 hover:bg-white/22 text-white font-medium px-7 py-3.5 rounded-full transition-colors"
              >
                Book Free Call
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/hero-counselling.jpg"
              alt="Phoenix Education Consultancy team advising students"
              className="w-full rounded-[20px] object-cover shadow-2xl aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section id="team" className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <h2 className="font-display text-[30px] sm:text-[44px] font-light text-[#0F172A] mb-8 sm:mb-10">
          Meet our senior counsellors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {COUNSELLORS.map((c) => (
            <div
              key={c.id}
              className="bg-[#FAF7F2] rounded-[20px] p-6 flex flex-col items-center text-center"
            >
              <img
                src={c.image}
                alt={c.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-[18px] object-cover mb-4"
              />
              <h3 className="font-display text-[21px] font-light text-[#0F172A]">{c.name}</h3>
              <p className="text-[11.5px] font-medium uppercase tracking-wide text-[#C2410C] mt-1">
                {c.city}
              </p>
              <p className="text-[13.5px] text-[#475569] mt-2">{c.experience}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="offices" className="bg-[#F1ECE4] py-14 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[30px] sm:text-[44px] font-light text-[#0F172A] mb-8 sm:mb-10">
            Our Tamil Nadu counselling centres
          </h2>
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {OFFICES.map((o) => (
              <div key={o.city} className="bg-white rounded-[20px] p-6 sm:p-7 space-y-2">
                <h3 className="font-display text-[23px] font-light text-[#0F172A] mb-2">{o.city}</h3>
                <p className="text-[14.5px] text-[#475569]">{o.address}</p>
                <p className="text-[14.5px] text-[#064E3B] font-medium">{o.phone}</p>
                <p className="text-[14.5px] text-[#0F172A] break-all">{o.email}</p>
                <p className="text-[13.5px] text-[#475569] pt-1">{o.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ethics" className="bg-[#E6F4EF] py-12 sm:py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[24px] sm:text-[28px] font-light text-[#0F172A]">
            Anti-Capitation &amp; Fee Transparency Charter
          </h2>
          <p className="text-[14.5px] sm:text-[15px] text-[#475569] mt-2 max-w-[820px] leading-relaxed">
            Phoenix Education Consultancy publishes official tuition structures, never misrepresents
            counselling cutoffs, and treats student privacy strictly under Indian data protection
            standards.
          </p>
        </div>
      </section>
    </main>
  );
};
