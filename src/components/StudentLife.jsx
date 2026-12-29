import React from 'react';
import { BookOpen, Trophy, ShieldCheck, GraduationCap, ArrowRight } from 'lucide-react';
import { STUDENT_LIFE_ASSETS } from '../data/schoolData';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Activity-Based Learning',
    sub: 'Learn Beyond Classrooms',
  },
  {
    icon: Trophy,
    title: 'Holistic Development',
    sub: 'Excel in Every Arena',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Inclusive Campus',
    sub: 'A Home Away From Home',
  },
];

export default function StudentLife() {
  return (
    <section
      id="student-life"
      className="relative py-20 lg:py-28 bg-gradient-to-br from-[#FFF9F3] via-white to-[#F5F6F8] overflow-hidden"
    >
      {/* Subtle decorative accents */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F28C28]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#171717]/[0.03] blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Layered Tilted Photo Collage */}
          <div className="lg:col-span-6 relative py-6">
            {/* Floating Motto Ribbon */}
            <div className="inline-flex items-center gap-2 bg-[#171717] text-white text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-full shadow-lg mb-5 lg:absolute lg:-top-2 lg:left-4 lg:z-20">
              <span className="w-2 h-2 rounded-full bg-[#F28C28]" />
              Together Towards a Brighter Future
            </div>

            {/* Main Tilted Frame */}
            <div className="reveal-image relative rounded-3xl overflow-hidden border-[6px] border-white shadow-[0_28px_65px_rgba(0,0,0,0.14)] aspect-[4/3] lg:rotate-[-2deg] transition-transform duration-500 hover:rotate-0">
              <img
                src={STUDENT_LIFE_ASSETS.mainImage}
                alt="Vani Vidyalaya Students"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Secondary Tilted Card */}
            <div className="hidden sm:block absolute -bottom-4 right-2 lg:-right-4 w-52 lg:w-60 rounded-2xl overflow-hidden border-[5px] border-white shadow-[0_22px_50px_rgba(0,0,0,0.18)] lg:rotate-[3deg] transition-transform duration-500 hover:rotate-0 z-20">
              <img
                src={STUDENT_LIFE_ASSETS.secondaryImage}
                alt="Campus Learning"
                className="w-full h-36 lg:h-40 object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial Content + 3 Pillar Cards */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-5">
              <span className="inline-flex items-center gap-2 bg-[#171717] text-white text-xs font-bold uppercase tracking-[0.16em] px-4 py-2 rounded-full">
                <GraduationCap className="w-4 h-4 text-[#F28C28]" />
                Discover Student Life
              </span>
              <span className="hidden sm:block h-px flex-1 bg-black/10" />
            </div>

            <h2 className="reveal-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] leading-[1.12] mb-5">
              Nurturing Curious, Compassionate &amp;{' '}
              <span className="text-[#F28C28]">Future-Ready Learners</span>
            </h2>

            <p className="text-[#777777] text-base sm:text-lg leading-relaxed mb-8">
              At Vani Vidyalaya, every school day blends rigorous CBSE academics with
              creative exploration, ethical grounding, and vibrant campus camaraderie.
              Students are encouraged to question, collaborate, and lead with confidence.
            </p>

            {/* 3-Column Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9">
              {PILLARS.map(({ icon: Icon, title, sub }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-5 border border-black/5 shadow-[0_10px_28px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300 text-center sm:text-left"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F28C28]/12 text-[#F28C28] flex items-center justify-center mx-auto sm:mx-0 mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-extrabold text-[#171717] leading-snug">
                    {title}
                  </div>
                  <div className="text-xs text-[#777777] mt-1">{sub}</div>
                </div>
              ))}
            </div>

            <a
              href="#campus-life"
              className="inline-flex items-center gap-3 bg-[#171717] hover:bg-[#F28C28] text-white font-semibold px-7 py-3.5 rounded-full transition-colors duration-300 shadow-[0_12px_28px_rgba(23,23,23,0.18)]"
            >
              <span>Explore More</span>
              <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
