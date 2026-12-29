import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FAQS, PROGRAMS } from '../data/schoolData';

export default function FaqAdmissions() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [form, setForm] = useState({
    parentName: '',
    studentName: '',
    programme: PROGRAMS[0].title,
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const activeFaq = FAQS[activeIdx];
  const otherFaqs = FAQS.map((f, idx) => ({ ...f, idx })).filter(
    (f) => f.idx !== activeIdx
  );

  const validate = () => {
    const next = {};
    if (!form.parentName.trim()) next.parentName = 'Parent name is required';
    if (!form.studentName.trim()) next.studentName = 'Student name is required';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim()))
      next.phone = 'Enter a valid phone number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address';
    return next;
  };

  const handleSubmit = (e) => {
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
    <section id="admissions" className="py-16 lg:py-24 bg-[#FFF7EE]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Mild Soft Orange Gradient Chat-Style FAQ Card */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#FFF3E6] via-[#FFE5C8] to-[#FFD5A8] text-[#171717] rounded-3xl p-7 sm:p-10 flex flex-col justify-between border border-[#F28C28]/25">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-7 text-[#171717]">
                Frequently Asked Questions
              </h2>

              {/* Active Question Bubble (Right) */}
              <div className="flex justify-end mb-4">
                <div className="bg-[#F28C28] text-white font-bold text-sm sm:text-base px-5 py-3.5 rounded-2xl rounded-br-sm max-w-md shadow-sm">
                  {activeFaq.q}
                </div>
              </div>

              {/* Active Answer Bubble (Left) */}
              <div className="flex justify-start mb-8">
                <div className="bg-white text-[#171717] text-sm leading-relaxed px-5 py-4 rounded-2xl rounded-bl-sm max-w-md shadow-sm">
                  {activeFaq.a}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs text-[#171717]/70 font-semibold mb-3">
                Ask us another question
              </div>
              <div className="space-y-2.5">
                {otherFaqs.map((faq) => (
                  <button
                    key={faq.q}
                    type="button"
                    onClick={() => setActiveIdx(faq.idx)}
                    className="w-full text-left px-5 py-3 rounded-full border border-[#F28C28] bg-white/60 hover:bg-[#F28C28] hover:text-white text-xs sm:text-sm font-semibold text-[#171717] transition-colors"
                  >
                    {faq.q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: White Underline Admissions Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl border-t-4 border-[#F28C28] p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] mb-2">
              Admissions 2027–2028
            </h3>
            <p className="text-xs sm:text-sm text-[#777777] mb-7">
              Share your details and our admissions counsellor will reach out to
              schedule a campus tour.
            </p>

            {submitted ? (
              <div className="bg-[#FFF7EE] rounded-2xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#F28C28] mx-auto mb-4" />
                <h4 className="text-xl font-bold text-[#171717] mb-2">
                  Enquiry Received
                </h4>
                <p className="text-sm text-[#777777] mb-6">
                  Thank you, {form.parentName}. Our admissions team will contact you
                  shortly regarding {form.programme} for {form.studentName}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      parentName: '',
                      studentName: '',
                      programme: PROGRAMS[0].title,
                      phone: '',
                      email: '',
                    });
                  }}
                  className="text-sm font-bold text-[#F28C28] hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label className="block text-sm font-extrabold text-[#171717] mb-1">
                    My name is *
                  </label>
                  <input
                    type="text"
                    value={form.parentName}
                    onChange={(e) =>
                      setForm({ ...form, parentName: e.target.value })
                    }
                    placeholder="Parent name"
                    className="w-full py-2 border-b-2 border-[#F28C28] bg-transparent text-sm text-[#171717] focus:outline-none"
                  />
                  {errors.parentName && (
                    <p className="text-xs text-red-600 mt-1">{errors.parentName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-extrabold text-[#171717] mb-1">
                    and my child&apos;s name is *
                  </label>
                  <input
                    type="text"
                    value={form.studentName}
                    onChange={(e) =>
                      setForm({ ...form, studentName: e.target.value })
                    }
                    placeholder="Student name"
                    className="w-full py-2 border-b-2 border-[#F28C28] bg-transparent text-sm text-[#171717] focus:outline-none"
                  />
                  {errors.studentName && (
                    <p className="text-xs text-red-600 mt-1">{errors.studentName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-extrabold text-[#171717] mb-1">
                    I am interested in
                  </label>
                  <select
                    value={form.programme}
                    onChange={(e) => setForm({ ...form, programme: e.target.value })}
                    className="w-full py-2 border-b-2 border-[#F28C28] bg-transparent text-sm text-[#171717] focus:outline-none"
                  >
                    {PROGRAMS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.grades})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-extrabold text-[#171717] mb-1">
                    Please call me on *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full py-2 border-b-2 border-[#F28C28] bg-transparent text-sm text-[#171717] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-extrabold text-[#171717] mb-1">
                    or write to me at *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="parent@example.com"
                    className="w-full py-2 border-b-2 border-[#F28C28] bg-transparent text-sm text-[#171717] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F28C28] hover:bg-[#D97719] text-[#171717] hover:text-white font-extrabold text-sm py-3.5 rounded-full transition-colors mt-3"
                >
                  Submit Admission Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
