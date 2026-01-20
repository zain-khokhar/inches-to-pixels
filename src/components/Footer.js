import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 mt-auto overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container">
        {/* Main Footer Content */}
        <div className="py-10 md:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" prefetch={false} className="inline-block group mb-4">
              <img 
                src="/logo.png" 
                alt="Logo" 
                className="h-10 w-auto opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-slate-500 text-xs leading-relaxed mb-5 max-w-xs">
              Fast, secure, and accurate unit conversion tools for everyone.
            </p>
            
            {/* Trust Badges */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs group cursor-default">
                <div className="w-7 h-7 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Free</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500 text-xs group cursor-default">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <svg className="w-3.5 h-3.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>Secure</span>
              </div>
            </div>
          </div>

          {/* Converters Column */}
          <div>
            <h3 className="text-slate-800 font-semibold text-sm mb-4">Converters</h3>
            <nav className="flex flex-col gap-2.5" aria-label="Converter Links">
              <Link 
                href="/"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-cyan-500/50 group-hover:bg-cyan-500 transition-colors" />
                Inches ↔ Pixels
              </Link>
              <Link 
                href="/mm-to-pixels"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-cyan-500/50 group-hover:bg-cyan-500 transition-colors" />
                MM ↔ Pixels
              </Link>
              <Link 
                href="/cm-to-pixels"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-cyan-500/50 group-hover:bg-cyan-500 transition-colors" />
                CM ↔ Pixels
              </Link>
              <Link 
                href="/pt-to-pixels"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-cyan-500/50 group-hover:bg-cyan-500 transition-colors" />
                PT ↔ Pixels
              </Link>
            </nav>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-800 font-semibold text-sm mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2.5" aria-label="Quick Links">
              <Link 
                href="/about"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-purple-500/50 group-hover:bg-purple-500 transition-colors" />
                About Us
              </Link>
              <Link 
                href="/contact"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-purple-500/50 group-hover:bg-purple-500 transition-colors" />
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-slate-800 font-semibold text-sm mb-4">Legal</h3>
            <nav className="flex flex-col gap-2.5" aria-label="Legal Links">
              <Link 
                href="/privacy"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-slate-400/50 group-hover:bg-slate-400 transition-colors" />
                Privacy Policy
              </Link>
              <Link 
                href="/terms"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-slate-400/50 group-hover:bg-slate-400 transition-colors" />
                Terms of Service
              </Link>
              <Link 
                href="/disclaimer"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-slate-400/50 group-hover:bg-slate-400 transition-colors" />
                Disclaimer
              </Link>
              <Link 
                href="/cookies"
                prefetch={false}
                className="text-slate-500 hover:text-slate-800 transition-colors text-xs flex items-center gap-2 group"
              >
                <span className="w-1 h-1 rounded-full bg-slate-400/50 group-hover:bg-slate-400 transition-colors" />
                Cookie Policy
              </Link>
            </nav>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="text-slate-800 font-semibold text-sm mb-4">Connect</h3>
            <p className="text-slate-500 text-xs mb-4">Follow us for updates and tips</p>
            <div className="flex items-center gap-3">
              <a 
                href="https://x.com/zain_khokhar1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center hover:bg-slate-200 hover:border-slate-300 transition-all group"
                aria-label="Follow us on Twitter"
              >
                <svg className="w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/zain-khokhar-55876832a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center hover:bg-slate-200 hover:border-slate-300 transition-all group"
                aria-label="Connect on LinkedIn"
              >
                <svg className="w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://github.com/zain-khokhar/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center hover:bg-slate-200 hover:border-slate-300 transition-all group"
                aria-label="View on GitHub"
              >
                <svg className="w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider with gradient */}
        <div className="h-px bg-linear-to-r from-transparent via-slate-300 to-transparent"></div>

        {/* Bottom Bar - Simplified and Centered */}
        <div className="py-5 flex flex-col items-center justify-center gap-2">
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="h-8 w-auto opacity-70"
          />
          <p className="text-slate-400 text-xs font-extralight text-center">
            © 2026 All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
