'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

const HEADLINE_WORDS = ['Every', 'child', 'begins', 'as', 'a', 'dot.'];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Kolam dots appear & connect
      tl.from('.kolam-dot', {
        scale: 0,
        opacity: 0,
        stagger: 0.06,
        duration: 0.35,
      })
        .from(
          '.kolam-stroke',
          {
            strokeDashoffset: 320,
            duration: 0.9,
          },
          '-=0.15'
        )
        // 2. Arch student photo reveals
        .from(
          '.hero-arch',
          {
            clipPath: 'inset(100% 0% 0% 0%)',
            opacity: 0,
            duration: 0.85,
          },
          '-=0.5'
        )
        // 3. Headline words rise one by one
        .from(
          '.hero-word',
          {
            y: 34,
            opacity: 0,
            stagger: 0.09,
            duration: 0.6,
          },
          '-=0.55'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative min-h-[92vh] pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#0F4C5C] text-[#FBFCFA] overflow-hidden flex items-center"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Kolam Motif + Rising Word Headline */}
          <div className="lg:col-span-7">
            {/* Connecting Kolam Dots SVG */}
            <svg
              width="180"
              height="64"
              viewBox="0 0 180 64"
              fill="none"
              className="mb-6"
              aria-hidden="true"
            >
              <path
                className="kolam-stroke"
                d="M16 32 C40 8, 64 56, 90 32 C116 8, 140 56, 164 32"
                stroke="#F2B705"
                strokeWidth="2"
                strokeDasharray="320"
                strokeDashoffset="0"
              />
              {[16, 53, 90, 127, 164].map((cx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={32}
                  r={4}
                  fill="#F2B705"
                  className="kolam-dot"
                />
              ))}
            </svg>

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#F2B705] mb-4">
              Vani Vidyalaya • K.K. Nagar West, Chennai
            </p>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.06] mb-6 flex flex-wrap gap-x-3.5 gap-y-1">
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={idx} className="overflow-hidden inline-block">
                  <span
                    className={`hero-word inline-block ${
                      word === 'dot.' ? 'text-[#F2B705]' : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p className="text-base sm:text-lg text-[#FBFCFA]/80 max-w-xl leading-relaxed mb-9">
              From a single point of curiosity, we weave together CBSE academic
              rigour, Indian cultural values, and joyful discovery.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2.5 bg-[#F2B705] hover:bg-[#FBFCFA] text-[#17252A] font-bold px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Apply for 2027–28</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-[#FBFCFA]/30 hover:border-[#F2B705] text-[#FBFCFA] font-semibold px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Our Philosophy</span>
              </a>
            </div>
          </div>

          {/* Right: Arch-Shaped Student Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="hero-arch relative w-full max-w-md aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border-4 border-[#F2B705]/40 bg-[#17252A]">
              <img
                src="/img/vani vidyalaya school students - best cbse school in chennai.webp"
                alt="Vani Vidyalaya students"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
