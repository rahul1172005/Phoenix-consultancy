import React, { useState, useEffect } from 'react';
import type { College } from '../data/colleges';
import { saveApplication, type CollegeApplication } from '../lib/applications';

interface CollegeModalProps {
  college: College | null;
  onClose: () => void;
  existingApplication?: CollegeApplication;
  onApplicationSubmitted: (app: CollegeApplication) => void;
}

export const CollegeModal: React.FC<CollegeModalProps> = ({
  college,
  onClose,
  existingApplication,
  onApplicationSubmitted,
}) => {
  const [step, setStep] = useState<'briefing' | 'apply' | 'success'>('briefing');
  const [studentName, setStudentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [score, setScore] = useState('');
  const [intake, setIntake] = useState('2026 Academic Year');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<CollegeApplication | null>(null);

  useEffect(() => {
    if (college) {
      setStep('briefing');
      setCourse(college.programs[0] || '');
      setError('');
      setReceipt(existingApplication || null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [college?.id]);

  useEffect(() => {
    if (!college) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [college, onClose]);

  if (!college) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your full name, email address, and phone number.');
      return;
    }
    setError('');
    const saved = saveApplication({
      collegeId: college.id,
      collegeName: college.name,
      studentName: studentName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      course: course || college.programs[0],
      score: score.trim() || 'Awaiting results',
      intake,
      notes: notes.trim(),
    });
    setReceipt(saved);
    onApplicationSubmitted(saved);
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/75 backdrop-blur-xs p-2.5 sm:p-6 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="college-modal-title"
    >
      <div
        className="bg-white rounded-[22px] w-full max-w-[820px] max-h-[94vh] overflow-hidden flex flex-col shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#0F172A] text-white px-4 sm:px-6 py-4 sm:py-5 flex items-start sm:items-center gap-3.5 sm:gap-4 relative">
          <div className="w-14 h-14 sm:w-20 sm:h-20 bg-white rounded-[14px] p-2 flex items-center justify-center shrink-0">
            <img
              src={college.logo}
              alt={`${college.name} logo`}
              className={`max-h-full max-w-full object-contain ${
                college.id === 'sastra' ? 'bg-[#0F172A] rounded-md p-0.5' : ''
              }`}
            />
          </div>
          <div className="min-w-0 pr-16">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10.5px] font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0F172A]">
                {college.category}
              </span>
              <span className="text-[11px] font-normal text-[#E6F4EF] hidden sm:inline">
                {college.type}
              </span>
            </div>
            <h2
              id="college-modal-title"
              className="font-display text-[19px] sm:text-[26px] font-light leading-tight text-white"
            >
              {college.name}
            </h2>
            <p className="text-[12.5px] sm:text-[13.5px] text-white/75 mt-1">
              {college.city}, Tamil Nadu — Est. {college.established}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 px-4 py-1.5 rounded-full bg-white/12 hover:bg-[#C2410C] text-white text-[12.5px] font-medium transition-colors cursor-pointer"
            aria-label="Close briefing"
          >
            Close
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 px-4 py-5 sm:px-8 sm:py-7">
          {step === 'briefing' && (
            <div className="space-y-5 sm:space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { label: 'Ranking', value: college.rankingBadge },
                  { label: 'Accreditation', value: college.accreditation },
                  { label: 'Annual Fees', value: college.feeRange },
                  { label: 'Avg Package', value: college.avgPackage },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-[#FAF7F2] rounded-[14px] p-3.5">
                    <div className="text-[10.5px] font-medium uppercase tracking-wide text-[#475569] mb-1">
                      {label}
                    </div>
                    <div className="font-display-text text-[14px] sm:text-[15px] font-medium text-[#0F172A] leading-snug">
                      {value}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-display text-[20px] font-light text-[#0F172A] mb-2">
                  Overview Briefing
                </h3>
                <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#475569]">
                  {college.overview}
                </p>
              </div>

              <div>
                <h3 className="font-display text-[19px] font-light text-[#0F172A] mb-2.5">
                  Popular Courses &amp; Streams
                </h3>
                <div className="flex flex-wrap gap-2">
                  {college.programs.map((prog) => (
                    <span
                      key={prog}
                      className="text-[12.5px] font-medium bg-[#E6F4EF] text-[#064E3B] px-3.5 py-1.5 rounded-full"
                    >
                      {prog}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div className="bg-[#FAF7F2] rounded-[14px] p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-[#064E3B] mb-1">
                    Admission Pathway
                  </div>
                  <p className="text-[14.5px] font-medium text-[#0F172A]">
                    {college.admissionMode}
                  </p>
                  <p className="text-[13px] text-[#475569] mt-1">
                    Campus: {college.campusArea}
                  </p>
                </div>

                <div className="bg-[#FAF7F2] rounded-[14px] p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-[#C2410C] mb-1.5">
                    Key Recruiters
                  </div>
                  <p className="text-[13.5px] text-[#0F172A] leading-relaxed">
                    {college.recruiters.join(', ')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={college.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[14px] font-medium text-[#064E3B] hover:underline"
                >
                  Visit Official Website
                </a>

                {existingApplication && (
                  <span className="text-[12.5px] font-medium text-[#064E3B] bg-[#E6F4EF] px-4 py-1.5 rounded-full">
                    Application submitted ({existingApplication.refId})
                  </span>
                )}
              </div>
            </div>
          )}

          {step === 'apply' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => setStep('briefing')}
                className="text-[13px] font-medium text-[#064E3B] bg-[#E6F4EF] px-4 py-1.5 rounded-full cursor-pointer"
              >
                Back to overview briefing
              </button>

              <div>
                <h3 className="font-display text-[24px] font-light text-[#0F172A]">
                  Apply to {college.shortName} via Phoenix
                </h3>
                <p className="text-[14px] text-[#475569] mt-1">
                  Submit your interest below. A Phoenix Education Consultancy advisor will confirm
                  eligibility, fees, scholarship options, and application deadlines within 24 hours.
                </p>
              </div>

              {error && (
                <div className="bg-[#FEF3EC] text-[#9A3412] text-[13.5px] font-medium px-4 py-2.5 rounded-[12px]">
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                    Student Full Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Karthik Sundaram"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@email.com"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-course" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                    Preferred Course
                  </label>
                  <select
                    id="modal-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  >
                    {college.programs.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="modal-score" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                    Class 12 / Entrance Score
                  </label>
                  <input
                    id="modal-score"
                    type="text"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    placeholder="e.g. 192.5 Cutoff / NEET 610"
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-intake" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                    Preferred Intake
                  </label>
                  <select
                    id="modal-intake"
                    value={intake}
                    onChange={(e) => setIntake(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-full bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px]"
                  >
                    <option>2026 Academic Year</option>
                    <option>2027 Academic Year</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-notes" className="block text-[13px] font-medium text-[#0F172A] mb-1">
                  Questions or Scholarship Notes (Optional)
                </label>
                <textarea
                  id="modal-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="First-graduate quota, hostel preference, branch flexibility..."
                  className="w-full px-4 py-3 rounded-[16px] bg-[#FAF7F2] focus:bg-white focus:ring-2 focus:ring-[#064E3B] outline-none text-[14.5px] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[15.5px] py-3.5 rounded-full transition-colors cursor-pointer"
              >
                Submit Application Request
              </button>
            </form>
          )}

          {step === 'success' && receipt && (
            <div className="py-6 text-center space-y-5">
              <div className="inline-block bg-[#E6F4EF] text-[#064E3B] font-medium text-[12.5px] uppercase tracking-wider px-4 py-1.5 rounded-full">
                Confirmed
              </div>
              <div>
                <h3 className="font-display text-[28px] font-light text-[#0F172A]">
                  Application Received
                </h3>
                <p className="text-[15px] text-[#475569] max-w-[460px] mx-auto mt-2">
                  Thank you, <strong className="font-medium text-[#0F172A]">{receipt.studentName}</strong>. Your application request for{' '}
                  <strong className="font-medium text-[#0F172A]">{receipt.collegeName}</strong> has been saved with Phoenix Education
                  Consultancy.
                </p>
              </div>
              <div className="bg-[#FAF7F2] rounded-[16px] p-5 max-w-[460px] mx-auto text-left space-y-2.5 text-[14px]">
                <div className="flex justify-between gap-3">
                  <span className="text-[#475569]">Reference ID</span>
                  <span className="font-mono font-medium text-[#064E3B]">{receipt.refId}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#475569]">Course</span>
                  <span className="font-medium text-[#0F172A] text-right">{receipt.course}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#475569]">Intake</span>
                  <span className="font-medium text-[#0F172A]">{receipt.intake}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#475569]">Submitted</span>
                  <span className="font-medium text-[#0F172A]">{receipt.submittedAt}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#064E3B] hover:bg-[#053E2F] text-white font-medium px-8 py-3 rounded-full text-[15px] transition-colors cursor-pointer w-full sm:w-auto"
              >
                Done &amp; Browse More Colleges
              </button>
            </div>
          )}
        </div>

        {/* Bottom Action Bar */}
        {step === 'briefing' && (
          <div className="bg-[#FAF7F2] px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[13px] sm:text-[13.5px] text-[#475569] text-center sm:text-left">
              Need help evaluating your cutoff for{' '}
              <span className="font-medium text-[#0F172A]">{college.shortName}</span>?
            </div>
            <button
              type="button"
              onClick={() => setStep('apply')}
              className="w-full sm:w-auto bg-[#C2410C] hover:bg-[#9A3412] text-white font-medium text-[14.5px] sm:text-[15px] px-7 py-3 rounded-full transition-colors cursor-pointer"
            >
              {existingApplication ? 'Submit Another Course Request' : 'Apply Now via Phoenix'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
