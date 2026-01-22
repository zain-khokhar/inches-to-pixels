import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnitConverterTool from '@/components/UnitConverterTool';
import Link from 'next/link';

export const metadata = {
  title: 'CM to Pixels Converter | Free Centimeters to Pixels Calculator',
  description: 'Free online centimeters to pixels converter. Convert cm to pixels at 72, 96, 150, 300 DPI. Perfect for print design, digital graphics, and web development.',
  keywords: [
    'cm to pixels',
    'centimeters to pixels',
    'cm to px converter',
    'convert cm to pixels',
    'centimeter to pixel calculator',
    'cm to pixels calculator',
    'cm to px online'
  ],
  openGraph: {
    title: 'CM to Pixels Converter | Free Online Tool',
    description: 'Convert centimeters to pixels instantly at any DPI. Free online cm to px calculator.',
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CM to Pixels Converter',
  description: 'Free online tool to convert centimeters to pixels at various DPI settings.',
  url: 'https://inches-to-pixels.vercel.app//cm-to-pixels',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
};

export default function CMToPixelsPage() {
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
            <UnitConverterTool unitType="cm" />
          </div>
        </section>

        {/* SEO Content */}
        <div className="container">
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">How to Convert CM to Pixels</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                Converting centimeters to pixels is essential for precise design work. 
                Since 1 inch equals 2.54 centimeters, the formula is: Pixels = (CM ÷ 2.54) × DPI
              </p>

              <div className="glass-card p-8">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">The Conversion Formula</h3>
                <div className="bg-slate-100 rounded-lg p-4 mb-6">
                  <p className="text-slate-700 font-mono text-center">
                    <span className="text-cyan-600">Pixels</span> = (<span className="text-purple-600">CM</span> ÷ 2.54) × <span className="text-green-600">DPI</span>
                  </p>
                </div>
                <p className="text-slate-500 mb-4">
                  For example, to convert 10cm to pixels at 300 DPI: (10 ÷ 2.54) × 300 = <strong className="text-cyan-600">1,181.1 pixels</strong>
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
