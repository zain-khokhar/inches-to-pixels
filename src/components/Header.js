'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isConvertersOpen, setIsConvertersOpen] = useState(false);
  const pathname = usePathname();

  const converterLinks = [
    { href: '/', label: 'Inches ↔ Pixels' },
    { href: '/mm-to-pixels', label: 'MM ↔ Pixels' },
    { href: '/cm-to-pixels', label: 'CM ↔ Pixels' },
    { href: '/pt-to-pixels', label: 'PT ↔ Pixels' },
  ];

  const navLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' }
  ];

  // Check if link is active
  const isActive = (href) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  // Check if any converter is active
  const isConverterActive = converterLinks.some(link => isActive(link.href));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav 
        className="container flex items-center justify-between h-16 md:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link 
          href="/"
          prefetch={false}
          className="flex items-center"
          aria-label="Inches to Pixels - Home"
        >
          <img 
            src="/logo.png" 
            alt="Inches to Pixels Logo" 
            className="h-12 md:h-16 w-auto "
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {/* Converters Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsConvertersOpen(!isConvertersOpen)}
              onBlur={() => setTimeout(() => setIsConvertersOpen(false), 150)}
              className={`flex items-center gap-1 py-2 transition-colors duration-200 ${
                isConverterActive ? 'text-cyan-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Converters
              <svg 
                className={`w-4 h-4 transition-transform ${isConvertersOpen ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Dropdown Menu */}
            {isConvertersOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 glass-card py-2 shadow-lg">
                {converterLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={false}
                    className={`block px-4 py-2 text-sm transition-colors ${
                      isActive(link.href)
                        ? 'text-cyan-600 bg-cyan-500/10'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                    onClick={() => setIsConvertersOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Other Nav Links */}
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={`relative py-2 transition-colors duration-200 group ${
                isActive(link.href) 
                  ? 'text-cyan-600' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {link.label}
              <span 
                className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-300 ${
                  isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} 
              />
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span 
            className={`w-6 h-0.5 bg-slate-700 transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`} 
          />
          <span 
            className={`w-6 h-0.5 bg-slate-700 transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`} 
          />
          <span 
            className={`w-6 h-0.5 bg-slate-700 transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`} 
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden glass transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container py-4 flex flex-col gap-2">
          <p className="text-slate-400 text-xs uppercase tracking-wider px-4 pt-2">Converters</p>
          {converterLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={`py-2 px-4 rounded-lg transition-colors ${
                isActive(link.href)
                  ? 'text-cyan-600 bg-cyan-500/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          
          <div className="h-px bg-slate-200 my-2" />
          
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              className={`py-2 px-4 rounded-lg transition-colors ${
                isActive(link.href)
                  ? 'text-cyan-600 bg-cyan-500/10'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
