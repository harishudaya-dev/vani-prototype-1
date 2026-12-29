import React from 'react';

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#17252A] text-[#FBFCFA] px-6 sm:px-12 lg:px-16 pt-20 pb-24 lg:pb-14"
    >
      {/* Large Illustrated Street Map */}
      <div className="border-2 border-[#F2B705] bg-[#0F4C5C] p-6 sm:p-10 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 600 220"
              className="w-full h-auto border border-[#FBFCFA]/30 bg-[#17252A]"
              aria-label="Illustrated street map to Vani Vidyalaya, K.K. Nagar West"
            >
              <line x1="0" y1="70" x2="600" y2="70" stroke="#FBFCFA" strokeWidth="3" strokeOpacity="0.3" />
              <line x1="0" y1="155" x2="600" y2="155" stroke="#F2B705" strokeWidth="4" />
              <line x1="180" y1="0" x2="180" y2="220" stroke="#FBFCFA" strokeWidth="3" strokeOpacity="0.3" />
              <line x1="420" y1="0" x2="420" y2="220" stroke="#FBFCFA" strokeWidth="3" strokeOpacity="0.3" />
              <text x="20" y="145" fill="#F2B705" fontSize="12" fontWeight="bold">
                VEMBULIAMMAN KOIL STREET
              </text>
              <rect x="275" y="110" width="90" height="36" fill="#B3254A" />
              <text x="285" y="132" fill="#FBFCFA" fontSize="11" fontWeight="bold">
                VANI VIDYALAYA
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B705]">
              Campus Address
            </span>
            <p className="text-lg font-extrabold">
              No. 12, Vembuliamman Koil Street, K.K. Nagar West, Chennai 600078.
            </p>
            <p className="text-sm text-[#FBFCFA]/85">
              +91 94455 04543 | admin@vanividyalaya.edu.in | CBSE 1930186
            </p>
          </div>
        </div>
      </div>

      {/* Completed Kolam */}
      <div className="flex flex-col items-center gap-3">
        <svg width="140" height="40" viewBox="0 0 140 40" fill="none" aria-hidden="true">
          <path
            d="M10 20 C35 2, 55 38, 70 20 C85 2, 105 38, 130 20"
            stroke="#F2B705"
            strokeWidth="2"
          />
          {[10, 40, 70, 100, 130].map((cx) => (
            <circle key={cx} cx={cx} cy={20} r={3.5} fill="#F2B705" />
          ))}
        </svg>
        <p className="text-xs text-[#FBFCFA]/65">
          © {new Date().getFullYear()} Vani Vidyalaya Senior Secondary &amp; Junior College
        </p>
      </div>
    </footer>
  );
}
