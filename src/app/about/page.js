import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us',
  description: 'Learn about Inches to Pixels - the free online converter tool for designers, photographers, and print professionals. Our mission is to make digital-to-physical size conversions simple and accurate.',
  openGraph: {
    title: 'About Us | Inches to Pixels',
    description: 'Learn about Inches to Pixels - the free online converter tool for designers and professionals.',
  }
};

export default function AboutPage() {
  return (
    <>
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="section relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                About <span className="gradient-text">Inches to Pixels</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
                We built a simple, powerful tool to help designers, photographers, and 
                professionals convert measurements accurately every time, instantly, for free.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="section border-t border-slate-200">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="glass-card p-8 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Our Mission</h2>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Converting between inches and pixels shouldn&apos;t require complex calculations or 
                  expensive software. We created this tool to provide instant, accurate conversions 
                  for anyone working with digital images and print media.
                </p>
                <p className="text-slate-500 leading-relaxed">
                  Whether you&apos;re preparing images for a professional print job, designing graphics 
                  for the web, or simply need to know how many pixels make up an inch at a specific 
                  DPI, our converter delivers the answer in milliseconds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section border-t border-slate-200">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Why Choose <span className="gradient-text">Our Converter?</span>
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    title: '100% Free Forever',
                    description: 'No hidden fees, no premium tiers, no signup required. Our inches to pixels converter is completely free to use.'
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    ),
                    title: 'Instant Results',
                    description: 'Get pixel conversions in real-time as you type. No waiting, no page reloads, just instant calculations.'
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    ),
                    title: 'Privacy First',
                    description: 'We don&apos;t collect, store, or share any of your data. All calculations happen right in your browser.'
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    ),
                    title: 'Precise Calculations',
                    description: 'Our converter uses the exact mathematical formula (Pixels = Inches × DPI) to ensure 100% accurate results.'
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                    ),
                    title: 'Bi-Directional',
                    description: 'Convert inches to pixels or pixels to inches with a single click. Works both ways seamlessly.'
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    ),
                    title: 'Mobile Friendly',
                    description: 'Works perfectly on phones, tablets, and desktops. Convert measurements anywhere, anytime.'
                  }
                ].map((feature) => (
                  <div key={feature.title} className="glass-card p-6 flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 text-cyan-600">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-slate-800 font-semibold text-lg mb-2">{feature.title}</h3>
                      <p className="text-slate-500 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="section border-t border-slate-200">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="gradient-text">Commitment</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                We&apos;re committed to keeping this tool free, fast, and accurate. 
                Our goal is to be the most reliable inches to pixels converter 
                on the web trusted by professionals worldwide.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="/" className="btn-primary">
                  Try the Converter
                </a>
                <a href="/contact" className="btn-secondary">
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
