'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { label: 'Indian Values', detail: 'Rooted in empathy, respect, and cultural heritage.' },
  { label: 'Inclusive Classrooms', detail: 'Every learner supported with personal attention.' },
  { label: 'Academics & NCC', detail: 'CBSE rigour paired with discipline and leadership.' },
  { label: 'Arts & Sports', detail: 'Bharatanatyam, yoga, cricket, karate & silambam.' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.about-parallax-slow', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.about-parallax-fast', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative z-10 py-20 lg:py-28 bg-[#FBFCFA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Magazine Spread Photos */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 about-parallax-slow rounded-3xl overflow-hidden aspect-[3/4]">
              <img
                src="/img/abt.webp"
                alt="Inclusive classroom learning at Vani Vidyalaya"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 about-parallax-fast rounded-3xl overflow-hidden aspect-[3/4] mt-12">
              <img
                src="/img/co curricular/vani vidyalaya school Bharatanatyam class - best cbse school in chennai.webp"
                alt="Bharatanatyam and cultural arts"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#3F7D4E] mb-3">
              About Vani Vidyalaya
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A] leading-tight mb-6">
              Where Tradition Meets Tomorrow
            </h2>
            <p className="text-base sm:text-lg text-[#17252A]/80 leading-relaxed mb-8">
              At Vani Vidyalaya, education is a harmonious blend of academic
              excellence, inclusive classrooms, NCC leadership, classical arts,
              and spirited athletics—shaping grounded, future-ready citizens.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#0F4C5C]/15 pt-8">
              {PILLARS.map((p) => (
                <div key={p.label}>
                  <h3 className="text-base font-bold text-[#0F4C5C] mb-1">{p.label}</h3>
                  <p className="text-sm text-[#17252A]/75 leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
