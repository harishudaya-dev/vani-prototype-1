import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Facts() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.fact-num').forEach((el) => {
        const target = parseInt(el.dataset.target || '0', 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="facts"
      ref={ref}
      className="bg-[#FBFCFA] text-[#17252A] px-6 sm:px-12 lg:px-16 py-24 lg:py-32 border-b-2 border-[#0F4C5C]"
    >
      <p className="max-w-5xl text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.2]">
        Since <span className="text-[#0F4C5C]">2002</span>,{' '}
        <span className="text-[#B3254A]">
          <span className="fact-num" data-target="24">24</span>+
        </span>{' '}
        years of excellence,{' '}
        <span className="text-[#3F7D4E]">
          <span className="fact-num" data-target="100">100</span>%
        </span>{' '}
        CBSE pass, top score{' '}
        <span className="text-[#0F4C5C]">
          <span className="fact-num" data-target="491">491</span>/500
        </span>
        , and{' '}
        <span className="text-[#B3254A]">
          <span className="fact-num" data-target="5">5</span>+
        </span>{' '}
        sister institutions.
      </p>
    </section>
  );
}
