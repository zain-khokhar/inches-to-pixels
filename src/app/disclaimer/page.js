import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Disclaimer',
  description: 'Disclaimer for Inches to Pixels. Important information about the use of our converter tools and the accuracy of results.',
  openGraph: {
    title: 'Disclaimer | Inches to Pixels',
    description: 'Important disclaimer information for Inches to Pixels converter tools.',
  }
};

export default function DisclaimerPage() {
  const lastUpdated = 'January 20, 2026';

  const sections = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'General Disclaimer',
      content: `The information and tools provided on Inches to Pixels (inches-to-pixels.vercel.app/) are for general informational purposes only. While we strive to provide accurate and up-to-date information, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Calculation Results',
      content: `Our conversion tools use standard mathematical formulas to calculate results. The formula for converting inches to pixels is: Pixels = Inches × DPI (Dots Per Inch).

While our calculations are mathematically accurate, please note:
• Actual results may vary based on your device's specific DPI/PPI settings
• Different software applications may interpret pixel values differently
• Printer and monitor calibration can affect real-world output
• Rounding may be applied to results for display purposes

We strongly recommend verifying calculations independently for any professional, commercial, or critical applications.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'No Professional Advice',
      content: `The content on this website does not constitute professional advice of any kind. Whether you are a designer, photographer, developer, or print professional, you should:
• Verify all conversion results before use in production
• Consult with relevant professionals for critical projects
• Test output on your specific devices and equipment
• Not rely solely on our tools for mission-critical applications`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
      title: 'External Links',
      content: `Our website may contain links to external websites that are not under our control. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorsement of the views expressed within them.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: 'Website Availability',
      content: `We make every effort to keep the website running smoothly. However, we take no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      title: 'Limitation of Liability',
      content: `To the fullest extent permitted by law, Inches to Pixels excludes all liability for any loss or damage arising out of or in connection with your use of this website. This includes, without limitation, direct loss, loss of business or profits, damage to your computer, software, systems, and programs, and any indirect or consequential loss.

Any reliance you place on the information or tools provided on this website is strictly at your own risk.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Your Responsibilities',
      content: `By using our tools, you agree that:
• You will verify results for any critical or professional use
• You understand and accept the limitations of our calculations
• You will not hold us liable for any errors or inaccuracies
• You will use the tools in accordance with our Terms of Service`
    }
  ];

  return (
    <>
      <Header />
      
      <main className="pt-24 pb-16">
        <section className="section relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="gradient-text">Disclaimer</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
                Important information about the use of our converter tools.
              </p>
              <p className="text-slate-400 text-sm mt-4">Last updated: {lastUpdated}</p>
            </div>
          </div>
        </section>

        <section className="section border-t border-slate-200">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-8">
              {sections.map((section, index) => (
                <div key={index} className="glass-card p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      {section.icon}
                    </span>
                    {section.title}
                  </h2>
                  <div className="text-slate-600 leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              ))}

              <div className="glass-card p-8 md:p-10">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  Questions?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  If you have any questions about this Disclaimer, please contact us:
                </p>
                <a href="/contact" className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium transition-colors">
                  Visit our Contact Page
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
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
