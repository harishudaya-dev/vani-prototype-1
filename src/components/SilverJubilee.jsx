import React from 'react';
import emblem25 from '../assets/silver-jubilee-25.png';

export default function SilverJubilee() {
  return (
    <section className="relative py-8 lg:py-10 bg-[#FFF7EE] text-[#171717] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-4 text-center lg:text-right">
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.08] mb-3">
              A Silver
              <br />
              <span className="text-[#F28C28]">Milestone.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Celebrating Vani Vidyalaya,
              <br />
              K.K. Nagar, Chennai
            </p>
          </div>

          {/* Center Hanging Medal */}
          <div className="lg:col-span-4 flex flex-col items-center relative -mt-8 lg:-mt-10">
            {/* Dual Striped Ribbons Touching Top */}
            <svg
              width="180"
              height="96"
              viewBox="0 0 180 96"
              fill="none"
              className="-mb-3 relative z-0"
              aria-hidden="true"
            >
              <polygon points="18,0 46,0 78,96 50,96" fill="#F28C28" />
              <polygon points="27,0 37,0 69,96 59,96" fill="#9E3F13" />
              <polygon points="134,0 162,0 130,96 102,96" fill="#F28C28" />
              <polygon points="143,0 153,0 121,96 111,96" fill="#9E3F13" />
            </svg>

            {/* Gold-Ringed Circular Medal */}
            <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-white p-3 border-[4px] border-[#D99B26] shadow-[0_24px_60px_rgba(217,155,38,0.22)] flex items-center justify-center">
              <div className="w-full h-full rounded-full border-2 border-[#D99B26]/60 p-4 flex items-center justify-center">
                <img
                  src={emblem25}
                  alt="25 Years of Excellence in Education"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.08] mb-3">
              A Golden
              <br />
              <span className="text-[#F28C28]">Future.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Nurturing confident, compassionate
              <br />
              learners from Pre-KG to Grade XII
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
