import React, { useState } from 'react';
import { ArrowRight, Award, MapPin, Sparkles, X, Send, CheckCircle2 } from 'lucide-react';
import heroVideo from '../../img/🏫 24 Years of Excellence in Education! 🌟For over 24 years, Vani Vidyalaya has been nurturing you.mp4';
import { PROGRAMS } from '../data/schoolData';

export default function Hero() {
  const [showForm, setShowForm] = useState(true);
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
    if (!form.studentName.trim()) next.studentName = 'Required';
    if (!form.parentName.trim()) next.parentName = 'Required';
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
    <section
      id="hero"
      className="relative min-h-screen pt-52 pb-24 lg:pt-60 lg:pb-28 flex items-center overflow-hidden bg-[#171717]"
    >
      {/* Full-Screen Auto-Playing Muted Video Background */}
      <video
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Balanced Dark Editorial Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/65 to-[#171717]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Copy */}
          <div className={showForm ? 'lg:col-span-7' : 'lg:col-span-8'}>
            <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F28C28]" />
              CBSE Senior Secondary &amp; Junior College • Chennai
            </div>

            <h1 className="hero-stagger text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
              Shaping Curious Minds Into{' '}
              <span className="text-[#F28C28]">Confident Leaders</span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
              Over 25 years of academic distinction, values-driven education, and
              holistic development in K.K. Nagar, Chennai—under the Meenakshi Group
              of Institutions.
            </p>

            {/* Quick Credential Pills */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 mb-9 text-xs font-semibold text-white">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/35 backdrop-blur-md border border-white/15">
                <Award className="w-4 h-4 text-[#F28C28]" />
                100% CBSE Results
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/35 backdrop-blur-md border border-white/15">
                <Sparkles className="w-4 h-4 text-[#F28C28]" />
                Pre-KG to Grade XII
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/35 backdrop-blur-md border border-white/15">
                <MapPin className="w-4 h-4 text-[#F28C28]" />
                K.K. Nagar, Chennai
              </span>
            </div>

            {/* CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-4">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2.5 bg-[#F28C28] hover:bg-[#D97719] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 shadow-[0_12px_30px_rgba(242,140,40,0.38)]"
              >
                <span>Admissions 2027–28</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#programs"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/25 font-semibold px-7 py-3.5 rounded-full transition-all duration-300"
              >
                <span>Explore Programs</span>
              </a>
            </div>
          </div>

          {/* Right: Dismissible Admissions 2027-2028 Form (Visible on Refresh) */}
          {showForm && (
            <div className="lg:col-span-5">
              <div className="relative max-w-md lg:ml-auto bg-white text-[#171717] rounded-3xl p-6 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.4)] border border-black/5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="Close admission form"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F5F6F8] hover:bg-[#171717] text-[#171717] hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-1">
                  Enquire Now
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#171717] mb-1">
                  Admissions 2027–2028
                </h2>
                <p className="text-xs text-[#777777] mb-5">
                  Fill in your details to schedule a campus tour.
                </p>

                {submitted ? (
                  <div className="bg-[#F5F6F8] rounded-2xl p-6 text-center">
                    <CheckCircle2 className="w-10 h-10 text-[#F28C28] mx-auto mb-3" />
                    <div className="text-base font-bold text-[#171717] mb-1">
                      Enquiry Submitted
                    </div>
                    <p className="text-xs text-[#777777]">
                      Thank you, {form.parentName}. Our admissions team will reach out shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          value={form.studentName}
                          onChange={(e) =>
                            setForm({ ...form, studentName: e.target.value })
                          }
                          placeholder="Student Name *"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                        />
                        {errors.studentName && (
                          <p className="text-[11px] text-red-600 mt-0.5">{errors.studentName}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          value={form.parentName}
                          onChange={(e) =>
                            setForm({ ...form, parentName: e.target.value })
                          }
                          placeholder="Parent Name *"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-black/5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F28C28]"
                        />
                        {errors.parentName && (
                          <p className="text-[11px] text-red-600 mt-0.5">{errors.parentName}</p>
                        )}
                      </div>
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

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#F28C28] hover:bg-[#D97719] text-white text-sm font-bold py-3 rounded-full transition-colors shadow-[0_8px_20px_rgba(242,140,40,0.3)]"
                    >
                      <span>Submit Enquiry</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
