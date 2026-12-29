import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function BottomAdmissionsBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#171717]/95 backdrop-blur-md border-t border-[#F28C28]/50 shadow-[0_-8px_24px_rgba(0,0,0,0.2)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-xs sm:text-sm font-extrabold text-[#F28C28] tracking-wide truncate">
            Admissions Open 2027–28 • Limited Seats
          </div>
          <div className="text-[11px] text-white/75 truncate">
            Pre-KG to Grade XII • K.K. Nagar, Chennai
          </div>
        </div>

        <a
          href="#admissions"
          className="inline-flex items-center gap-2 bg-[#F28C28] hover:bg-[#D97719] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 rounded-full transition-colors shrink-0 shadow-[0_6px_16px_rgba(242,140,40,0.35)]"
        >
          <span>Apply for Admission</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
