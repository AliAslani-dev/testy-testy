import './globals.css';
import type { Metadata, Viewport } from 'next';
import Providers from './Providers';
import Header from '@/components/header';
import { Box } from '@mui/material';
import Footer from '@/components/footer';
import BottomNavigation from '@/components/bottom-navigation';
import Script from 'next/script';

// export const metadata: Metadata = {
//   metadataBase: new URL('http://zarhub.net'),
//   alternates: {
//     canonical: '/',
//   },
//   title: {
//     default: 'زرهاب | پل ارتباطی هوشمند بین بنکداران و ویترین‌داران طلا',
//     template: '%s | زرهاب',
//   },
//   description: 'پل ارتباطی هوشمند بین بنکداران و ویترین‌داران طلا.',
//   applicationName: 'زرهاب',
//   icons: {
//     icon: [{ url: '/favicon.ico' }, { url: '/logos/ZarHubFavIcon.png', type: 'image/png' }],
//     apple: '/logos/ZarHubFavIcon.png',
//   },
//   robots: { index: true, follow: true },

//   openGraph: {
//     type: 'website',
//     url: '/',
//     siteName: 'زرهاب',
//     title: 'زرهاب | پل ارتباطی هوشمند بین بنکداران و ویترین‌داران طلا',
//     description: 'زرهاب، پل ارتباطی هوشمند بین بنکداران و ویترین‌داران طلا.',
//     images: [{ url: '/og.jpg', width: 1200, height: 900, alt: 'ZarHub' }],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'زرهاب | پل ارتباطی هوشمند بین بنکداران و ویترین‌داران طلا',
//     description: 'زرهاب، پل ارتباطی هوشمند بین بنکداران و ویترین‌داران طلا.',
//     images: ['/og.jpg'],
//   },
// };

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ backgroundColor: '#f2f3f6' }}>
        {/* Contentsquare */}
        <Script
          id="contentsquare-script"
          src="https://t.contentsquare.net/uxa/64faa6ed0f3d5.js"
          strategy="afterInteractive"
        />

        {/* Microsoft Clarity */}
        <Script id="clarity-script" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){
                (c[a].q=c[a].q||[]).push(arguments)
              };
              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "y11gs51fzg");
          `}
        </Script>

        <Providers>
          <Box sx={{ display: { xs: 'block', lg: 'none' } }}>
            <BottomNavigation />
          </Box>

          <Header />

          <Box
            component="main"
            sx={{
              overflow: 'visible',
              mt: { xs: 0, lg: '84px' },
              pb: { xs: '72px', lg: 0 },
            }}
          >
            {children}
          </Box>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
