'use client';

import Image from 'next/image';

export default function DpiComparison() {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500" />
        Visual DPI Comparison
      </h3>
      
      {/* DPI Example Image */}
      <div className="relative rounded-xl overflow-hidden border border-slate-200">
        <Image
          src="/DPI-example-pic.jpg"
          alt="DPI comparison showing low resolution pixelated image on the left (Before) vs high resolution sharp image on the right (After)"
          width={800}
          height={400}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Labels below image for mobile, hidden on larger screens */}
      <div className="flex justify-center gap-3 mt-3 md:hidden">
        <span className="px-3 py-1.5 bg-red-500/90 text-white text-xs font-bold rounded-full">
          72 DPI   Low
        </span>
        <span className="px-3 py-1.5 bg-green-500/90 text-white text-xs font-bold rounded-full">
          300 DPI   High
        </span>
      </div>

      {/* Labels overlay for desktop only */}
      <div className="hidden md:flex justify-center gap-4 -mt-12 relative z-10 pb-4">
        <span className="px-4 py-2 bg-red-500/90 text-white text-sm font-bold rounded-full backdrop-blur-sm">
          72 DPI   Low Resolution
        </span>
        <span className="px-4 py-2 bg-green-500/90 text-white text-sm font-bold rounded-full backdrop-blur-sm">
          300 DPI   High Resolution
        </span>
      </div>

      {/* Caption */}
      <div className="mt-4 p-4 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-lg border border-slate-200">
        <p className="text-slate-600 text-sm text-center">
          <span className="text-cyan-600 font-medium">Higher DPI</span> means more pixels per inch, resulting in 
          <span className="text-green-600 font-medium"> sharper images</span> and 
          <span className="text-green-600 font-medium"> smoother details</span>. 
          For print, use 300 DPI. For web, 72-96 DPI is standard.
        </p>
      </div>
    </div>
  );
}
