'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ChairmanMessage() {
  const sigRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const path = sigRef.current;
    if (!path) return;

    const len = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: len,
      strokeDashoffset: prefersReduced ? 0 : len,
    });

    if (prefersReduced) return;

    const anim = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 88%',
        once: true,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <section className="relative z-10 py-20 lg:py-28 bg-[#FBFCFA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#0F4C5C]/15 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/4] bg-[#0F4C5C]/5">
              <img
                src="/img/vani vidyalaya school md Dr. G. Ra. Gokul - best cbse school in chennai.webp"
                alt="Dr. G. Ra. Gokul, Chairman & Managing Director"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C5C] mb-3">
              From the Chairman&apos;s Desk
            </span>
            <blockquote className="text-xl sm:text-2xl font-bold text-[#17252A] leading-relaxed mb-5">
              “Education is not merely the pursuit of academic scores; it is the
              quiet sculpting of character, compassion, and resilience.”
            </blockquote>
            <p className="text-sm sm:text-base text-[#17252A]/75 leading-relaxed mb-7">
              Guided by the timeless principles of our founder trustees, we remain
              dedicated to nurturing scholars who balance heritage with global
              readiness.
            </p>

            {/* Drawn Signature Line */}
            <svg
              width="180"
              height="36"
              viewBox="0 0 180 36"
              fill="none"
              className="mb-3"
              aria-hidden="true"
            >
              <path
                ref={sigRef}
                d="M4 26 C26 6, 40 30, 62 16 C82 4, 96 28, 122 18 C142 10, 158 22, 174 14"
                stroke="#B3254A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="text-lg font-extrabold text-[#17252A]">
              Dr. G. Ra. Gokul
            </div>
            <div className="text-xs font-semibold text-[#3F7D4E] uppercase tracking-wider mt-0.5">
              Chairman &amp; Managing Director
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
