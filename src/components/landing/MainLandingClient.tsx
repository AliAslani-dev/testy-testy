'use client';

import Link from 'next/link';
import { FunctionComponent, useRef } from 'react';
import BusinessIcon from '@mui/icons-material/Business';
import HandshakeIcon from '@mui/icons-material/Handshake';
import StorefrontIcon from '@mui/icons-material/Storefront';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { alpha, Box, Button, Typography, SvgIconProps, Container, styled } from '@mui/material';
import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';
import { MAIN_COLOR, SECONDARY_COLOR } from '@/constants';

interface LandingItem {
  id: string;
  title: { fa: string; en: string; tu: string };
  description: { fa: string; en: string; tu: string };
  icon: React.ComponentType<SvgIconProps>;
  buttonText: { fa: string; en: string; tu: string };
  buttonLink: string;
}

export const landingIntroList: LandingItem[] = [
  {
    id: 'wholesaler',
    title: {
      fa: 'بنکداران: دسترسی به مشتریان بیشتر، فروش بیشتر',
      en: 'Wholesalers: More Customers, More Sales',
      tu: 'Toptancılar: Daha Fazla Müşteri, Daha Fazla Satış',
    },
    description: {
      fa: 'به صدها ویترین‌دار دسترسی پیدا کنید و فروش خود را با اجرت دلخواه و بدون دردسر گسترش دهید. ما زیرساختی امن و مقیاس‌پذیر برای رشد کسب‌وکار شما فراهم می‌کنیم.',
      en: 'Access hundreds of Gallery Owners and expand your sales with your desired labor fees, hassle-free. We provide a secure and scalable infrastructure for your business growth.',
      tu: 'Yüzlerce Galeri Sahibine erişin ve satışlarınızı istediğiniz işçilik ücretleriyle zahmetsizce genişletin. İşinizin büyümesi için güvenli ve ölçeklenebilir bir altyapı sağlıyoruz.',
    },
    icon: BusinessIcon,
    buttonText: {
      fa: 'جزئیات بیشتر',
      en: 'More Details',
      tu: 'Daha Fazla Detay',
    },
    buttonLink: '/wholesalers',
  },
  {
    id: 'gallery',
    title: {
      fa: 'ویترین‌داران: دسترسی سریع‌تر به کالا، با قیمت و شرایط بهتر',
      en: 'Gallery Owners: Faster Access to Goods, Better Prices and Terms',
      tu: 'Galeri Sahipleri: Ürünlere Daha Hızlı Erişim, Daha İyi Fiyat ve Şartlar',
    },
    description: {
      fa: 'کالاهای متنوع از بنکداران معتبر را با مقایسه شفاف قیمت و اجرت بیابید. خرید آسان، فرآیند پرداخت سریع و دسترسی به بسته‌های سودده، کسب‌وکار شما را رونق می‌بخشد.',
      en: 'Find diverse products from reputable wholesalers with transparent price and labor fee comparisons. Easy purchasing, fast payment processes, and access to profitable packages will boost your business.',
      tu: 'Şeffaf fiyat ve işçilik karşılaştırmalarıyla saygın toptancılardan çeşitli ürünler bulun. Kolay satın alma, hızlı ödeme süreçleri ve kârlı paketlere erişim işinizi canlandıracaktır.',
    },
    icon: StorefrontIcon,
    buttonText: {
      fa: 'جزئیات بیشتر',
      en: 'More Details',
      tu: 'Daha Fazla Detay',
    },
    buttonLink: '/galleries',
  },
  {
    id: 'revenue_model',
    title: {
      fa: 'ارزش‌آفرینی پایدار برای رشد شما',
      en: 'Sustainable Value Creation for Your Growth',
      tu: 'Büyümeniz İçin Sürdürülebilir Değer Yaratma',
    },
    description: {
      fa: 'ما با ایجاد زیرساخت و کاهش اصطکاک در بازار، به رشد کسب‌وکار شما کمک می‌کنیم. درآمد ما از این ارزش‌آفرینی حاصل می‌شود، نه از کسر سهم از معاملات شما.',
      en: 'We help your business grow by building infrastructure and reducing market friction. Our revenue comes from this value creation, not by taking a cut from your transactions.',
      tu: 'Altyapı oluşturarak ve piyasadaki sürtünmeyi azaltarak işinizin büyümesine yardımcı oluyoruz. Gelirimiz, işlemlerinizden pay alarak değil, bu değer yaratımından elde edilmektedir.',
    },
    icon: MonetizationOnIcon,
    buttonText: {
      fa: 'بیشتر بدانید',
      en: 'Learn More',
      tu: 'Daha Fazlasını Öğrenin',
    },
    buttonLink: '/about#revenue',
  },
];

const LogoImage = styled('img')(({ theme }) => ({
  width: 'auto',
  height: '2.5rem',
  [theme.breakpoints.up('sm')]: { height: '3rem' },
  [theme.breakpoints.up('md')]: { height: '3.8rem' },
}));

const LandingPageContent: FunctionComponent = () => {
  const { lang } = useLang();
  const { t } = useText('base', lang);
  const signupRef = useRef<HTMLDivElement | null>(null);
  const scrollToSignup = () => {
    signupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const featureCards = landingIntroList.filter(
    (item) => item.id === 'wholesaler' || item.id === 'gallery',
  );
  const revenueItem = landingIntroList.find((item) => item.id === 'revenue_model');

  const getColorScheme = (id: string) => {
    if (id === 'wholesaler') {
      return {
        main: MAIN_COLOR,
        bg: 'rgb(254, 251, 245)',
        dark: '#cc9e11',
        light: alpha(MAIN_COLOR, 0.12),
        hover: alpha(MAIN_COLOR, 0.2),
      };
    } else {
      // gallery
      return {
        main: SECONDARY_COLOR,
        bg: 'rgb(247, 251, 247)',
        dark: '#159224',
        light: alpha(SECONDARY_COLOR, 0.12),
        hover: alpha(SECONDARY_COLOR, 0.2),
      };
    }
  };

  return (
    <Box component="article" sx={{ width: '100%', bgcolor: '#f2f3f6', overflow: 'hidden', pb: 12 }}>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Box
          component="section"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            pb: { xs: 6, md: 10 },
            pt: { xs: 6, md: 7 },
            gap: 3,
          }}
        >
          <LogoImage src="/logos/ZarHubText.svg" alt="زرهاب" />

          <Typography
            component="h2"
            variant="h2"
            sx={{
              fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' },
              fontWeight: 700,
              color: '#1e293b',
              maxWidth: '800px',
              lineHeight: 1.4,
              letterSpacing: '-0.01em',
            }}
          >
            {t('title')}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', sm: '1.1rem' },
              color: '#475569',
              maxWidth: '600px',
              lineHeight: 1.7,
            }}
          >
            {t('description')}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center', mt: 2 }}>
            <Button
              variant="contained"
              href="/wholesalers"
              size="large"
              sx={{
                borderRadius: '12px',
                px: 4,
                py: 1.2,
                fontWeight: 700,
                bgcolor: MAIN_COLOR,
                boxShadow: 0,
                '&:hover': {
                  bgcolor: '#cc9e11',
                  transform: 'scale(1.05)',
                  boxShadow: 0,
                },
                transition: 'all 0.4s ease-in-out',
              }}
            >
              {t('btn_1')}
            </Button>
            <Button
              variant="contained"
              href="/galleries"
              size="large"
              sx={{
                borderRadius: '12px',
                px: 4,
                py: 1.2,
                fontWeight: 700,
                bgcolor: SECONDARY_COLOR,
                boxShadow: 0,
                '&:hover': {
                  bgcolor: '#159224',
                  transform: 'scale(1.05)',
                  boxShadow: 0,
                },
                transition: 'all 0.4s ease-in-out',
              }}
            >
              {t('btn_2')}
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
          <Box ref={signupRef} component="section">
            <Typography
              component="h3"
              variant="h3"
              sx={{
                fontSize: { xs: '1.6rem', sm: '1.8rem', md: '2rem' },
                fontWeight: 600,
                textAlign: 'center',
                color: '#0f172a',
                mb: 6,
              }}
            >
              {t('qestion')}
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                gap: 3,
                justifyContent: 'center',
              }}
            >
              {featureCards.map((item) => {
                const IconComponent = item.icon;
                const colors = getColorScheme(item.id);
                return (
                  <Link href={item.buttonLink} style={{ textDecoration: 'none' }}>
                    <Box
                      key={item.id}
                      sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        p: 4,
                        bgcolor: 'white',
                        borderRadius: '32px',
                        boxShadow: '0 20px 35px -12px rgba(0,0,0,0.08)',
                        transition: 'all 0.6s ease-in-out',
                        '&:hover': {
                          transform: { xs: 0, md: 'scale(1.03)' },
                          bgcolor: colors.bg,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 80,
                          height: 80,
                          borderRadius: '24px',
                          bgcolor: colors.light,
                          mb: 3,
                          transition: '0.2s',
                          '&:hover': { bgcolor: colors.hover },
                        }}
                      >
                        <IconComponent sx={{ fontSize: 44, color: colors.main }} />
                      </Box>

                      <Typography
                        component="h4"
                        sx={{
                          fontSize: '1.5rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          mb: 2,
                        }}
                      >
                        {item.title.fa}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          color: '#475569',
                          lineHeight: 1.7,
                          mb: 4,
                          maxWidth: '600px',
                        }}
                      >
                        {item.description.fa}
                      </Typography>

                      <Button
                        variant="contained"
                        href={item.buttonLink}
                        sx={{
                          borderRadius: '40px',
                          bgcolor: colors.main,
                          px: 3,
                          py: 1,
                          fontWeight: 600,
                          boxShadow: 0,
                          '&:hover': {
                            bgcolor: colors.dark,
                            boxShadow: 0,
                          },
                          transition: 'all 0.4s ease-in-out',
                        }}
                      >
                        {item.buttonText.fa}
                      </Button>
                    </Box>
                  </Link>
                );
              })}
            </Box>
          </Box>

          {revenueItem && (
            <Box
              component="section"
              sx={{
                maxWidth: { xs: '600px', md: 'initial' },
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                gap: 6,
                bgcolor: 'white',
                borderRadius: '40px',
                p: { xs: 3, md: 5 },
                border: '1px solid rgba(212,160,23,0.15)',
                boxShadow: '0 20px 35px -12px rgba(0,0,0,0.08)',
                transition: 'all 0.6s ease-in-out',
                '&:hover': {
                  transform: { xs: 0, md: 'scale(1.03)' },
                },
              }}
            >
              {/* Icon on the left */}
              <Box
                sx={{
                  flex: 0.5,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Box
                  sx={{
                    bgcolor: alpha('#D4A017', 0.1),
                    borderRadius: '50%',
                    p: 3,
                    display: 'inline-flex',
                  }}
                >
                  <HandshakeIcon sx={{ fontSize: { xs: 80, md: 120 }, color: '#D4A017' }} />
                </Box>
              </Box>

              {/* Content */}
              <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'right' } }}>
                <Typography
                  component="h3"
                  sx={{
                    fontSize: { xs: '1.4rem', md: '1.6rem' },
                    fontWeight: 700,
                    color: '#0f172a',
                    mb: 2,
                  }}
                >
                  {revenueItem.title.fa}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: '1rem',
                    color: '#475569',
                    lineHeight: 1.7,
                    mb: 3,
                  }}
                >
                  {revenueItem.description.fa}
                </Typography>
                {/* <Button
                variant="contained"
                startIcon={<ArrowForwardIcon />}
                sx={{
                  borderRadius: '40px',
                  bgcolor: '#D4A017',
                  px: 3,
                  '&:hover': { bgcolor: MAIN_COLOR, transform: 'scale(1.05)' },
                  transition: 'transform 0.2s ease-in-out',
                }}
                onClick={() => {
                  if (revenueItem.buttonLink) {
                    console.log('Navigate to', revenueItem.buttonLink);
                  }
                }}
              >
                {revenueItem.buttonText}
              </Button> */}
              </Box>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default LandingPageContent;
