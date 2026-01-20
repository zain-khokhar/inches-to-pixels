import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConverterTool from '@/components/ConverterTool';
import ScrollIndicator from '@/components/ScrollIndicator';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import DynamicSizeTable from '@/components/DynamicSizeTable';
import DpiComparison from '@/components/DpiComparison';
import { DpiProvider } from '@/context/DpiContext';

export default function Home() {
  return (
    <DpiProvider>
      <Header />
      
      <main>
        {/* Hero Section with Converter */}
        <section className="relative min-h-screen flex flex-col items-center justify-start pt-24 md:pt-28 pb-16 px-4">
          {/* Background Gradient Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto flex flex-col items-center">
            {/* Converter Tool */}
            <ConverterTool />
            
            {/* Scroll Indicator - Below converter */}
            <ScrollIndicator />
          </div>
        </section>

        {/* SEO Content Sections */}
        <div id="content-section" className="container">
          
          {/* How to Convert Section */}
          <section className="section">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">How to Convert Inches to Pixels</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                Converting inches to pixels is essential for web design, print preparation, and digital graphics. 
                Our free online inches to pixels converter makes this calculation instant and accurate.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    step: '1',
                    title: 'Enter Your Value',
                    description: 'Input the number of inches you want to convert to pixels, or switch to pixels-to-inches mode.'
                  },
                  {
                    step: '2',
                    title: 'Select Your DPI',
                    description: 'Choose from common DPI presets (72, 96, 150, 300) or enter a custom DPI value for your specific needs.'
                  },
                  {
                    step: '3',
                    title: 'Get Instant Results',
                    description: 'See your conversion instantly. Copy the result to your clipboard with one click for use in any application.'
                  }
                ].map((item) => (
                  <div key={item.step} className="glass-card p-6 text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                      <span className="gradient-text text-xl font-bold">{item.step}</span>
                    </div>
                    <h3 className="text-slate-800 font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-500 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Understanding DPI Section */}
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">Understanding DPI and PPI</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                DPI (Dots Per Inch) and PPI (Pixels Per Inch) are measurements that determine the resolution 
                and quality of your digital images and prints. Understanding these values is crucial for 
                professional results.
              </p>

              <div className="glass-card p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-500" />
                      Common DPI Values
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <span className="text-cyan-600 font-mono font-bold mt-0.5">72</span>
                        <div>
                          <span className="text-slate-800 font-medium">Web Standard</span>
                          <p className="text-slate-500 text-sm">Traditional web resolution, ideal for screen display</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-cyan-600 font-mono font-bold mt-0.5">96</span>
                        <div>
                          <span className="text-slate-800 font-medium">Windows Default</span>
                          <p className="text-slate-500 text-sm">Standard Windows display, common for digital documents</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 font-mono font-bold mt-0.5">150</span>
                        <div>
                          <span className="text-slate-800 font-medium">Medium Print</span>
                          <p className="text-slate-500 text-sm">Good quality printing, suitable for most documents</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 font-mono font-bold mt-0.5">300</span>
                        <div>
                          <span className="text-slate-800 font-medium">High Quality Print</span>
                          <p className="text-slate-500 text-sm">Professional printing, magazines, and photography</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-500" />
                      The Formula
                    </h3>
                    <div className="bg-slate-100 rounded-lg p-4 mb-4">
                      <p className="text-slate-700 font-mono text-center">
                        <span className="text-cyan-600">Pixels</span> = <span className="text-purple-600">Inches</span> × <span className="text-green-600">DPI</span>
                      </p>
                    </div>
                    <p className="text-slate-500 text-sm mb-4">
                      For example, to convert 8.5 inches to pixels at 300 DPI:
                    </p>
                    <div className="bg-slate-100 rounded-lg p-4">
                      <p className="text-slate-700 font-mono text-center">
                        8.5 × 300 = <span className="text-cyan-600 font-bold">2,550 pixels</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* DPI Visual Comparison */}
                <DpiComparison />
              </div>
            </div>
          </section>

          {/* Common Sizes Reference - Now Dynamic */}
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">Common Paper & Photo Size Reference</span>
              </h2>
              <p className="text-slate-500 text-center mb-8 max-w-2xl mx-auto">
                Quick reference for popular paper sizes like A4, Letter (8.5×11), and photo sizes (4×6, 5×7, 8×10). 
                <span className="text-cyan-600 font-medium"> Values update automatically</span> when you change the DPI above.
              </p>

              {/* Dynamic Size Table Component */}
              <DynamicSizeTable />
            </div>
          </section>

          {/* Use Cases Section */}
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">Who Uses an Inches to Pixels Converter?</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                Our pixel converter calculator is trusted by professionals and hobbyists alike 
                for accurate measurements in their digital and print projects.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: '🎨',
                    title: 'Graphic Designers',
                    description: 'Convert print dimensions to screen sizes for web graphics, social media images, and digital assets at proper resolution.'
                  },
                  {
                    icon: '📸',
                    title: 'Photographers',
                    description: 'Calculate exact pixel dimensions for photo prints, ensure proper resolution for enlargements and gallery prints.'
                  },
                  {
                    icon: '🖥️',
                    title: 'Web Developers',
                    description: 'Determine correct image sizes for responsive web design, optimize images for different screen DPI values.'
                  },
                  {
                    icon: '🖨️',
                    title: 'Print Professionals',
                    description: 'Convert digital specifications to print-ready dimensions, verify image quality before production.'
                  }
                ].map((item) => (
                  <div key={item.title} className="glass-card p-6 flex gap-4">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <h3 className="text-slate-800 font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-slate-500 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="section border-t border-slate-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                <span className="gradient-text">Frequently Asked Questions</span>
              </h2>
              <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
                Find answers to common questions about converting between inches and pixels.
              </p>

              <div className="space-y-4">
                {[
                  {
                    question: 'How many pixels in an inch?',
                    answer: 'The number of pixels in an inch depends on the DPI (Dots Per Inch) setting. At 72 DPI, there are 72 pixels per inch. At 96 DPI (Windows default), there are 96 pixels. For high-quality print at 300 DPI, there are 300 pixels per inch.'
                  },
                  {
                    question: 'What is the difference between DPI and PPI?',
                    answer: 'DPI (Dots Per Inch) refers to print resolution the number of ink dots a printer places per inch. PPI (Pixels Per Inch) refers to screen resolution the number of pixels displayed per inch on a monitor. For digital work, they are often used interchangeably.'
                  },
                  {
                    question: 'What DPI should I use for web images?',
                    answer: 'For web images, 72 DPI is the traditional standard, though modern displays vary. The actual pixel dimensions matter more than DPI for web use, as browsers render images based on pixel count, not DPI settings.'
                  },
                  {
                    question: 'What DPI is best for printing?',
                    answer: '300 DPI is the industry standard for high-quality print work, including professional photography, magazines, and marketing materials. For basic document printing, 150 DPI is usually sufficient.'
                  },
                  {
                    question: 'How do I calculate A4 size in pixels?',
                    answer: 'A4 paper is 8.27 × 11.69 inches. At 300 DPI: 8.27 × 300 = 2,481 pixels wide and 11.69 × 300 = 3,507 pixels tall. At 72 DPI: 595 × 842 pixels.'
                  },
                  {
                    question: 'What is 8.5 × 11 inches in pixels?',
                    answer: 'US Letter size (8.5 × 11 inches) at 300 DPI equals 2,550 × 3,300 pixels. At 96 DPI (Windows default), it equals 816 × 1,056 pixels. Our converter calculates this instantly for any DPI.'
                  }
                ].map((faq, index) => (
                  <details 
                    key={index} 
                    className="glass-card group"
                    itemScope 
                    itemProp="mainEntity" 
                    itemType="https://schema.org/Question"
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <h3 className="text-slate-800 font-medium pr-4" itemProp="name">{faq.question}</h3>
                      <svg 
                        className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div 
                      className="px-6 pb-6 text-slate-600"
                      itemScope 
                      itemProp="acceptedAnswer" 
                      itemType="https://schema.org/Answer"
                    >
                      <p itemProp="text">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="section border-t border-slate-200">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text">Ready to Convert?</span>
              </h2>
              <p className="text-slate-500 mb-8">
                Our inches to pixels converter is always free to use. 
                Bookmark this page for quick access whenever you need accurate conversions.
              </p>
              <ScrollToTopButton />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </DpiProvider>
  );
}
