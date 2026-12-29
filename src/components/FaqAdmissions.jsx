import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Send } from 'lucide-react';
import { FAQS, PROGRAMS } from '../data/schoolData';

export default function FaqAdmissions() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    programme: PROGRAMS[0].title,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.studentName.trim()) next.studentName = 'Student name is required';
    if (!form.parentName.trim()) next.parentName = 'Parent name is required';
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
    <section id="admissions" className="py-20 lg:py-28 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: FAQs */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-3">
              Have Questions?
            </span>
            <h2 className="reveal-heading text-3xl sm:text-4xl font-extrabold text-[#171717] mb-8">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-2xl border border-black/5 overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.03)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                    >
                      <span className="font-bold text-[#171717] text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#F28C28] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-[#777777] leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Admissions Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.07)] border border-black/5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-2">
                Enquiry Form
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] mb-2">
                Admissions 2027–2028
              </h3>
              <p className="text-sm text-[#777777] mb-7">
                Share your details below and our admissions counsellor will reach out
                to schedule a campus tour.
              </p>

              {submitted ? (
                <div className="bg-[#F5F6F8] rounded-2xl p-8 text-center">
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
                        studentName: '',
                        parentName: '',
                        phone: '',
                        email: '',
                        programme: PROGRAMS[0].title,
                      });
                    }}
                    className="text-sm font-bold text-[#F28C28] hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#171717] mb-1.5">
                        Student Name *
                      </label>
                      <input
                        type="text"
                        value={form.studentName}
                        onChange={(e) =>
                          setForm({ ...form, studentName: e.target.value })
                        }
                        placeholder="Enter student name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                      />
                      {errors.studentName && (
                        <p className="text-xs text-red-600 mt-1">{errors.studentName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#171717] mb-1.5">
                        Parent Name *
                      </label>
                      <input
                        type="text"
                        value={form.parentName}
                        onChange={(e) =>
                          setForm({ ...form, parentName: e.target.value })
                        }
                        placeholder="Enter parent name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                      />
                      {errors.parentName && (
                        <p className="text-xs text-red-600 mt-1">{errors.parentName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#171717] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#171717] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="parent@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5">
                      Programme Selection
                    </label>
                    <select
                      value={form.programme}
                      onChange={(e) => setForm({ ...form, programme: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title} ({p.grades})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F28C28] hover:bg-[#D97719] text-white font-semibold py-3.5 rounded-full transition-colors duration-300 shadow-[0_10px_25px_rgba(242,140,40,0.28)] mt-2"
                  >
                    <span>Submit Admission Enquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
