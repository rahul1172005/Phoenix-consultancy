import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Chennai',
    stream: 'Engineering (TNEA / Deemed)',
    score: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      <section className="bg-[#0F172A] text-white py-12 sm:py-18">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-[34px] sm:text-[50px] lg:text-[56px] font-light leading-[1.06] mb-3">
            Book your <span className="text-[#FCD34D]">free counselling</span> session
          </h1>
          <p className="text-[15.5px] sm:text-[17px] text-white/80 max-w-[600px]">
            Speak 1-on-1 with a Phoenix Education Consultancy advisor in Chennai, Coimbatore,
            Trichy, Madurai, or over phone/Zoom.
          </p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 grid lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-white rounded-[22px] p-8 sm:p-10 text-center space-y-5">
              <div className="inline-block bg-[#E6F4EF] text-[#064E3B] font-medium text-[12px] uppercase tracking-wider px-4 py-1.5 rounded-full">
                Request Confirmed
              </div>
              <h2 className="font-display text-[28px] sm:text-[34px] font-light text-[#0F172A]">
                Counselling Slot Requested
              </h2>
              <p className="text-[15px] text-[#475569] max-w-[440px] mx-auto">
                Thank you, <strong className="font-medium text-[#0F172A]">{form.name}</strong>. Our{' '}
                <strong className="font-medium text-[#0F172A]">{form.city}</strong> team will contact you on{' '}
                <strong className="font-medium text-[#0F172A]">{form.phone}</strong> within 1 business day.
              </p>
              <Link
                to="/colleges"
                className="inline-flex items-center justify-center bg-[#064E3B] text-white font-medium px-8 py-3.5 rounded-full w-full sm:w-auto"
              >
                Explore Tamil Nadu Colleges
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-[22px] p-5 sm:p-9 space-y-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
            >
              <h2 className="font-display text-[24px] sm:text-[28px] font-light text-[#0F172A]">
                Tell us about your academic goals
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[13px] font-medium mb-1">
                    Student Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Divya Bharathi"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-[13px] font-medium mb-1">
                    Mobile Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-[13px] font-medium mb-1">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="student@email.com"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-city" className="block text-[13px] font-medium mb-1">
                    Preferred Centre
                  </label>
                  <select
                    id="contact-city"
                    name="city"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  >
                    <option>Chennai</option>
                    <option>Coimbatore</option>
                    <option>Tiruchirappalli</option>
                    <option>Madurai</option>
                    <option>Online (Phone / Zoom)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-stream" className="block text-[13px] font-medium mb-1">
                    Target Stream
                  </label>
                  <select
                    id="contact-stream"
                    name="stream"
                    value={form.stream}
                    onChange={(e) => setForm({ ...form, stream: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  >
                    <option>Engineering (TNEA / Deemed)</option>
                    <option>Medical / Dental (NEET)</option>
                    <option>Arts &amp; Science</option>
                    <option>Law (TNDALU / CLAT)</option>
                    <option>Management / MBA</option>
                    <option>Agriculture (TNAU)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-score" className="block text-[13px] font-medium mb-1">
                    Expected Cutoff / Score
                  </label>
                  <input
                    id="contact-score"
                    name="score"
                    type="text"
                    value={form.score}
                    onChange={(e) => setForm({ ...form, score: e.target.value })}
                    placeholder="e.g. 188 Cutoff / NEET 590"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-medium mb-1">
                  Notes or Questions
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share preferred cities, budget range, scholarship questions..."
                  className="w-full px-4 py-3 rounded-[18px] bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none resize-none text-[14.5px]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15.5px] py-3.5 rounded-full transition-colors cursor-pointer"
              >
                Request Free Callback
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5 sm:space-y-6">
          <div className="bg-[#064E3B] text-white rounded-[22px] p-6 sm:p-8 space-y-5">
            <h3 className="font-display text-[26px] font-light">Direct Admissions Helpline</h3>
            <p className="text-white/80 text-[15px] leading-relaxed">
              Prefer speaking right away? Call or email our Chennai headquarters desk.
            </p>
            <div className="space-y-2 text-[15px]">
              <p className="font-medium text-[#FCD34D]">+91 44 4892 3100</p>
              <p className="break-all">hello@phoenixconsultancy.in</p>
              <p className="text-white/80 pt-1">
                No. 42, Khader Nawaz Khan Road, Nungambakkam, Chennai – 600006
              </p>
            </div>
          </div>

          <div className="bg-[#E6F4EF] rounded-[22px] p-6 sm:p-7 space-y-4">
            <h3 className="font-display text-[22px] font-light text-[#0F172A]">
              Ready to browse colleges now?
            </h3>
            <p className="text-[14.5px] text-[#475569]">
              Filter 45+ Tamil Nadu institutions by city, stream, ranking, and fees — and apply
              directly in under 60 seconds.
            </p>
            <Link
              to="/colleges"
              className="inline-flex items-center justify-center bg-[#064E3B] hover:bg-[#053E2F] text-white text-[14.5px] font-medium px-6 py-3 rounded-full w-full sm:w-auto"
            >
              Open Colleges Showcase
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
};
