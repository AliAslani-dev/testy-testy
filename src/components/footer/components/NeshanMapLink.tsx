import Image from 'next/image';
import theme from '@/styles/Theme';
import useText from '@/hooks/useText';
import { Box, Link as MuiLink, Typography, useMediaQuery } from '@mui/material';
import { useLang } from '@/hooks/LanContext';

const NeshanMapLink = () => {
  const { lang } = useLang();
  const { t } = useText('footer', lang);
  const isLessThanSm = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });
  const imageSize = isLessThanSm ? 200 : 250;

  return (
    <Box
      component={MuiLink}
      href="https://neshan.org/maps/places/_bvHu7GxirWX#c35.715-51.414-20z-0p"
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        position: 'relative',
        display: 'inline-block',
        width: `${imageSize}px`,
        minWidth: `${imageSize}px`,
        height: `${imageSize}px`,
        maxWidth: `${imageSize}px`,
        border: '1px solid rgb(205, 205, 205)',
        borderRadius: '20px',
        alignSelf: 'center',
        overflow: 'hidden',
        lineHeight: 0,
        textDecoration: 'none',
        transition: 'all 0.2s ease',
        '&:hover': {
          opacity: 0.8,
        },
      }}
    >
      <Box
        sx={{
          bgcolor: 'white',
          position: 'absolute',
          bottom: '5px',
          right: '12px',
          padding: '2px 8px',
          borderRadius: '10px',
        }}
      >
        <Typography sx={{ fontSize: { xs: '12px', sm: '14px' } }}>{t('location_link')}</Typography>
      </Box>
      <Image
        src="/images/Location.jpg"
        alt="مشاهده موقعیت در نشان"
        width={isLessThanSm ? 200 : 250}
        height={isLessThanSm ? 200 : 250}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        loading="lazy"
      />
    </Box>
  );
};

export default NeshanMapLink;
