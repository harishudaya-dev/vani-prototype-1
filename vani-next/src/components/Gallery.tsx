'use client';

import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ZoomIn } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PHOTOS = [
  {
    src: '/img/co curricular/vani vidyalaya school Bharatanatyam class - best cbse school in chennai.webp',
    title: 'Bharatanatyam Classical Arts',
    category: 'Cultural',
  },
  {
    src: '/img/co curricular/vani vidyalaya school karate team - best cbse school in chennai.webp',
    title: 'Karate & Self-Defence',
    category: 'Sports',
  },
  {
    src: '/img/co curricular/vani vidyalaya school cricket team - best cbse school in chennai.webp',
    title: 'Cricket Practice',
    category: 'Sports',
  },
  {
    src: '/img/co curricular/vani vidyalaya school silambam class- best cbse school in chennai.webp',
    title: 'Traditional Silambam',
    category: 'Cultural',
  },
  {
    src: '/img/co curricular/vani vidyalaya school yoga class - best cbse school in chennai.webp',
    title: 'Yoga & Mindfulness',
    category: 'Wellness',
  },
  {
    src: '/img/recent_news/vani_sports-day/nik_1946.webp',
    title: 'Annual Sports Day',
    category: 'Sports',
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [viewer, setViewer] = useState<(typeof PHOTOS)[0] | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'Cultural', 'Sports', 'Wellness'];
  const items =
    filter === 'All' ? PHOTOS : PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stripRef.current) return;

    const anim = gsap.to(stripRef.current, {
      xPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: stripRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [filter]);

  return (
    <section id="gallery" className="relative z-10 py-20 lg:py-28 bg-[#FBFCFA] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C5C] mb-2">
              Moments in Frame
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17252A]">
              School Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  filter === cat
                    ? 'bg-[#0F4C5C] text-[#FBFCFA]'
                    : 'bg-[#0F4C5C]/10 text-[#17252A] hover:bg-[#0F4C5C]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Photo Strip Driven by Scroll */}
      <div ref={stripRef} className="flex gap-5 px-4 sm:px-8 w-max">
        {items.map((photo) => (
          <button
            key={photo.title}
            type="button"
            onClick={() => setViewer(photo)}
            className="group relative w-72 sm:w-96 aspect-[4/3] rounded-3xl overflow-hidden shrink-0 bg-[#17252A] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <img
              src={photo.src}
              alt={photo.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17252A]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F2B705]">
                  {photo.category}
                </span>
                <div className="text-sm font-bold text-[#FBFCFA]">{photo.title}</div>
              </div>
              <ZoomIn className="w-5 h-5 text-[#FBFCFA]" />
            </div>
          </button>
        ))}
      </div>

      {/* Full-Screen Viewer */}
      {viewer && (
        <div
          className="fixed inset-0 z-50 bg-[#17252A]/95 flex items-center justify-center p-4"
          onClick={() => setViewer(null)}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewer(null)}
              aria-label="Close full-screen viewer"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-[#F2B705] text-white hover:text-[#17252A] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={viewer.src}
              alt={viewer.title}
              className="w-full max-h-[82vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
