import type { Metadata } from 'next';
import { Noto_Sans_Thai } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MotionGate } from '@/components/motion/MotionGate';
import { PixelField } from '@/components/motion/PixelField';
import { ClickSound } from '@/components/ClickSound';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getDriveThumbnailUrl } from '@/lib/google-drive';
import './globals.css';

// One family for every Thai and Latin word on the site. Coordinates and codes
// use VCR OSD Mono, self-hosted from /public/fonts (see globals.css).
const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-noto-thai',
  display: 'swap',
});

const schoolLogoIconUrl = getDriveThumbnailUrl(PORTFOLIO_DATA.school.logoId, 128);

export const metadata: Metadata = {
  title: {
    default: PORTFOLIO_DATA.siteTitle,
    template: '%s | อนุพงศ์ พลายรักษา',
  },
  description:
    'เว็บไซต์รายงานผลการฝึกประสบการณ์วิชาชีพครู นายอนุพงศ์ พลายรักษา ภาควิชาคอมพิวเตอร์ศึกษา มจพ. ปฏิบัติการสอน ณ โรงเรียนจิตรลดาวิชาชีพ (CDTI) ปีการศึกษา 2569',
  icons: {
    icon: schoolLogoIconUrl,
    apple: schoolLogoIconUrl,
  },
  robots: {
    index: false,
    follow: false,
  },
};

const themeInitScript = `(function(){try{var k='cdti-theme';var s=localStorage.getItem(k);var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      suppressHydrationWarning
      className={notoSansThai.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <MotionGate />
        <PixelField />
        <ClickSound />
        <Navbar />
        <main className="relative flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
