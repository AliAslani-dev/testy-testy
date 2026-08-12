'use client';

import useText from '@/hooks/useText';
import { howWorksUploadSteps } from './data';
import { Box, Divider, Typography } from '@mui/material';
import { useLang } from '@/hooks/LanContext';

export default function Upload() {
  const { lang } = useLang();
  const { t } = useText('howWorks', lang);

  return (
    <Box
      component="section"
      aria-labelledby="howworks-upload-heading"
      sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3 }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ width: 4, height: 24, bgcolor: '#D4AF37', borderRadius: 1 }} />
        <Typography
          id="howworks-upload-heading"
          component="h2"
          variant="h4"
          sx={{ fontSize: '18px', fontWeight: 800, color: '#1a1a1a' }}
        >
          {t('upload')}
        </Typography>
      </Box>

      <Box
        component="ul"
        sx={{
          width: '100%',
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
          m: 0,
          p: 0,
          listStyle: 'none',
        }}
      >
        {howWorksUploadSteps.map((s) => (
          <Box
            component="li"
            key={s.title.en}
            sx={{
              width: { xs: '100%', sm: 'calc(50% - 50px)', lg: 'calc(25% - 53px)' },
              borderRadius: '20px',
              bgcolor: 'white',
              border: '1px solid rgba(0,0,0,0.06)',
              p: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              transition: 'transform 0.25s ease',
              '&:hover': { transform: 'scale(1.01)' },
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: '10px', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  minWidth: 46,
                  minHeight: 46,
                  borderRadius: 4,
                  bgcolor: s.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <s.Icon sx={{ color: s.color }} aria-hidden="true" />
              </Box>

              <Typography
                component="h3"
                sx={{ fontWeight: 800, fontSize: '14px', color: 'rgb(47,47,47)', m: 0 }}
              >
                {s.title.fa}
              </Typography>
            </Box>

            <Divider sx={{ borderColor: 'rgb(240,240,240)' }} />

            <Typography
              component="p"
              sx={{ color: 'rgb(101,101,101)', lineHeight: 1.9, fontSize: '14px', m: 0 }}
            >
              {s.desc.fa}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
