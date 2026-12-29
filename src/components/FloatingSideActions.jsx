import React, { useState } from 'react';
import { X, Send, CheckCircle2, GraduationCap, MessageSquare } from 'lucide-react';
import { PROGRAMS } from '../data/schoolData';

export default function FloatingSideActions() {
  const [activeModal, setActiveModal] = useState(null); // 'admission' | 'enquiry' | null
  const [form, setForm] = useState({
    name: '',
    parentOrSubject: '',
    phone: '',
    email: '',
    programme: PROGRAMS[0].title,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const openModal = (type) => {
    setActiveModal(type);
    setSubmitted(false);
    setErrors({});
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim()))
      next.phone = 'Valid phone required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Valid email required';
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
    <>
      {/* Fixed Right-Edge Action Buttons */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => openModal('admission')}
          className="bg-[#F28C28] hover:bg-[#D97719] text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase px-2 py-3 sm:px-3 sm:py-4 rounded-l-xl shadow-[0_8px_24px_rgba(242,140,40,0.4)] transition-all flex items-center gap-1.5 sm:gap-2 [writing-mode:vertical-rl] rotate-180"
        >
          <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-90" />
          <span>Admission Now</span>
        </button>

        <button
          type="button"
          onClick={() => openModal('enquiry')}
          className="bg-[#FFF3E6] hover:bg-[#FFE5C8] text-[#171717] text-[10px] sm:text-xs font-bold tracking-wider uppercase px-2 py-3 sm:px-3 sm:py-4 rounded-l-xl shadow-[0_8px_24px_rgba(242,140,40,0.22)] border border-[#F28C28]/40 transition-all flex items-center gap-1.5 sm:gap-2 [writing-mode:vertical-rl] rotate-180"
        >
          <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-90 text-[#F28C28]" />
          <span>Enquiry Now</span>
        </button>
      </div>

      {/* Modal Form */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-black/5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F5F6F8] hover:bg-[#171717] text-[#171717] hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-1">
              {activeModal === 'admission' ? 'Admissions 2027–2028' : 'Quick Enquiry'}
            </span>
            <h3 className="text-2xl font-extrabold text-[#171717] mb-1">
              {activeModal === 'admission' ? 'Admission Form' : 'Enquiry Form'}
            </h3>
            <p className="text-xs text-[#777777] mb-5">
              {activeModal === 'admission'
                ? 'Apply for Pre-KG to Grade XII at Vani Vidyalaya.'
                : 'Have a question? Send us a message and we will respond promptly.'}
            </p>

            {submitted ? (
              <div className="bg-[#F5F6F8] rounded-2xl p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#F28C28] mx-auto mb-3" />
                <div className="text-base font-bold text-[#171717] mb-1">
                  {activeModal === 'admission' ? 'Application Received' : 'Enquiry Sent'}
                </div>
                <p className="text-xs text-[#777777]">
                  Thank you, {form.name}. Our team will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={
                      activeModal === 'admission' ? 'Student Name *' : 'Your Name *'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-600 mt-0.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    value={form.parentOrSubject}
                    onChange={(e) =>
                      setForm({ ...form, parentOrSubject: e.target.value })
                    }
                    placeholder={
                      activeModal === 'admission' ? 'Parent Name' : 'Subject'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone Number *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-600 mt-0.5">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-0.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                {activeModal === 'admission' ? (
                  <select
                    value={form.programme}
                    onChange={(e) => setForm({ ...form, programme: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                  >
                    {PROGRAMS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.grades})
                      </option>
                    ))}
                  </select>
                ) : (
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Your Message / Query"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                  />
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F28C28] hover:bg-[#D97719] text-white text-sm font-bold py-3 rounded-full transition-colors shadow-[0_8px_20px_rgba(242,140,40,0.3)]"
                >
                  <span>
                    {activeModal === 'admission' ? 'Submit Admission' : 'Send Enquiry'}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
