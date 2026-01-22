import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnitConverterTool from '@/components/UnitConverterTool';
import Link from 'next/link';

export const metadata = {
  title: 'MM to Pixels Converter | Free Millimeters to Pixels Calculator',
  description: 'Free online millimeters to pixels converter. Convert mm to pixels at 72, 96, 150, 300 DPI. Perfect for print design, digital graphics, and web development.',
  keywords: [
    'mm to pixels',
    'millimeters to pixels',
    'mm to px converter',
    'convert mm to pixels',
    'millimeter to pixel calculator',
    'mm to pixels calculator',
    'mm to px online'
  ],
  openGraph: {
    title: 'MM to Pixels Converter | Free Online Tool',
    description: 'Convert millimeters to pixels instantly at any DPI. Free online mm to px calculator.',
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'MM to Pixels Converter',
  description: 'Free online tool to convert millimeters to pixels at various DPI settings.',
  url: 'https://inches-to-pixels.vercel.app//mm-to-pixels',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
};

export default function MMToPixelsPage() {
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
            <UnitConverterTool unitType="mm" />
          </div>
        </section>

        {/* SEO Content */}
        <div className="container">
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">How to Convert MM to Pixels</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                Converting millimeters to pixels is essential for precise design work. 
                Since 1 inch equals 25.4 millimeters, the formula is: Pixels = (MM ÷ 25.4) × DPI
              </p>

              <div className="glass-card p-8">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">The Conversion Formula</h3>
                <div className="bg-slate-100 rounded-lg p-4 mb-6">
                  <p className="text-slate-700 font-mono text-center">
                    <span className="text-cyan-600">Pixels</span> = (<span className="text-purple-600">MM</span> ÷ 25.4) × <span className="text-green-600">DPI</span>
                  </p>
                </div>
                <p className="text-slate-500 mb-4">
                  For example, to convert 10mm to pixels at 300 DPI: (10 ÷ 25.4) × 300 = <strong className="text-cyan-600">118.11 pixels</strong>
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
                <Link href="/cm-to-pixels" className="glass-card p-6 text-center hover:border-cyan-500/50 transition-colors">
                  <h3 className="text-slate-800 font-semibold mb-2">CM ↔ Pixels</h3>
                  <p className="text-slate-500 text-sm">Convert centimeters to pixels</p>
                </Link>
                <Link href="/pt-to-pixels" className="glass-card p-6 text-center hover:border-cyan-500/50 transition-colors">
                  <h3 className="text-slate-800 font-semibold mb-2">PT ↔ Pixels</h3>
                  <p className="text-slate-500 text-sm">Convert points to pixels</p>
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
