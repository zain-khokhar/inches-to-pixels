import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Inches to Pixels. Read our terms and conditions for using our free online converter tools.',
  openGraph: {
    title: 'Terms of Service | Inches to Pixels',
    description: 'Terms and conditions for using Inches to Pixels converter tools.',
  }
};

export default function TermsOfServicePage() {
  const lastUpdated = 'January 20, 2026';

  const sections = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Acceptance of Terms',
      content: `By accessing and using Inches to Pixels ("the Service") at inches-to-pixels.vercel.app/, you accept and agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.

These Terms apply to all visitors, users, and others who access or use the Service. We reserve the right to update these Terms at any time. Continued use of the Service following any changes constitutes acceptance of those changes.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Description of Service',
      content: `Inches to Pixels provides free online tools for converting between different units of measurement, including:

• Inches to Pixels and Pixels to Inches conversion
• Millimeters to Pixels and Pixels to Millimeters conversion
• Centimeters to Pixels and Pixels to Centimeters conversion
• Points to Pixels and Pixels to Points conversion
• DPI/PPI calculations and reference tables

The Service is provided "as is" and is intended for general informational and convenience purposes.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      title: 'Use of Service',
      content: `You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:

• Use the Service in any way that violates applicable laws or regulations
• Attempt to interfere with or disrupt the Service or its servers
• Attempt to gain unauthorized access to any part of the Service
• Use automated systems or software to extract data from the Service
• Transmit any viruses, malware, or other harmful code
• Impersonate any person or entity or misrepresent your affiliation`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Accuracy of Results',
      content: `While we strive to provide accurate conversion calculations, we make no guarantees regarding the accuracy, completeness, or reliability of any conversion results provided by the Service.

Our calculations are based on standard mathematical formulas (e.g., Pixels = Inches × DPI). Results may vary depending on specific device settings, rounding, and software variations.

For professional or critical applications, we recommend verifying results independently. You are solely responsible for validation of results for your specific use case.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Intellectual Property',
      content: `The Service and its original content, features, and functionality are owned by Inches to Pixels and are protected by international copyright, trademark, and other intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit any part of the Service without our prior written consent, except as expressly permitted by these Terms.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      title: 'Disclaimer of Warranties',
      content: `THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:

• Implied warranties of merchantability
• Fitness for a particular purpose
• Non-infringement
• Accuracy or reliability of results
• Uninterrupted or error-free operation

We do not warrant that the Service will meet your requirements or expectations.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
      title: 'Limitation of Liability',
      content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, INCHES TO PIXELS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING:

• Loss of profits, data, or goodwill
• Service interruption or computer damage
• Cost of substitute services
• Any damages arising from use of the Service

Our liability is limited regardless of the legal theory and even if we have been advised of the possibility of such damages.`
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      title: 'Changes to Terms',
      content: `We reserve the right to modify or replace these Terms at any time at our sole discretion. By continuing to access or use the Service after revisions become effective, you agree to be bound by the revised terms.`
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
                Terms of <span className="gradient-text">Service</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
                Please read these terms carefully before using our services.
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
                  Contact Us
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  If you have any questions about these Terms of Service, please contact us:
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
