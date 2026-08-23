import './globals.css';
import type { Metadata, Viewport } from 'next';
import Providers from './Providers';
import Header from '@/components/header';
import { Box } from '@mui/material';
import Footer from '@/components/footer';
import BottomNavigation from '@/components/bottom-navigation';
import Script from 'next/script';
import { SITE } from '@/lib/seo/constants';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title.default,
    template: SITE.title.template,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author.name, url: SITE.author.url }],
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/logos/ZarHubFavIcon.png', type: 'image/png' }],
    apple: '/logos/ZarHubFavIcon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE.name,
    title: SITE.title.default,
    description: SITE.description,
    locale: SITE.locale,
    images: [{ url: '/images/ZarHubShowcase.jpg', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title.default,
    description: SITE.description,
    images: ['/images/ZarHubShowcase.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: SITE.themeColor,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ backgroundColor: '#f2f3f6' }}>
        <Script
          id="contentsquare-script"
          src="https://t.contentsquare.net/uxa/64faa6ed0f3d5.js"
          strategy="afterInteractive"
        />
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