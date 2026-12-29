import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PHOTOS = [
  {
    src: '/img/co curricular/vani vidyalaya school Bharatanatyam class - best cbse school in chennai.webp',
    title: 'Bharatanatyam',
  },
  {
    src: '/img/co curricular/vani vidyalaya school karate team - best cbse school in chennai.webp',
    title: 'Karate Team',
  },
  {
    src: '/img/co curricular/vani vidyalaya school cricket team - best cbse school in chennai.webp',
    title: 'Cricket Practice',
  },
  {
    src: '/img/co curricular/vani vidyalaya school silambam class- best cbse school in chennai.webp',
    title: 'Silambam',
  },
  {
    src: '/img/co curricular/vani vidyalaya school yoga class - best cbse school in chennai.webp',
    title: 'Yoga',
  },
];

export default function Gallery() {
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !trackRef.current) return;

    const anim = gsap.to(trackRef.current, {
      xPercent: -18,
      ease: 'none',
      scrollTrigger: {
        trigger: trackRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <section
      id="gallery"
      className="bg-[#FBFCFA] text-[#17252A] py-20 lg:py-28 overflow-hidden border-b-2 border-[#0F4C5C]"
    >
      <div className="px-6 sm:px-12 lg:px-16 mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C5C]">
          School Gallery
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">
          Hanging on Strings
        </h2>
      </div>

      {/* String Line */}
      <div className="border-t-2 border-[#17252A] relative">
        <div ref={trackRef} className="flex gap-8 px-6 sm:px-12 w-max pt-6">
          {PHOTOS.map((p, idx) => (
            <div
              key={p.title}
              className={`w-72 sm:w-80 shrink-0 relative ${
                idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
              }`}
            >
              {/* Hanging String */}
              <div className="w-0.5 h-6 bg-[#17252A] mx-auto -mt-6" />
              <div className="border-2 border-[#17252A] bg-white p-3">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.src}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-3 text-sm font-extrabold">{p.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
