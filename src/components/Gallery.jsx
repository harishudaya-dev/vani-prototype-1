import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, HAPPENINGS, CAMPUS_FACILITIES } from '../data/schoolData';

// Combine authentic school images for rich automatic rotation across the 8 collage slots
const ALL_PHOTOS = [
  ...GALLERY_ITEMS,
  ...HAPPENINGS.map((h) => ({ src: h.image, title: h.title, category: h.category })),
  ...CAMPUS_FACILITIES.map((c) => ({ src: c.image, title: c.title, category: c.category })),
];

function CollageTile({ startIndex, className = '', onOpen }) {
  const [idx, setIdx] = useState(startIndex % ALL_PHOTOS.length);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 3) % ALL_PHOTOS.length);
    }, 3800 + (startIndex % 4) * 700);
    return () => clearInterval(interval);
  }, [startIndex]);

  const item = ALL_PHOTOS[idx];

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={`group relative overflow-hidden rounded-2xl bg-[#F5F6F8] text-left focus:outline-none focus:ring-2 focus:ring-[#F28C28] min-h-0 ${className}`}
    >
      <img
        key={item.src}
        src={item.src}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
          {item.category}
        </span>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <span className="text-xs sm:text-sm font-bold text-white line-clamp-1">
            {item.title}
          </span>
          <ZoomIn className="w-4 h-4 text-white shrink-0" />
        </div>
      </div>
    </button>
  );
}

export default function Gallery() {
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <section id="gallery" className="pt-10 pb-14 lg:pt-12 lg:pb-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#F28C28] mb-2">
            Moments in Frame
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717]">
            School Gallery
          </h2>
          <p className="text-[#777777] mt-3 text-sm sm:text-base">
            Glimpses of cultural artistry, sporting spirit, and everyday joy at
            Vani Vidyalaya.
          </p>
        </div>

        {/* Asymmetric 2-Row Bento Photo Collage (Auto-Rotating) */}
        <div className="space-y-3 sm:space-y-4">
          {/* Row 1: 4 cols | 5 cols | 3 cols (2 stacked) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:h-[300px] lg:h-[340px]">
            <CollageTile
              startIndex={0}
              onOpen={setLightboxImg}
              className="md:col-span-4 h-56 md:h-full"
            />
            <CollageTile
              startIndex={1}
              onOpen={setLightboxImg}
              className="md:col-span-5 h-56 md:h-full"
            />
            <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-3 sm:gap-4 h-44 md:h-full">
              <CollageTile startIndex={2} onOpen={setLightboxImg} className="h-full" />
              <CollageTile startIndex={3} onOpen={setLightboxImg} className="h-full" />
            </div>
          </div>

          {/* Row 2: 3 cols (2 stacked) | 5 cols | 4 cols */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:h-[300px] lg:h-[340px]">
            <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-1 md:grid-rows-2 gap-3 sm:gap-4 h-44 md:h-full">
              <CollageTile startIndex={4} onOpen={setLightboxImg} className="h-full" />
              <CollageTile startIndex={5} onOpen={setLightboxImg} className="h-full" />
            </div>
            <CollageTile
              startIndex={6}
              onOpen={setLightboxImg}
              className="md:col-span-5 h-56 md:h-full"
            />
            <CollageTile
              startIndex={7}
              onOpen={setLightboxImg}
              className="md:col-span-4 h-56 md:h-full"
            />
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#171717]/75 hover:bg-[#F28C28] text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[75vh] object-contain bg-[#171717]"
            />
            <div className="p-4 sm:p-5 flex items-center justify-between bg-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                  {lightboxImg.category}
                </span>
                <h3 className="text-lg font-bold text-[#171717]">{lightboxImg.title}</h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
