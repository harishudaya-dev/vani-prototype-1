'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Facts() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.fact-count').forEach((el) => {
        const target = parseInt(el.dataset.target || '0', 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-20 lg:py-28 bg-[#FBFCFA] border-b border-[#0F4C5C]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.35] text-[#17252A]">
          Since{' '}
          <span className="text-[#0F4C5C] font-extrabold">2002</span>, over{' '}
          <span className="text-[#B3254A] font-extrabold">
            <span className="fact-count" data-target="24">24</span>+
          </span>{' '}
          years of nurturing curious minds with a{' '}
          <span className="text-[#3F7D4E] font-extrabold">
            <span className="fact-count" data-target="100">100</span>%
          </span>{' '}
          CBSE pass record, a top score of{' '}
          <span className="text-[#0F4C5C] font-extrabold">
            <span className="fact-count" data-target="491">491</span>/500
          </span>
          , and{' '}
          <span className="text-[#B3254A] font-extrabold">
            <span className="fact-count" data-target="5">5</span>+
          </span>{' '}
          sister institutions.
        </p>
      </div>
    </section>
  );
}
