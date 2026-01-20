/**
 * Conversion Utilities for Inches <-> Pixels
 * 
 * Formula: pixels = inches × DPI
 * Formula: inches = pixels ÷ DPI
 */

// Common DPI presets with descriptions
export const DPI_PRESETS = [
  { label: '72 DPI (Web Standard)', value: 72, description: 'Standard for web graphics' },
  { label: '96 DPI (Windows Default)', value: 96, description: 'Default Windows display' },
  { label: '150 DPI (Medium Print)', value: 150, description: 'Good for basic printing' },
  { label: '300 DPI (High Quality Print)', value: 300, description: 'Professional print quality' },
  { label: 'Custom', value: 'custom', description: 'Enter your own DPI' }
];

// Common paper/photo sizes in inches
export const COMMON_SIZES = [
  { name: 'A4', width: 8.27, height: 11.69, description: 'Standard A4 paper' },
  { name: 'Letter (8.5×11)', width: 8.5, height: 11, description: 'US Letter size' },
  { name: '4×6 Photo', width: 4, height: 6, description: 'Standard photo size' },
  { name: '5×7 Photo', width: 5, height: 7, description: 'Medium photo size' },
  { name: '8×10 Photo', width: 8, height: 10, description: 'Large photo size' },
  { name: '11×17 Tabloid', width: 11, height: 17, description: 'Tabloid/Ledger size' }
];

/**
 * Convert inches to pixels
 * @param {number} inches - The value in inches
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in pixels
 */
export function inchesToPixels(inches, dpi = 96) {
  if (typeof inches !== 'number' || typeof dpi !== 'number') {
    return 0;
  }
  if (inches < 0 || dpi <= 0) {
    return 0;
  }
  return Math.round(inches * dpi * 100) / 100;
}

/**
 * Convert pixels to inches
 * @param {number} pixels - The value in pixels
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in inches
 */
export function pixelsToInches(pixels, dpi = 96) {
  if (typeof pixels !== 'number' || typeof dpi !== 'number') {
    return 0;
  }
  if (pixels < 0 || dpi <= 0) {
    return 0;
  }
  return Math.round((pixels / dpi) * 10000) / 10000;
}

/**
 * Format number for display
 * @param {number} value - The number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number string
 */
export function formatNumber(value, decimals = 2) {
  if (typeof value !== 'number' || isNaN(value)) {
    return '0';
  }
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

/**
 * Get pixel dimensions for a common size at specific DPI
 * @param {string} sizeName - Name of the size preset
 * @param {number} dpi - Dots per inch
 * @returns {object} Width and height in pixels
 */
export function getSizeInPixels(sizeName, dpi = 96) {
  const size = COMMON_SIZES.find(s => s.name === sizeName);
  if (!size) {
    return { width: 0, height: 0 };
  }
  return {
    width: inchesToPixels(size.width, dpi),
    height: inchesToPixels(size.height, dpi),
    label: size.name
  };
}

// ========================================
// Additional Unit Conversions
// ========================================

// Constants for unit conversions
export const MM_PER_INCH = 25.4;
export const CM_PER_INCH = 2.54;
export const PT_PER_INCH = 72;

/**
 * Convert millimeters to pixels
 * @param {number} mm - The value in millimeters
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in pixels
 */
export function mmToPixels(mm, dpi = 96) {
  if (typeof mm !== 'number' || typeof dpi !== 'number') return 0;
  if (mm < 0 || dpi <= 0) return 0;
  const inches = mm / MM_PER_INCH;
  return Math.round(inches * dpi * 100) / 100;
}

/**
 * Convert pixels to millimeters
 * @param {number} pixels - The value in pixels
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in millimeters
 */
export function pixelsToMM(pixels, dpi = 96) {
  if (typeof pixels !== 'number' || typeof dpi !== 'number') return 0;
  if (pixels < 0 || dpi <= 0) return 0;
  const inches = pixels / dpi;
  return Math.round(inches * MM_PER_INCH * 10000) / 10000;
}

/**
 * Convert centimeters to pixels
 * @param {number} cm - The value in centimeters
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in pixels
 */
export function cmToPixels(cm, dpi = 96) {
  if (typeof cm !== 'number' || typeof dpi !== 'number') return 0;
  if (cm < 0 || dpi <= 0) return 0;
  const inches = cm / CM_PER_INCH;
  return Math.round(inches * dpi * 100) / 100;
}

/**
 * Convert pixels to centimeters
 * @param {number} pixels - The value in pixels
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in centimeters
 */
export function pixelsToCM(pixels, dpi = 96) {
  if (typeof pixels !== 'number' || typeof dpi !== 'number') return 0;
  if (pixels < 0 || dpi <= 0) return 0;
  const inches = pixels / dpi;
  return Math.round(inches * CM_PER_INCH * 10000) / 10000;
}

/**
 * Convert points to pixels
 * @param {number} pt - The value in points
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in pixels
 */
export function ptToPixels(pt, dpi = 96) {
  if (typeof pt !== 'number' || typeof dpi !== 'number') return 0;
  if (pt < 0 || dpi <= 0) return 0;
  const inches = pt / PT_PER_INCH;
  return Math.round(inches * dpi * 100) / 100;
}

/**
 * Convert pixels to points
 * @param {number} pixels - The value in pixels
 * @param {number} dpi - Dots per inch (resolution)
 * @returns {number} The value in points
 */
export function pixelsToPT(pixels, dpi = 96) {
  if (typeof pixels !== 'number' || typeof dpi !== 'number') return 0;
  if (pixels < 0 || dpi <= 0) return 0;
  const inches = pixels / dpi;
  return Math.round(inches * PT_PER_INCH * 10000) / 10000;
}

