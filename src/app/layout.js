import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL('https://inchestopixels.com'),
  title: {
    default: 'Inches to Pixels Converter | Free Online DPI Calculator',
    template: '%s | Inches to Pixels'
  },
  description: 'Free online inches to pixels converter. Convert inches to pixels at 72, 96, 150, 300 DPI. Calculate pixels per inch (PPI) for web, print, and screen. Supports A4, 4x6, 8.5x11, and custom sizes.',
  keywords: [
    'inches to pixels',
    'inches to pixels converter',
    'convert inches to pixels',
    'pixels to inches',
    'pixels to inches converter',
    'inch to px',
    'ppi calculator',
    'dpi to pixels',
    'dpi to px',
    'how many pixels in an inch',
    'pixels per inch calculator',
    '300 dpi inches to pixels',
    '96 dpi inches to pixels',
    '72 dpi to pixels',
    'A4 size in pixels',
    '8.5 x 11 inches to pixels',
    'inches to pixels calculator online'
  ],
  authors: [{ name: 'Inches to Pixels' }],
  creator: 'Inches to Pixels',
  publisher: 'Inches to Pixels',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://inchestopixels.com',
    siteName: 'Inches to Pixels',
    title: 'Inches to Pixels Converter | Free Online DPI Calculator',
    description: 'Free online inches to pixels converter. Calculate pixels at any DPI for web and print design.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Inches to Pixels Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inches to Pixels Converter | Free Online DPI Calculator',
    description: 'Free online inches to pixels converter. Calculate pixels at any DPI for web and print design.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://inchestopixels.com',
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

// JSON-LD Structured Data
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Inches to Pixels Converter',
  description: 'Free online tool to convert inches to pixels and pixels to inches at various DPI settings.',
  url: 'https://inchestopixels.com',
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  },
  featureList: [
    'Convert inches to pixels',
    'Convert pixels to inches',
    'Multiple DPI presets (72, 96, 150, 300)',
    'Custom DPI support',
    'Common paper size calculator'
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0a0a0f" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
