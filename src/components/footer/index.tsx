'use client';

import useText from '@/hooks/useText';
import theme from '@/styles/Theme';
import { Box, useMediaQuery, IconButton, Typography, Divider } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneIcon from '@mui/icons-material/Phone';
import AparatIcon from '../shared/icon/AparatIcon';
import Image from 'next/image';
import Link from 'next/link';
import { FooterAccessItem, footerAccessItems } from './data';
import NeshanMapLink from './components/NeshanMapLink';
import { useLang } from '@/hooks/LanContext';
import { MAIN_COLOR } from '@/constants';

const accessItemCreator = (item: FooterAccessItem) => {
  const isExternal = item.external;

  return (
    <Typography
      key={item.title.en}
      component={Link}
      href={item.link}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      variant="body1"
      sx={{
        fontSize: '14px',
        fontWeight: 400,
        cursor: 'pointer',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'color 0.2s ease',
        '&:hover': { color: MAIN_COLOR },
      }}
    >
      {item.title.fa}
    </Typography>
  );
};

const Footer: React.FC = () => {
  useMediaQuery(theme.breakpoints.down('lg'), { noSsr: true });

  const isLessThanSm = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });

  const { lang } = useLang();
  const { t } = useText('footer', lang);

  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        display: 'flex',
        width: {
          xs: 'calc(100% - 48px)',
          sm: 'calc(100% - 120px)',
          md: 'calc(100% - 240px)',
          lg: '100%',
        },
        paddingX: { xs: '24px', sm: '60px', md: '120px', lg: 0 },
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: '60px',
          width: { xs: '100%', sm: '100%', md: '100%', lg: '1100px' },
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        {/* logo */}
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            justifyContent: { xs: 'center', sm: 'center', md: 'center', lg: 'start' },
          }}
        >
          <Link href="/" aria-label="صفحه اصلی زرهاب" style={{ width: 'fit-content' }}>
            <Image src="/logos/ZarHubFaIcon.png" alt="لوگوی زرهاب" width={110} height={47} />
          </Link>
        </Box>
        {/* middle_box */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'column', md: 'column', lg: 'row' },
            gap: { xs: '30px', sm: '30px', md: '30px', lg: '30px' },
            width: '100%',
          }}
        >
          {/* address, phone, social_media */}
          <Box
            sx={{
              width: { xs: '100%', sm: '100%', md: '100%', lg: '70%' },
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'center', sm: 'center', md: 'center', lg: 'start' },
              gap: { xs: '15px', sm: '15px', md: '15px', lg: '40px' },
            }}
          >
            {/* address */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row', md: 'row', lg: 'row' },
                gap: '4px',
                alignItems: { xs: 'center', sm: 'start', md: 'start', lg: 'start' },
              }}
            >
              <Typography
                component="span"
                variant="body1"
                sx={{ fontSize: '14px', fontWeight: 700, color: 'rgb(135, 135, 135)' }}
              >
                {t('address')}
              </Typography>
              <Typography
                component="address"
                variant="body1"
                sx={{
                  fontSize: '14px',
                  fontWeight: 400,
                  textAlign: { xs: 'center', sm: 'center', md: 'center', lg: 'start' },
                  fontStyle: 'normal',
                  m: 0,
                }}
              >
                {t('address_value')}
              </Typography>
            </Box>

            {/* phone */}
            <Box sx={{ display: 'flex', gap: '4px' }}>
              <Typography
                component="span"
                variant="body1"
                sx={{ fontSize: '14px', fontWeight: 700, color: 'rgb(135, 135, 135)' }}
              >
                {t('phone')}
              </Typography>
              <Typography
                component="span"
                variant="body1"
                sx={{ fontSize: '14px', fontWeight: 400 }}
              >
                {t('phone_value')}
              </Typography>
            </Box>

            {/* social media */}
            <Box
              sx={{ display: 'flex', alignItems: 'cneter', gap: '15px' }}
              aria-label="شبکه‌های اجتماعی"
            >
              {/* <IconButton
                component={Link}
                href="https://www.instagram.com/zarplus.app?igsh=MXV0dDJlNTVpZzNhNQ=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام زرهاب"
              >
                <InstagramIcon
                  sx={{
                    color: MAIN_COLOR,
                    width: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                    height: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                  }}
                />
              </IconButton> */}

              {/* <IconButton
                component={Link}
                href="https://wa.me/989373883441"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساپ زرهاب"
              >
                <WhatsAppIcon
                  sx={{
                    color: MAIN_COLOR,
                    width: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                    height: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                  }}
                />
              </IconButton> */}

              {/* <IconButton
                component={Link}
                href="https://www.aparat.com/zarplus"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="آپارات زرهاب"
              >
                <AparatIcon
                  color={MAIN_COLOR}
                  sx={{
                    width: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                    height: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                  }}
                />
              </IconButton> */}

              <IconButton component="a" href="tel:+982188903594" aria-label="تماس تلفنی">
                <PhoneIcon
                  sx={{
                    color: MAIN_COLOR,
                    width: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                    height: { sx: '20px', sm: '24px', md: '30px', lg: '30px' },
                  }}
                />
              </IconButton>
            </Box>
          </Box>

          {/* access */}
          <Box
            component="nav"
            aria-label="دسترسی‌های فوتر"
            sx={{
              position: 'relative',
              width: { xs: '100%', sm: '100%', md: '100%', lg: '30%' },
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'center', sm: 'center', md: 'center', lg: 'start' },
              gap: '20px',
            }}
          >
            <Typography
              component="h2"
              variant="body1"
              sx={{ fontSize: '16px', fontWeight: 400, color: 'rgb(135, 135, 135)', m: 0 }}
            >
              {t('access')}
            </Typography>

            <Box
              component="ul"
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: { xs: 'center', sm: 'center', md: 'center', lg: 'start' },
                gap: '18px',
                m: 0,
                p: 0,
                listStyle: 'none',
              }}
            >
              {footerAccessItems.map((item) => (
                <Box component="li" key={item.title.en}>
                  {accessItemCreator(item)}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            py: '4px',
            gap: { xs: '30px', md: '10px' },
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '30px', mt: '20px' }}>
            <Typography sx={{ fontSize: '22px', fontWeight: 700, color: 'rgb(152, 119, 11)' }}>
              {t('why_zarhub')}
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '14px', sm: '15px' },
                fontWeight: 400,
                color: 'rgb(46, 46, 46)',
                whiteSpace: 'pre-line',
              }}
            >
              {t('zarhub_description')}
            </Typography>
          </Box>
          {/* <iframe
            src="https://neshan.org/maps/@35.71497344053617,51.41359662768726,14z,0p,0r/data=0"
            width={isLessThanSm ? '200' : '250'}
            height={isLessThanSm ? '200' : '250'}
            style={{
              border: '1px solid rgb(205, 205, 205)',
              borderRadius: '20px',
              alignSelf: 'center',
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          /> */}
          <NeshanMapLink />
        </Box>
        <Divider />
        <Typography
          component="small"
          sx={{
            fontSize: '12px',
            fontWeight: 200,
            alignSelf: 'center',
            paddingBottom: { xs: '120px', sm: '120px', md: '120px', lg: '20px' },
            // paddingBottom: '20px',
          }}
        >
          {t('footer_copyright')}
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
