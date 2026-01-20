'use client';

import { useDpi } from '@/context/DpiContext';
import { COMMON_SIZES } from '@/utils/conversion';

export default function DynamicSizeTable() {
  const { activeDpi } = useDpi();

  return (
    <>
      {/* DPI Indicator Badge */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-slate-600 text-sm">
            Showing pixels at <span className="text-cyan-600 font-bold">{activeDpi} DPI</span>
          </span>
        </div>
      </div>

      {/* Desktop Table - Hidden on mobile */}
      <div className="glass-card overflow-hidden hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 lg:py-4 lg:px-6 text-slate-800 font-semibold text-sm lg:text-base">Size Name</th>
              <th className="text-left py-3 px-4 lg:py-4 lg:px-6 text-slate-800 font-semibold text-sm lg:text-base">Inches</th>
              <th className="text-left py-3 px-4 lg:py-4 lg:px-6 text-slate-800 font-semibold text-sm lg:text-base">
                Pixels @{activeDpi}DPI
              </th>
            </tr>
          </thead>
          <tbody>
            {COMMON_SIZES.map((size, index) => (
              <tr key={size.name} className={index !== COMMON_SIZES.length - 1 ? 'border-b border-slate-100' : ''}>
                <td className="py-3 px-4 lg:py-4 lg:px-6">
                  <span className="text-slate-800 font-medium text-sm lg:text-base">{size.name}</span>
                  <p className="text-slate-400 text-xs lg:text-sm">{size.description}</p>
                </td>
                <td className="py-3 px-4 lg:py-4 lg:px-6 text-slate-600 font-mono text-sm lg:text-base">
                  {size.width} × {size.height}
                </td>
                <td className="py-3 px-4 lg:py-4 lg:px-6 text-cyan-600 font-mono text-sm lg:text-base">
                  {Math.round(size.width * activeDpi).toLocaleString()} × {Math.round(size.height * activeDpi).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards - Shown only on mobile */}
      <div className="md:hidden space-y-3">
        {COMMON_SIZES.map((size) => (
          <div key={size.name} className="glass-card p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-slate-800 font-medium text-sm">{size.name}</span>
                <p className="text-slate-400 text-xs">{size.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100">
              <div>
                <p className="text-slate-400 text-xs mb-1">Inches</p>
                <p className="text-slate-600 font-mono text-xs">{size.width} × {size.height}</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs mb-1">Pixels @{activeDpi}DPI</p>
                <p className="text-cyan-600 font-mono text-xs">
                  {Math.round(size.width * activeDpi).toLocaleString()} × {Math.round(size.height * activeDpi).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
