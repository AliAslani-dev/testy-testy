import { Box, Typography, Chip, Button } from '@mui/material';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';

import {
  heroStyles,
  mainTitleStyles,
  mobileTitleStyles,
  tabletTitleStyles,
  chipContainerStyles,
  chipStyles,
  buttonGroupStyles,
  primaryButtonStyles,
  secondaryButtonStyles,
  supportButtonStyles,
} from '../styles';

import ScrollButton from './ScrollButton';
import { wholesalersIntroList } from '@/components/wholesalers/data';

interface HeroSectionProps {
  t: (key: string) => string;
}

export default function HeroSection({ t }: HeroSectionProps) {
  return (
    <Box sx={heroStyles.container}>
      <Box sx={heroStyles.wrapper}>
        <Box component="header" sx={heroStyles.header}>
          {/* عنوان اصلی */}
          <Box sx={heroStyles.titleContainer}>
            <Typography component="h1" variant="h1" sx={mainTitleStyles}>
              {t('zar_hub')}
            </Typography>

            <Typography component="h2" variant="h2" sx={mobileTitleStyles}>
              {t('title')}
            </Typography>

            <Typography component="h2" variant="h2" sx={tabletTitleStyles}>
              {t('title_tablet')}
            </Typography>
          </Box>

          {/* لیست چیپ‌ها */}
          <Box sx={chipContainerStyles}>
            {wholesalersIntroList.map((text, i) => (
              <Chip key={i} label={text.fa} sx={chipStyles} />
            ))}
          </Box>

          {/* دکمه‌ها */}
          <Box sx={buttonGroupStyles}>
            {/* دکمه ثبت‌نام - سمت کلاینت */}
            <ScrollButton text={t('signup_button')} />

            {/* دکمه راهنمایی - سمت کلاینت */}
            <ScrollButton 
              text={t('help_button')} 
              variant="secondary" 
            />

            {/* دکمه پشتیبانی - استاتیک */}
            <Button
              component="a"
              href="tel:+982188903594"
              startIcon={<HeadsetMicIcon />}
              sx={supportButtonStyles}
            >
              {t('support')}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}