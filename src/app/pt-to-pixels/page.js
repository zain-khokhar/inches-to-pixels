import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnitConverterTool from '@/components/UnitConverterTool';
import Link from 'next/link';

export const metadata = {
  title: 'PT to Pixels Converter | Free Points to Pixels Calculator',
  description: 'Free online points to pixels converter. Convert pt to pixels at 72, 96, 150, 300 DPI. Perfect for typography, print design, and web development.',
  keywords: [
    'pt to pixels',
    'points to pixels',
    'pt to px converter',
    'convert pt to pixels',
    'point to pixel calculator',
    'pt to pixels calculator',
    'pt to px online',
    'typography converter'
  ],
  openGraph: {
    title: 'PT to Pixels Converter | Free Online Tool',
    description: 'Convert points to pixels instantly at any DPI. Free online pt to px calculator.',
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PT to Pixels Converter',
  description: 'Free online tool to convert points to pixels at various DPI settings.',
  url: 'https://inches-to-pixels.vercel.app//pt-to-pixels',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
};

export default function PTToPixelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      
      <main>
        {/* Hero Section with Converter */}
        <section className="relative min-h-screen flex flex-col items-center justify-start pt-24 md:pt-28 pb-16 px-4">
          {/* Background Gradient Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto flex flex-col items-center">
            <UnitConverterTool unitType="pt" />
          </div>
        </section>

        {/* SEO Content */}
        <div className="container">
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">How to Convert Points to Pixels</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                Points (pt) are a typography measurement used in print. 
                Since 1 inch equals 72 points, the formula is: Pixels = (PT ÷ 72) × DPI
              </p>

              <div className="glass-card p-8">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">The Conversion Formula</h3>
                <div className="bg-slate-100 rounded-lg p-4 mb-6">
                  <p className="text-slate-700 font-mono text-center">
                    <span className="text-cyan-600">Pixels</span> = (<span className="text-purple-600">PT</span> ÷ 72) × <span className="text-green-600">DPI</span>
                  </p>
                </div>
                <p className="text-slate-500 mb-4">
                  For example, to convert 12pt to pixels at 96 DPI: (12 ÷ 72) × 96 = <strong className="text-cyan-600">16 pixels</strong>
                </p>
                <p className="text-slate-500">
                  At 72 DPI (web standard), 1pt = 1px. At 96 DPI (Windows), 1pt ≈ 1.33px.
                </p>
              </div>
            </div>
          </section>

          {/* Related Converters */}
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                <span className="gradient-text">Other Converters</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <Link href="/" className="glass-card p-6 text-center hover:border-cyan-500/50 transition-colors">
                  <h3 className="text-slate-800 font-semibold mb-2">Inches ↔ Pixels</h3>
                  <p className="text-slate-500 text-sm">Convert inches to pixels and back</p>
                </Link>
                <Link href="/mm-to-pixels" className="glass-card p-6 text-center hover:border-cyan-500/50 transition-colors">
                  <h3 className="text-slate-800 font-semibold mb-2">MM ↔ Pixels</h3>
                  <p className="text-slate-500 text-sm">Convert millimeters to pixels</p>
                </Link>
                <Link href="/cm-to-pixels" className="glass-card p-6 text-center hover:border-cyan-500/50 transition-colors">
                  <h3 className="text-slate-800 font-semibold mb-2">CM ↔ Pixels</h3>
                  <p className="text-slate-500 text-sm">Convert centimeters to pixels</p>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
