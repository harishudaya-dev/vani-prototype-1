import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function BottomAdmissionsBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#F28C28] to-[#D97719] text-white shadow-[0_-8px_24px_rgba(242,140,40,0.28)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-extrabold text-white tracking-wide truncate">
            Admissions Open 2027–28 • Limited Seats
          </div>
          <div className="text-[11px] text-white/90 truncate">
            Pre-KG to Grade XII • K.K. Nagar, Chennai
          </div>
        </div>

        <a
          href="#admissions"
          className="inline-flex items-center gap-2 bg-white hover:bg-[#FFF3E6] text-[#171717] text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 rounded-full transition-colors shrink-0 shadow-sm"
        >
          <span>Apply for Admission</span>
          <ArrowRight className="w-4 h-4 text-[#F28C28]" />
        </a>
      </div>
    </div>
  );
}
