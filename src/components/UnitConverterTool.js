'use client';

import { useState, useCallback } from 'react';
import { 
  DPI_PRESETS, 
  formatNumber,
  mmToPixels,
  pixelsToMM,
  cmToPixels,
  pixelsToCM,
  ptToPixels,
  pixelsToPT,
  inchesToPixels,
  pixelsToInches
} from '@/utils/conversion';

// Unit configuration
const UNIT_CONFIG = {
  mm: {
    fromLabel: 'Millimeters',
    fromSymbol: 'mm',
    convertToPixels: mmToPixels,
    convertFromPixels: pixelsToMM,
    divisor: 25.4
  },
  cm: {
    fromLabel: 'Centimeters',
    fromSymbol: 'cm',
    convertToPixels: cmToPixels,
    convertFromPixels: pixelsToCM,
    divisor: 2.54
  },
  pt: {
    fromLabel: 'Points',
    fromSymbol: 'pt',
    convertToPixels: ptToPixels,
    convertFromPixels: pixelsToPT,
    divisor: 72
  },
  inches: {
    fromLabel: 'Inches',
    fromSymbol: 'in',
    convertToPixels: inchesToPixels,
    convertFromPixels: pixelsToInches,
    divisor: 1
  }
};

/**
 * Reusable Unit Converter Tool Component
 * Works for any unit by passing in the unit type
 */
export default function UnitConverterTool({ unitType = 'mm' }) {
  const config = UNIT_CONFIG[unitType] || UNIT_CONFIG.mm;
  
  const [mode, setMode] = useState('toPixels'); // 'toPixels' or 'fromPixels'
  const [inputValue, setInputValue] = useState('');
  const [copied, setCopied] = useState(false);
  const [dpi, setDpi] = useState(96);
  const [isCustomDpi, setIsCustomDpi] = useState(false);
  const [customDpi, setCustomDpi] = useState('');

  const activeDpi = isCustomDpi ? (parseInt(customDpi) || 96) : dpi;

  // Calculate result based on mode
  const calculateResult = useCallback(() => {
    const value = parseFloat(inputValue);
    if (isNaN(value) || value < 0) return 0;
    
    if (mode === 'toPixels') {
      return config.convertToPixels(value, activeDpi);
    } else {
      return config.convertFromPixels(value, activeDpi);
    }
  }, [inputValue, activeDpi, mode, config]);

  const result = calculateResult();

  // Handle DPI preset selection
  const handleDpiChange = (value) => {
    if (value === 'custom') {
      setIsCustomDpi(true);
    } else {
      setIsCustomDpi(false);
      setDpi(parseInt(value));
    }
  };

  // Copy result to clipboard
  const handleCopy = async () => {
    const textToCopy = formatNumber(result, 4);
    
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Toggle conversion mode
  const toggleMode = () => {
    setMode(mode === 'toPixels' ? 'fromPixels' : 'toPixels');
    setInputValue('');
  };

  // Clear input
  const handleClear = () => {
    setInputValue('');
  };

  const currentFromLabel = mode === 'toPixels' ? config.fromLabel : 'Pixels';
  const currentToLabel = mode === 'toPixels' ? 'Pixels' : config.fromLabel;
  const currentFromSymbol = mode === 'toPixels' ? config.fromSymbol : 'px';
  const currentToSymbol = mode === 'toPixels' ? 'px' : config.fromSymbol;

  return (
    <div className="glass-card p-5 md:p-8 xl:p-10 w-full max-w-2xl xl:max-w-3xl 2xl:max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6 xl:mb-8">
        <h1 className="text-2xl md:text-3xl xl:text-3xl font-bold mb-2">
          <span className="gradient-text">
            {mode === 'toPixels' ? `${config.fromLabel} to Pixels` : `Pixels to ${config.fromLabel}`}
          </span>
          <span className="text-slate-800"> Converter</span>
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Convert instantly at any DPI resolution
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="flex justify-center mb-8">
        <button
          onClick={toggleMode}
          className="group flex items-center gap-3 px-6 py-3 rounded-full bg-slate-100 border border-slate-200 hover:border-slate-300 transition-all"
          aria-label="Switch conversion direction"
        >
          <span className={`transition-colors ${mode === 'toPixels' ? 'text-cyan-600' : 'text-slate-400'}`}>
            {config.fromLabel}
          </span>
          <svg 
            className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <span className={`transition-colors ${mode === 'fromPixels' ? 'text-purple-600' : 'text-slate-400'}`}>
            Pixels
          </span>
        </button>
      </div>

      {/* Converter Form */}
      <div className="space-y-6">
        {/* Input Field */}
        <div className="relative">
          <label htmlFor="converter-input" className="block text-slate-600 text-sm mb-2 font-medium">
            Enter {currentFromLabel}
          </label>
          <div className="relative">
            <input
              id="converter-input"
              type="number"
              min="0"
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`Enter value in ${currentFromLabel.toLowerCase()}`}
              className="input-field pr-16 text-base"
              aria-describedby="input-unit"
            />
            <span 
              id="input-unit"
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
            >
              {currentFromSymbol}
            </span>
            {inputValue && (
              <button
                onClick={handleClear}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Clear input"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* DPI Selection */}
        <div>
          <label htmlFor="dpi-select" className="block text-slate-600 text-sm mb-2 font-medium">
            DPI (Dots Per Inch)
          </label>
          <select
            id="dpi-select"
            value={isCustomDpi ? 'custom' : dpi}
            onChange={(e) => handleDpiChange(e.target.value)}
            className="input-field cursor-pointer appearance-none text-base"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.5rem' }}
          >
            {DPI_PRESETS.map((preset) => (
              <option key={preset.value} value={preset.value}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        {/* Custom DPI Input */}
        {isCustomDpi && (
          <div>
            <label htmlFor="custom-dpi" className="block text-slate-600 text-sm mb-2 font-medium">
              Custom DPI Value
            </label>
            <input
              id="custom-dpi"
              type="number"
              min="1"
              max="9999"
              value={customDpi}
              onChange={(e) => setCustomDpi(e.target.value)}
              placeholder="Enter custom DPI (e.g., 120)"
              className="input-field"
            />
          </div>
        )}

        {/* Result Display */}
        <div className="relative mt-6 p-5 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-slate-200">
          <div className="text-center">
            <p className="text-slate-500 text-xs mb-1">Result</p>
            <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">
              {formatNumber(result, 4)}
            </p>
            <p className="text-slate-400 text-xs">
              {currentToLabel.toLowerCase()}
            </p>
          </div>
          
          {/* Copy Button with Tooltip */}
          <div className="absolute top-4 right-4">
            <button
              onClick={handleCopy}
              className="relative p-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 transition-all group"
              aria-label="Copy result to clipboard"
            >
              {copied ? (
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-slate-400 group-hover:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
              
              {/* Tooltip */}
              <span 
                className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-all duration-200 ${
                  copied 
                    ? 'opacity-100 translate-y-0 bg-green-500 text-white' 
                    : 'opacity-0 translate-y-1 bg-slate-700 text-white group-hover:opacity-100 group-hover:translate-y-0'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
                <span 
                  className={`absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent ${
                    copied ? 'border-t-green-500' : 'border-t-slate-700'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Formula Explanation */}
        <div className="text-center pt-3">
          <p className="text-slate-400 text-xs">
            {mode === 'toPixels' 
              ? `Formula: ${inputValue || '0'} ${config.fromSymbol} ÷ ${config.divisor} × ${activeDpi} DPI = ${formatNumber(result)} pixels`
              : `Formula: ${inputValue || '0'} pixels ÷ ${activeDpi} DPI × ${config.divisor} = ${formatNumber(result, 4)} ${config.fromSymbol}`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
