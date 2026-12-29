'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function KolamLine() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: prefersReduced ? 0 : length,
    });

    if (prefersReduced) return;

    const anim = gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 z-0 w-16 hidden lg:block opacity-25"
    >
      <svg
        viewBox="0 0 64 1200"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        <path
          ref={pathRef}
          d="M32 0 C32 90, 56 120, 32 180 C8 240, 56 300, 32 360 C8 420, 56 480, 32 540 C8 600, 56 660, 32 720 C8 780, 56 840, 32 900 C8 960, 56 1020, 32 1080 C8 1140, 32 1170, 32 1200"
          stroke="#0F4C5C"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
