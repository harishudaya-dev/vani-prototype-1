'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

const GRADES = [
  'Pre-KG',
  'LKG / UKG',
  'Grades I – V',
  'Grades VI – VIII',
  'Grades IX – X',
  'Grades XI – XII',
];

export default function AdmissionLetter() {
  const [form, setForm] = useState({
    parentName: '',
    childName: '',
    grade: GRADES[0],
    phone: '',
    email: '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.parentName.trim()) next.parentName = 'Parent name is required.';
    if (!form.childName.trim()) next.childName = 'Child name is required.';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    if (!form.consent) next.consent = 'Please confirm consent to proceed.';
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section id="admissions" className="relative z-10 py-20 lg:py-28 bg-[#FBFCFA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#B3254A] mb-2">
            Admissions 2027–28
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A]">
            Admission Letter
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0F4C5C]/20">
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 text-[#3F7D4E] mx-auto mb-4" />
              <h3 className="text-2xl font-extrabold text-[#17252A] mb-2">
                Admission Enquiry Submitted
              </h3>
              <p className="text-sm sm:text-base text-[#17252A]/75 max-w-md mx-auto mb-6">
                Thank you, {form.parentName}. We have recorded your enquiry for{' '}
                {form.childName} ({form.grade}) and will contact you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    parentName: '',
                    childName: '',
                    grade: GRADES[0],
                    phone: '',
                    email: '',
                    message: '',
                    consent: false,
                  });
                }}
                className="text-sm font-bold text-[#0F4C5C] underline"
              >
                Submit another letter
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6 text-base sm:text-lg leading-loose text-[#17252A]">
              <p className="font-semibold text-[#0F4C5C]">
                To the Principal, Vani Vidyalaya Senior Secondary &amp; Junior College,
              </p>

              <p>
                I,{' '}
                <input
                  type="text"
                  aria-label="Parent Name"
                  placeholder="Parent Name *"
                  value={form.parentName}
                  onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                  className="inline-block w-52 sm:w-64 border-b-2 border-[#0F4C5C]/40 focus:border-[#0F4C5C] bg-transparent px-1 py-0.5 font-bold text-[#17252A] focus:outline-none"
                />
                , would like to apply for admission for my child{' '}
                <input
                  type="text"
                  aria-label="Child Name"
                  placeholder="Child Name *"
                  value={form.childName}
                  onChange={(e) => setForm({ ...form, childName: e.target.value })}
                  className="inline-block w-52 sm:w-64 border-b-2 border-[#0F4C5C]/40 focus:border-[#0F4C5C] bg-transparent px-1 py-0.5 font-bold text-[#17252A] focus:outline-none"
                />{' '}
                into{' '}
                <select
                  aria-label="Grade"
                  value={form.grade}
                  onChange={(e) => setForm({ ...form, grade: e.target.value })}
                  className="inline-block border-b-2 border-[#0F4C5C]/40 focus:border-[#0F4C5C] bg-transparent px-1 py-0.5 font-bold text-[#0F4C5C] focus:outline-none"
                >
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>{' '}
                for the academic year 2027–28.
              </p>

              {(errors.parentName || errors.childName) && (
                <p className="text-xs text-[#B3254A] font-semibold">
                  {errors.parentName || errors.childName}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#17252A]/70 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 94455 04543"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FBFCFA] border border-[#0F4C5C]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#B3254A] mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#17252A]/70 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="parent@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FBFCFA] border border-[#0F4C5C]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#B3254A] mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#17252A]/70 mb-1">
                  Message (Optional)
                </label>
                <textarea
                  rows={2}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Any questions or preferred visit date..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FBFCFA] border border-[#0F4C5C]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]"
                />
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-[#17252A]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-1 accent-[#0F4C5C]"
                  />
                  <span>
                    I consent to Vani Vidyalaya contacting me regarding admissions
                    for 2027–28.
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-xs text-[#B3254A] mt-1">{errors.consent}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2.5 bg-[#0F4C5C] hover:bg-[#17252A] text-[#FBFCFA] font-bold text-sm px-8 py-3.5 rounded-full transition-colors"
              >
                <span>Send Admission Letter</span>
                <Send className="w-4 h-4 text-[#F2B705]" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
