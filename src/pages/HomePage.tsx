import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HERO_SLIDES,
  TRUST_STATS,
  STUDY_HUBS,
  WRITTEN_REVIEWS,
} from '../data/siteData';
import { CollegeMarquee } from '../components/CollegeMarquee';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // Hero carousel
  const [heroIdx, setHeroIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => clearInterval(timer);
  }, []);

  // Finder state
  const [finderMode, setFinderMode] = useState<'COURSES' | 'COLLEGES'>('COURSES');
  const [finderStream, setFinderStream] = useState('Engineering');
  const [finderCity, setFinderCity] = useState('All Cities');
  const [finderQuery, setFinderQuery] = useState('');

  // Study hubs tab state
  const [hubIdx, setHubIdx] = useState(0);

  // Reviews carousel
  const [reviewIdx, setReviewIdx] = useState(0);

  const slide = HERO_SLIDES[heroIdx];
  const currentHub = STUDY_HUBS[hubIdx];
  const currentReview = WRITTEN_REVIEWS[reviewIdx];

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (finderStream && finderStream !== 'All') params.set('category', finderStream);
    if (finderCity && finderCity !== 'All Cities') params.set('city', finderCity);
    if (finderQuery.trim()) params.set('q', finderQuery.trim());
    navigate(`/colleges?${params.toString()}`);
  };

  return (
    <main className="w-full overflow-x-hidden">
      {/* ============================================================
          1. HERO CAROUSEL + TRUST STATS STRIP
      ============================================================ */}
      <section className="relative w-full overflow-hidden">
        {slide.variant === 'scholarship' ? (
          <div className="bg-[#FAF7F2] min-h-[500px] lg:min-h-[580px] relative flex items-center">
            <div className="max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Left student portrait with mobile-safe framing */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[260px] sm:max-w-[340px] aspect-[4/4.2]">
                  <img
                    src={slide.image}
                    alt="Tamil Nadu scholarship student"
                    className="w-full h-full object-cover rounded-[24px] shadow-xl"
                  />
                  <div className="absolute left-2 sm:-left-4 top-4 sm:top-8 bg-[#064E3B] text-white font-display-text font-normal text-[12px] sm:text-[13px] px-3.5 py-1.5 rounded-full shadow-md">
                    Merit fee waivers
                  </div>
                  <div className="absolute right-2 sm:-right-3 bottom-4 sm:bottom-8 bg-[#F59E0B] text-[#0F172A] font-display-text font-medium text-[12px] sm:text-[13px] px-3.5 py-1.5 rounded-full shadow-md">
                    First-Graduate quota
                  </div>
                </div>
              </div>

              {/* Right editorial heading */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
                <h1 className="font-display text-[34px] sm:text-[52px] lg:text-[66px] font-light leading-[1.06] text-[#0F172A]">
                  {slide.headlineTop}{' '}
                  <span className="text-[#C2410C] block">{slide.headlineHighlight}</span>
                </h1>
                <p className="text-[15.5px] sm:text-[18px] text-[#475569] max-w-[540px] mx-auto lg:mx-0 leading-relaxed">
                  {slide.subcopy}
                </p>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 pt-1">
                  <Link
                    to={slide.ctaTo}
                    className="inline-flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15.5px] px-7 py-3.5 rounded-full transition-colors"
                  >
                    {slide.ctaLabel}
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center bg-[#F1ECE4] hover:bg-[#E6F4EF] text-[#0F172A] font-medium text-[15.5px] px-7 py-3.5 rounded-full transition-colors"
                  >
                    Check eligibility
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative min-h-[500px] sm:min-h-[540px] lg:min-h-[590px] flex items-center bg-[#0F172A]">
            <img
              src={slide.image}
              alt={slide.headlineTop}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/35" />

            <div className="max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:py-20 relative z-10">
              <div className="max-w-[660px] space-y-5 sm:space-y-6">
                {slide.eyebrow && (
                  <span className="inline-block bg-[#F59E0B] text-[#0F172A] font-medium text-[12px] sm:text-[13px] uppercase tracking-wider px-4 py-1.5 rounded-full">
                    {slide.eyebrow}
                  </span>
                )}
                <h1 className="font-display text-[36px] sm:text-[54px] lg:text-[68px] font-light leading-[1.06]">
                  <span className="text-[#FCD34D] block">{slide.headlineTop}</span>
                  <span className="text-white block">{slide.headlineHighlight}</span>
                </h1>
                <p className="text-[15.5px] sm:text-[18px] text-white/90 max-w-[540px] leading-relaxed">
                  {slide.subcopy}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Link
                    to={slide.ctaTo}
                    className="inline-flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15.5px] px-7 py-3.5 rounded-full transition-colors"
                  >
                    {slide.ctaLabel}
                  </Link>
                  <Link
                    to="/colleges"
                    className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs font-medium text-[15.5px] px-7 py-3.5 rounded-full transition-colors"
                  >
                    Apply to TN Colleges
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pill Numbered Slide Switcher */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-8 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setHeroIdx(idx)}
              aria-label={`Show hero slide ${idx + 1}`}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium tracking-wider transition-colors cursor-pointer ${
                heroIdx === idx
                  ? slide.variant === 'scholarship'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-[#F59E0B] text-[#0F172A]'
                  : slide.variant === 'scholarship'
                    ? 'bg-[#0F172A]/10 text-[#0F172A]/70 hover:bg-[#0F172A]/20'
                    : 'bg-white/15 text-white/85 hover:bg-white/25'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </section>

      {/* Trust Stats Strip */}
      <section className="bg-white py-6 sm:py-7">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#F1ECE4] text-[#0F172A] rounded-full px-4 sm:px-5 py-2 text-[13px] sm:text-[14.5px] font-medium"
            >
              {stat.label}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          2. COURSE & COLLEGE FINDER (Midnight Slate #0F172A)
      ============================================================ */}
      <section className="bg-[#0F172A] text-white py-14 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[30px] sm:text-[46px] lg:text-[58px] font-light leading-[1.1] max-w-[780px] mb-7 sm:mb-8">
            Find your best-fit college and course in Tamil Nadu
          </h2>

          {/* Pill Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6 sm:mb-7">
            {(['COURSES', 'COLLEGES'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFinderMode(mode)}
                className={`min-w-[128px] px-6 py-2.5 rounded-full text-[13px] sm:text-[14px] font-medium tracking-wider transition-colors cursor-pointer ${
                  finderMode === mode
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'bg-[#1E293B] text-white hover:bg-[#334155]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Borderless Multi-Column Finder */}
          <form onSubmit={handleFinderSubmit} className="flex flex-col lg:flex-row gap-3 items-stretch">
            <div className="flex-1 bg-[#1E293B] rounded-[20px] grid grid-cols-1 md:grid-cols-3 gap-2 p-2">
              <div className="px-4 py-3 rounded-[14px] bg-[#0F172A]/50">
                <label htmlFor="finder-stream" className="block text-[11px] uppercase tracking-wider text-white/60 font-medium mb-1">
                  {finderMode === 'COURSES' ? "I'm looking for" : 'Institution stream'}
                </label>
                <select
                  id="finder-stream"
                  value={finderStream}
                  onChange={(e) => setFinderStream(e.target.value)}
                  className="w-full bg-transparent text-white font-normal text-[15px] outline-none cursor-pointer [&>option]:text-[#0F172A]"
                >
                  <option value="All">All Streams</option>
                  <option value="Engineering">Engineering &amp; Tech</option>
                  <option value="Medical">Medical &amp; Dental</option>
                  <option value="Arts & Science">Arts &amp; Science</option>
                  <option value="Management">Management / MBA</option>
                  <option value="Law">Law (LL.B)</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="University">State Universities</option>
                </select>
              </div>

              <div className="px-4 py-3 rounded-[14px] bg-[#0F172A]/50">
                <label htmlFor="finder-city" className="block text-[11px] uppercase tracking-wider text-white/60 font-medium mb-1">
                  I want to study in
                </label>
                <select
                  id="finder-city"
                  value={finderCity}
                  onChange={(e) => setFinderCity(e.target.value)}
                  className="w-full bg-transparent text-white font-normal text-[15px] outline-none cursor-pointer [&>option]:text-[#0F172A]"
                >
                  <option value="All Cities">Any City in Tamil Nadu</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Coimbatore">Coimbatore</option>
                  <option value="Tiruchirappalli">Tiruchirappalli</option>
                  <option value="Vellore">Vellore</option>
                  <option value="Madurai">Madurai</option>
                  <option value="Thanjavur">Thanjavur</option>
                  <option value="Salem">Salem</option>
                </select>
              </div>

              <div className="px-4 py-3 rounded-[14px] bg-[#0F172A]/50">
                <label htmlFor="finder-query" className="block text-[11px] uppercase tracking-wider text-white/60 font-medium mb-1">
                  College name or exam
                </label>
                <input
                  id="finder-query"
                  type="text"
                  value={finderQuery}
                  onChange={(e) => setFinderQuery(e.target.value)}
                  placeholder="e.g. PSG, VIT, TNEA, NEET"
                  className="w-full bg-transparent text-white placeholder-white/45 font-normal text-[15px] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="lg:px-10 h-[54px] lg:h-auto bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-full flex items-center justify-center font-medium text-[15.5px] transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* ============================================================
          3. VALUE PROPOSITION SPLIT (Soft Sage Mist #E6F4EF)
      ============================================================ */}
      <section className="bg-[#E6F4EF] py-14 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[30px] sm:text-[46px] lg:text-[56px] font-light leading-[1.08] text-[#0F172A]">
                Find your success with Tamil Nadu’s most trusted education consultancy
              </h2>
            </div>
            <div className="lg:col-span-4 hidden lg:flex justify-end">
              <img
                src="/images/campus-chennai.jpg"
                alt="Happy Tamil Nadu university student"
                className="w-60 h-44 object-cover rounded-[20px] shadow-md"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <div className="bg-white rounded-[20px] p-7 sm:p-10 flex flex-col justify-between min-h-[250px]">
              <div className="max-w-[460px]">
                <span className="inline-block text-[11.5px] font-medium uppercase tracking-wider text-[#C2410C] mb-2.5">
                  Students &amp; Parents
                </span>
                <h3 className="font-display text-[28px] sm:text-[36px] font-light text-[#0F172A] mb-3">
                  For students
                </h3>
                <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed mb-7">
                  Compare 45+ Tamil Nadu colleges by real fees, placements, cutoffs, and campus life
                  — and submit applications directly with free expert mentoring.
                </p>
                <Link
                  to="/colleges"
                  className="inline-flex items-center justify-center bg-[#064E3B] hover:bg-[#053E2F] text-white font-medium text-[15px] px-7 py-3 rounded-full transition-colors w-full sm:w-auto"
                >
                  Apply to Colleges
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-[20px] p-7 sm:p-10 flex flex-col justify-between min-h-[250px]">
              <div className="max-w-[460px]">
                <span className="inline-block text-[11.5px] font-medium uppercase tracking-wider text-[#064E3B] mb-2.5">
                  Campuses &amp; Schools
                </span>
                <h3 className="font-display text-[28px] sm:text-[36px] font-light text-[#0F172A] mb-3">
                  For institutions
                </h3>
                <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed mb-7">
                  Partner with Phoenix Education Consultancy for campus outreach, transparent student
                  admissions, and counselling support across Tamil Nadu.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15px] px-7 py-3 rounded-full transition-colors w-full sm:w-auto"
                >
                  Partner with Phoenix
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. STUDY HUBS BY REGION EXPLORER (Deep Emerald #064E3B)
      ============================================================ */}
      <section className="bg-[#064E3B] text-white py-14 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[30px] sm:text-[46px] lg:text-[54px] font-light leading-[1.1] max-w-[820px] mb-8">
            Start your journey with the right city — and the right advice
          </h2>

          {/* Pill Region Tabs */}
          <div className="flex flex-wrap gap-2 mb-9">
            {STUDY_HUBS.map((hub, idx) => (
              <button
                key={hub.id}
                type="button"
                onClick={() => setHubIdx(idx)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[12px] sm:text-[13.5px] font-medium uppercase tracking-wide transition-colors cursor-pointer ${
                  hubIdx === idx
                    ? 'bg-[#F59E0B] text-[#0F172A]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {hub.regionLabel}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              {currentHub.cities.map((row) => (
                <Link
                  key={row.name}
                  to={`/colleges?city=${encodeURIComponent(row.filterCity)}`}
                  className="group block bg-white/8 hover:bg-white/16 rounded-[18px] px-5 sm:px-6 py-4 sm:py-5 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <div>
                      <div className="font-display-text text-[20px] sm:text-[25px] font-light text-white group-hover:text-[#FCD34D] transition-colors">
                        {row.name}
                      </div>
                      <div className="text-[13.5px] sm:text-[14.5px] text-white/75 mt-1">
                        {row.collegesCount} — {row.highlight}
                      </div>
                    </div>
                    <span className="text-[13px] font-medium text-[#FCD34D] shrink-0">
                      Explore
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] shadow-2xl">
                <img
                  src={currentHub.image}
                  alt={currentHub.imageCaption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent p-4 sm:p-5">
                  <p className="font-display-text text-[15px] sm:text-[17px] font-light text-white">
                    {currentHub.imageCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. WRITTEN STUDENT TESTIMONIALS (Elevated Slate #1E293B)
      ============================================================ */}
      <section className="bg-[#1E293B] text-white py-14 sm:py-22">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[36px] sm:text-[50px] lg:text-[56px] font-light leading-[1.06]">
              What <span className="text-[#FCD34D] block">our students</span> say
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[17px] sm:text-[21px] leading-[1.65] text-white/95 max-w-[680px]">
              “{currentReview.text}”
            </p>
            <div>
              <div className="font-display-text text-[22px] font-light text-[#FCD34D]">
                {currentReview.name}
              </div>
              <div className="text-[14px] sm:text-[15px] text-white/80 mt-0.5">
                {currentReview.program} — {currentReview.year}
              </div>
            </div>
            <div className="flex items-center justify-start sm:justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((i) => (i - 1 + WRITTEN_REVIEWS.length) % WRITTEN_REVIEWS.length)
                }
                className="px-6 py-2.5 rounded-full bg-white/12 hover:bg-white/25 text-white text-[14px] font-medium transition-colors cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i + 1) % WRITTEN_REVIEWS.length)}
                className="px-6 py-2.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-[14px] font-medium transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. TAMIL NADU COLLEGES 3-ROW LOGO MARQUEE (White #FFFFFF)
      ============================================================ */}
      <CollegeMarquee
        headingPrefix="45+"
        headingRest="Tamil Nadu colleges with current official logos"
      />

      {/* ============================================================
          7. FINAL CTA BANNER (Midnight Slate #0F172A)
      ============================================================ */}
      <section className="bg-[#0F172A] text-white py-16 sm:py-26">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 text-center space-y-6 sm:space-y-7">
          <img
            src="/images/phoenix-emblem.png"
            alt="Phoenix Education Consultancy"
            className="h-16 sm:h-20 w-auto mx-auto object-contain"
          />
          <h2 className="font-display text-[32px] sm:text-[50px] lg:text-[62px] font-light leading-[1.08]">
            Take the <span className="text-[#FCD34D]">first step</span> towards your dream Tamil
            Nadu college
          </h2>
          <p className="text-[15.5px] sm:text-[18px] text-white/80 max-w-[600px] mx-auto leading-relaxed">
            Book a zero-cost 1-on-1 counselling call or jump straight into our searchable Tamil
            Nadu colleges portal to submit your applications.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-1">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15.5px] px-8 py-4 rounded-full transition-colors"
            >
              Book free counselling
            </Link>
            <Link
              to="/colleges"
              className="inline-flex items-center justify-center bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-medium text-[15.5px] px-8 py-4 rounded-full transition-colors"
            >
              Explore &amp; Apply to Colleges
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
