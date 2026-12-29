import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-dot', { scale: 0, opacity: 0, stagger: 0.06, duration: 0.3 })
        .from('.hero-kolam-line', { strokeDashoffset: 360, duration: 0.8 }, '-=0.1')
        .from('.hero-arch-photo', { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.85 }, '-=0.45');
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="min-h-screen bg-[#0F4C5C] text-[#FBFCFA] px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex items-center"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Giant Headline */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#F2B705] mb-6">
            Vani Vidyalaya • K.K. Nagar West, Chennai
          </p>
          <h1 className="text-5xl sm:text-7xl xl:text-8xl font-extrabold leading-[0.98] tracking-tight mb-8">
            Every child begins as a{' '}
            <span className="text-[#F2B705]">dot.</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#FBFCFA]/85 max-w-xl leading-relaxed">
            Senior Secondary &amp; Junior College (CBSE). Where curiosity connects
            into character, knowledge, and lifelong purpose.
          </p>
        </div>

        {/* Right: Dots Draw Kolam -> Arch-Shaped Photo */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <svg
            width="200"
            height="48"
            viewBox="0 0 200 48"
            fill="none"
            className="mb-4"
            aria-hidden="true"
          >
            <path
              className="hero-kolam-line"
              d="M12 24 C42 4, 70 44, 100 24 C130 4, 158 44, 188 24"
              stroke="#F2B705"
              strokeWidth="2.5"
              strokeDasharray="360"
              strokeDashoffset="0"
            />
            {[12, 56, 100, 144, 188].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy={24}
                r={4.5}
                fill="#F2B705"
                className="hero-dot"
              />
            ))}
          </svg>

          <div className="hero-arch-photo w-full max-w-md aspect-[4/5] rounded-t-full overflow-hidden border-4 border-[#F2B705]">
            <img
              src="/img/vani vidyalaya school students - best cbse school in chennai.webp"
              alt="Vani Vidyalaya students"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
