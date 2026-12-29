import type { Metadata } from 'next';
import { Baloo_Thambi_2, Mukta_Malar } from 'next/font/google';
import './globals.css';

const balooThambi = Baloo_Thambi_2({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-baloo',
  display: 'swap',
});

const muktaMalar = Mukta_Malar({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mukta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vani Vidyalaya Senior Secondary & Junior College (CBSE) | K.K. Nagar West, Chennai',
  description:
    'Vani Vidyalaya Senior Secondary & Junior College (CBSE Affiliation No. 1930186, School Code 55133), K.K. Nagar West, Chennai. Nurturing academic excellence, Indian values, and holistic growth since 2002.',
  keywords: [
    'Vani Vidyalaya',
    'CBSE School Chennai',
    'K.K. Nagar West',
    'Meenakshi Group of Institutions',
    'Admissions 2027-28',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${balooThambi.variable} ${muktaMalar.variable}`}>
      <body className="bg-[#FBFCFA] text-[#17252A] antialiased selection:bg-[#F2B705]/30 selection:text-[#17252A]">
        {children}
      </body>
    </html>
  );
}
