import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  COLLEGES,
  COLLEGE_CATEGORIES,
  COLLEGE_CITIES,
  type College,
  type CollegeCategory,
} from '../data/colleges';
import { CollegeCard } from '../components/CollegeCard';
import { CollegeModal } from '../components/CollegeModal';
import { getApplications, type CollegeApplication } from '../lib/applications';

export const CollegesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<'All' | CollegeCategory>(() => {
    const c = searchParams.get('category');
    return COLLEGE_CATEGORIES.includes(c as 'All' | CollegeCategory)
      ? (c as 'All' | CollegeCategory)
      : 'All';
  });
  const [selectedCity, setSelectedCity] = useState(() => {
    const city = searchParams.get('city');
    return city && COLLEGE_CITIES.includes(city) ? city : 'All Cities';
  });

  const [activeCollege, setActiveCollege] = useState<College | null>(null);
  const [applications, setApplications] = useState<CollegeApplication[]>(() => getApplications());

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    const city = searchParams.get('city');
    const collegeId = searchParams.get('college');

    if (q !== null) setSearchQuery(q);
    if (cat && COLLEGE_CATEGORIES.includes(cat as 'All' | CollegeCategory)) {
      setSelectedCategory(cat as 'All' | CollegeCategory);
    }
    if (city && COLLEGE_CITIES.includes(city)) {
      setSelectedCity(city);
    }
    if (collegeId) {
      const found = COLLEGES.find((c) => c.id === collegeId);
      if (found) setActiveCollege(found);
    }
  }, [searchParams]);

  const appliedMap = useMemo(() => {
    const map = new Map<string, CollegeApplication>();
    for (const app of applications) {
      if (!map.has(app.collegeId)) map.set(app.collegeId, app);
    }
    return map;
  }, [applications]);

  const filteredColleges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COLLEGES.filter((c) => {
      if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;
      if (selectedCity !== 'All Cities' && c.city !== selectedCity) return false;
      if (!q) return true;
      const haystack = [
        c.name,
        c.shortName,
        c.city,
        c.district,
        c.category,
        c.type,
        c.rankingBadge,
        c.admissionMode,
        c.tagline,
        ...c.programs,
        ...c.recruiters,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, selectedCategory, selectedCity]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCity('All Cities');
    setSearchParams({});
  };

  const handleCloseModal = () => {
    setActiveCollege(null);
    if (searchParams.has('college')) {
      const next = new URLSearchParams(searchParams);
      next.delete('college');
      setSearchParams(next, { replace: true });
    }
  };

  const handleSelectCollege = (college: College) => {
    setActiveCollege(college);
  };

  const handleApplicationSubmitted = (app: CollegeApplication) => {
    setApplications((prev) => [app, ...prev]);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All' || selectedCity !== 'All Cities';

  return (
    <main className="w-full min-h-screen bg-[#F1ECE4] overflow-x-hidden">
      {/* Page Hero Banner */}
      <section className="bg-[#0F172A] text-white py-12 sm:py-18">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#FCD34D] mb-4">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span className="text-white/60">Apply to Tamil Nadu Colleges</span>
          </div>

          <div className="max-w-[780px] space-y-4">
            <span className="inline-block bg-[#F59E0B] text-[#0F172A] text-[11.5px] font-medium uppercase tracking-wider px-4 py-1.5 rounded-full">
              {COLLEGES.length} Verified Tamil Nadu Colleges
            </span>
            <h1 className="font-display text-[32px] sm:text-[48px] lg:text-[58px] font-light leading-[1.06]">
              Discover &amp; <span className="text-[#FCD34D]">Apply to Colleges</span> across Tamil
              Nadu
            </h1>
            <p className="text-[15px] sm:text-[18px] text-white/80 max-w-[640px] leading-relaxed">
              Search by college name, city, course, or entrance exam. Click any college logo card
              to open its full overview briefing, fees, placement highlights, and direct application
              form.
            </p>
          </div>

          {/* Search Box */}
          <div className="mt-8 max-w-[960px]">
            <div className="bg-white rounded-[24px] sm:rounded-full p-2 flex flex-col md:flex-row gap-2 shadow-xl">
              <div className="flex-1 flex items-center gap-2 px-4 py-2.5">
                <input
                  id="colleges-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search colleges, city, course, or exam..."
                  aria-label="Search Tamil Nadu colleges"
                  className="w-full text-[15px] text-[#0F172A] placeholder-[#475569]/70 outline-none bg-transparent font-normal"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[12.5px] font-medium text-[#C2410C] bg-[#FEF3EC] px-3 py-1 rounded-full cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="md:w-[220px] flex items-center px-4 py-2.5 rounded-full bg-[#FAF7F2]">
                <select
                  id="colleges-city-filter"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  aria-label="Filter by city"
                  className="w-full text-[14.5px] font-medium text-[#0F172A] bg-transparent outline-none cursor-pointer"
                >
                  {COLLEGE_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + College Cards Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
        {applications.length > 0 && (
          <div className="mb-8 bg-[#E6F4EF] rounded-[20px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-display text-[19px] font-light text-[#0F172A]">
                Your Submitted Applications ({applications.length})
              </h2>
              <p className="text-[13.5px] text-[#475569] mt-0.5 break-words">
                Latest: <strong className="font-medium text-[#0F172A]">{applications[0].collegeName}</strong> — {applications[0].course}{' '}
                <span className="font-mono text-[#064E3B] font-medium">
                  ({applications[0].refId})
                </span>
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 bg-[#064E3B] hover:bg-[#053E2F] text-white text-[13.5px] font-medium px-6 py-2.5 rounded-full transition-colors text-center"
            >
              Speak to Advisor
            </Link>
          </div>
        )}

        {/* Stream Category Pills + Results Count */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {COLLEGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[13px] sm:text-[13.5px] font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#064E3B] text-white'
                    : 'bg-white text-[#0F172A] hover:bg-[#FAF7F2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0 text-[13.5px] sm:text-[14px] text-[#475569]">
            <span>
              Showing <strong className="font-medium text-[#0F172A]">{filteredColleges.length}</strong> of{' '}
              {COLLEGES.length} colleges
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[#C2410C] bg-[#FEF3EC] px-3.5 py-1 rounded-full font-medium text-[12.5px] cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* College Logo Image Cards Grid */}
        {filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredColleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                applied={appliedMap.has(college.id)}
                onSelect={handleSelectCollege}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[20px] py-16 sm:py-20 px-6 text-center space-y-4">
            <h3 className="font-display text-[24px] font-light text-[#0F172A]">
              No matching Tamil Nadu colleges found
            </h3>
            <p className="text-[15px] text-[#475569] max-w-[440px] mx-auto">
              Try clearing a city or category filter, or search with broader keywords like
              &ldquo;Engineering&rdquo;, &ldquo;Chennai&rdquo;, &ldquo;Medical&rdquo;, or
              &ldquo;TNEA&rdquo;.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="bg-[#064E3B] hover:bg-[#053E2F] text-white font-medium px-7 py-3 rounded-full transition-colors cursor-pointer"
            >
              Show All {COLLEGES.length} Colleges
            </button>
          </div>
        )}
      </section>

      {/* Bottom Counselling Help Strip */}
      <section className="bg-[#E6F4EF] py-12 sm:py-14 mt-4">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="font-display text-[26px] sm:text-[32px] font-light text-[#0F172A]">
              Unsure which college matches your cutoff?
            </h2>
            <p className="text-[15px] text-[#475569] mt-1">
              Get a free 1-on-1 comparison sheet across your top 5 Tamil Nadu choices.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15px] px-8 py-3.5 rounded-full transition-colors w-full md:w-auto text-center"
          >
            Book free counselling
          </Link>
        </div>
      </section>

      {/* Overview Briefing + Application Modal */}
      <CollegeModal
        college={activeCollege}
        onClose={handleCloseModal}
        existingApplication={activeCollege ? appliedMap.get(activeCollege.id) : undefined}
        onApplicationSubmitted={handleApplicationSubmitted}
      />
    </main>
  );
};
