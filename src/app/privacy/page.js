import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Inches to Pixels. Learn how we handle your data, what information we collect, and how we protect your privacy when using our converter tools.',
  openGraph: {
    title: 'Privacy Policy | Inches to Pixels',
    description: 'Learn how Inches to Pixels handles your data and protects your privacy.',
  }
};

export default function PrivacyPolicyPage() {
  const lastUpdated = 'January 20, 2026';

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
                Privacy <span className="gradient-text">Policy</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
                Your privacy is important to us. This policy explains how we handle your data.
              </p>
              <p className="text-slate-400 text-sm mt-4">
                Last updated: {lastUpdated}
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="section border-t border-slate-200">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <article className="prose prose-slate prose-lg max-w-none">
                
                {/* Introduction */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    Introduction
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Welcome to Inches to Pixels (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy 
                    and ensuring transparency about how we handle information when you use our website at 
                    inches-to-pixels.vercel.app/ (the &quot;Service&quot;).
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    This Privacy Policy describes our practices regarding the collection, use, and disclosure 
                    of information when you use our Service. By using our Service, you agree to the collection 
                    and use of information in accordance with this policy.
                  </p>
                </div>

                {/* Information We Collect */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </span>
                    Information We Collect
                  </h2>
                  
                  <h3 className="text-lg font-semibold text-slate-700 mt-6 mb-3">Information You Provide</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Our converter tools are designed to work entirely in your browser. We do not require 
                    you to create an account, provide personal information, or submit any data to our servers 
                    to use the conversion features.
                  </p>

                  <h3 className="text-lg font-semibold text-slate-700 mt-6 mb-3">Automatically Collected Information</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    When you visit our website, we may automatically collect certain information about your 
                    device and usage patterns, including:
                  </p>
                  <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                    <li>Browser type and version</li>
                    <li>Operating system</li>
                    <li>Pages visited and time spent on pages</li>
                    <li>Referring website addresses</li>
                    <li>IP address (anonymized where possible)</li>
                    <li>Device type (desktop, mobile, tablet)</li>
                  </ul>
                </div>

                {/* How We Use Information */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </span>
                    How We Use Information
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Any information collected is used solely to:
                  </p>
                  <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                    <li>Improve and optimize our website performance</li>
                    <li>Understand how visitors interact with our tools</li>
                    <li>Identify and fix technical issues</li>
                    <li>Analyze traffic patterns and trends</li>
                    <li>Ensure the security of our Service</li>
                  </ul>
                </div>

                {/* Cookies and Tracking */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    Cookies and Tracking Technologies
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    We may use cookies and similar tracking technologies to enhance your experience. 
                    Cookies are small data files stored on your device that help us:
                  </p>
                  <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4 mb-4">
                    <li>Remember your preferences (like DPI settings)</li>
                    <li>Understand how you use our website</li>
                    <li>Improve our services based on user behavior</li>
                  </ul>
                  <p className="text-slate-600 leading-relaxed">
                    You can control cookie settings through your browser. Disabling cookies may affect 
                    some features of our website.
                  </p>
                </div>

                {/* Third-Party Services */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </span>
                    Third-Party Services
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    We may use third-party services for analytics and website optimization. These services 
                    may collect information about your use of our website. Third-party services have their 
                    own privacy policies governing their use of your information.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    We do not sell, trade, or rent your personal information to third parties.
                  </p>
                </div>

                {/* Data Security */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </span>
                    Data Security
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    We take reasonable measures to protect the security of any information collected. 
                    Our website uses HTTPS encryption to secure data transmission between your browser 
                    and our servers.
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    However, please be aware that no method of transmission over the Internet or 
                    electronic storage is 100% secure. While we strive to protect your information, 
                    we cannot guarantee absolute security.
                  </p>
                </div>

                {/* Children's Privacy */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </span>
                    Children&apos;s Privacy
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    Our Service is not directed to children under the age of 13. We do not knowingly 
                    collect personal information from children under 13. If you are a parent or guardian 
                    and believe your child has provided us with personal information, please contact us, 
                    and we will take steps to remove such information.
                  </p>
                </div>

                {/* Your Rights */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </span>
                    Your Rights
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    Depending on your location, you may have certain rights regarding your information:
                  </p>
                  <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                    <li>Right to access information we hold about you</li>
                    <li>Right to request correction of inaccurate information</li>
                    <li>Right to request deletion of your information</li>
                    <li>Right to object to processing of your information</li>
                    <li>Right to data portability</li>
                  </ul>
                </div>

                {/* Changes to This Policy */}
                <div className="glass-card p-8 md:p-10 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </span>
                    Changes to This Policy
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    We may update this Privacy Policy from time to time. Any changes will be posted on 
                    this page with an updated revision date. We encourage you to review this Privacy 
                    Policy periodically for any changes. Your continued use of the Service after any 
                    changes constitutes acceptance of the updated policy.
                  </p>
                </div>

                {/* Contact Us */}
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
                    If you have any questions about this Privacy Policy or our data practices, 
                    please contact us:
                  </p>
                  <a 
                    href="/contact" 
                    className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium transition-colors"
                  >
                    Visit our Contact Page
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>

              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
