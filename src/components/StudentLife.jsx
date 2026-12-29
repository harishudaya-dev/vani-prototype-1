import React from 'react';
import { STUDENT_LIFE_ASSETS } from '../data/schoolData';

const PILLARS = [
  {
    title: 'Activity-Based Learning',
    sub: 'Learn Beyond Classrooms',
  },
  {
    title: 'Holistic Development',
    sub: 'Excel in Every Arena',
  },
  {
    title: 'Safe & Inclusive Campus',
    sub: 'A Home Away From Home',
  },
];

export default function StudentLife() {
  return (
    <section id="student-life" className="bg-white text-[#171717]">
      {/* Top Split Editorial Block */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold leading-[1.06] mb-6 text-[#171717]">
              Nurturing Curious, Compassionate &amp;{' '}
              <span className="text-[#F28C28]">Future-Ready Learners</span>
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed mb-8 max-w-md">
              At Vani Vidyalaya, every school day blends rigorous CBSE academics
              with creative exploration, ethical grounding, and vibrant campus
              camaraderie. Students are encouraged to question, collaborate, and
              lead with confidence.
            </p>
            <div>
              <a
                href="#programs"
                className="inline-block bg-[#F28C28] hover:bg-[#171717] text-white text-sm font-extrabold px-7 py-3.5 transition-colors"
              >
                Explore More
              </a>
            </div>
          </div>

          {/* Right Collage: 1 Large Top Photo + 2 Bottom Blocks */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="aspect-[16/9] overflow-hidden bg-[#222222]">
              <img
                src={STUDENT_LIFE_ASSETS.mainImage}
                alt="Vani Vidyalaya students"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="aspect-[16/10] overflow-hidden bg-[#222222]">
                <img
                  src={STUDENT_LIFE_ASSETS.secondaryImage}
                  alt="Campus activities at Vani Vidyalaya"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-[#FFF8F0] text-[#171717] p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-4xl font-extrabold text-[#F28C28] leading-none mb-3">
                  “
                </span>
                <p className="text-xl sm:text-2xl font-extrabold leading-snug">
                  Together towards a brighter future
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Orange Strip */}
      <div className="bg-[#F28C28] text-[#171717]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#171717]/25">
            {PILLARS.map((item) => (
              <div key={item.title} className="md:px-8 first:md:pl-0 last:md:pr-0">
                <h3 className="text-lg sm:text-xl font-extrabold">{item.title}</h3>
                <p className="text-sm text-[#171717]/80 mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
