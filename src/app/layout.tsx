import type { Metadata } from 'next';
import { Prompt, Sarabun } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import './globals.css';

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-prompt',
  display: 'swap',
});

const sarabun = Sarabun({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sarabun',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: PORTFOLIO_DATA.siteTitle,
    template: '%s | อนุพงศ์ พลายรักษา',
  },
  description:
    'เว็บไซต์รายงานผลการฝึกประสบการณ์วิชาชีพครู นายอนุพงศ์ พลายรักษา ภาควิชาคอมพิวเตอร์ศึกษา มจพ. ปฏิบัติการสอน ณ โรงเรียนจิตรลดาวิชาชีพ (CDTI) ปีการศึกษา 2569',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${prompt.variable} ${sarabun.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="relative flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
