// Intro.tsx
import { Box, Button, Chip, Typography } from '@mui/material';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';

import {
  introSectionStyles,
  headerWrapperStyles,
  headerStyles,
  titlesContainerStyles,
  mainTitleStyles,
  mobileTitleStyles,
  desktopTitleStyles,
  chipsContainerStyles,
  chipStyles,
  buttonsContainerStyles,
  supportButtonStyles,
} from './styles';

import ScrollButton from './ScrollButton';
import { galleriesIntroList } from './data';

interface IntroProps {
  t: (key: string) => string;
}

export default function Intro({ t }: IntroProps) {
  return (
    <Box sx={introSectionStyles}>
      <Box sx={headerWrapperStyles}>
        <Box component="header" sx={headerStyles}>
          {/* تایتل‌ها */}
          <Box sx={titlesContainerStyles}>
            <Typography component="h1" variant="h1" sx={mainTitleStyles}>
              {t('zar_hub')}
            </Typography>

            <Typography component="h2" variant="h2" sx={mobileTitleStyles}>
              {t('title')}
            </Typography>

            <Typography component="h2" variant="h2" sx={desktopTitleStyles}>
              {t('title_tablet')}
            </Typography>
          </Box>

          {/* لیست چیپ‌ها */}
          <Box sx={chipsContainerStyles}>
            {galleriesIntroList.map((text, i) => (
              <Chip key={i} label={text.fa} sx={chipStyles} />
            ))}
          </Box>

          {/* دکمه‌ها */}
          <Box sx={buttonsContainerStyles}>
            {/* رندر این دکمه سمت کلاینت */}
            <ScrollButton text={t('signup_button')} />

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