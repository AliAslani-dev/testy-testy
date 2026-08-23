'use client';

import useText from '@/hooks/useText';
import { MOBILE_RE, NAME_RE } from '@/constants';
import { persianToEnglishNumber } from '@/utils';
import { galleriesSignupFeatures } from '../../../landing/galleries/data';
import { galleryAdviceRequest } from '@/api/public/service';
import { CitySelect, ProvinceSelect } from './select';
import { CityDTO, ProvinceDTO } from '@/api/public/dto';
import { useNotification } from '@/hooks/useNotification';
import CustomTextField from '@/components/shared/custom-text-field';
import { FunctionComponent, useEffect, useMemo, useState } from 'react';
import { Box, Typography, Button, CircularProgress, alpha } from '@mui/material';
import { useLang } from '@/hooks/LanContext';

const trim = (v: string | null | undefined) => (v ?? '').trim();

const GalleriesSignup: FunctionComponent = () => {
  const { lang } = useLang();
  const { t } = useText('galleries', lang);
  const { showNotification } = useNotification();

  const [fullname, setFullname] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [galleryName, setGalleryName] = useState<string>('');
  const [province, setProvince] = useState<ProvinceDTO | null>(null);
  const [city, setCity] = useState<CityDTO | null>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCity(null);
  }, [province]);

  const isValid = useMemo(() => {
    return !!trim(fullname) && MOBILE_RE.test(phone);
  }, [fullname, phone]);

  const GOLD_ACCENT = '#D4AF37';
  const DARK_BG = '#1E1E1E';

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loading || !isValid) return;

    setLoading(true);

    try {
      await galleryAdviceRequest(
        fullname,
        phone,
        galleryName,
        province !== null ? province.name : null,
        city !== null ? city.name : null,
      );

      showNotification(t('form.advice_req_success_notif'), 'success');
      setFullname('');
      setPhone('');
      setGalleryName('');
      setProvince(null);
      setCity(null);
    } catch (err) {
      showNotification(t('form.advice_req_error_notif'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="section"
      aria-labelledby="signup-heading"
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 4, height: 24, bgcolor: '#159224', borderRadius: 1 }} />
          <Typography
            id="signup-heading"
            component="h2"
            variant="h4"
            sx={{ fontSize: '18px', fontWeight: 800, color: '#1a1a1a' }}
          >
            {t('signup_and_start')}
          </Typography>
        </Box>

        <Typography
          component="p"
          sx={{
            fontSize: '0.9rem',
            color: 'text.secondary',
            lineHeight: 1.8,
            maxWidth: '650px',
            paddingRight: '14px',
            m: 0,
          }}
        >
          {t('form.header')}
        </Typography>
      </Box>

      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          alignItems: 'stretch',
          boxShadow: '0px 8px 40px rgba(0,0,0,0.06)',
          borderRadius: { xs: 4, sm: 5 },
          overflow: 'hidden',
          bgcolor: 'white',
        }}
      >
        {/* LEFT SIDE */}
        <Box
          sx={{
            flex: { xs: '1 1 auto', lg: '0 0 38%' },
            bgcolor: DARK_BG,
            color: 'white',
            p: { xs: 3, sm: 4, md: 5 },
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundImage: `
              radial-gradient(circle at top right, ${alpha(GOLD_ACCENT, 0.15)} 0%, transparent 40%),
              linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%)
            `,
          }}
        >
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <Box>
              <Typography
                component="h3"
                sx={{ fontSize: '1.5rem', fontWeight: 900, mb: 1.5, lineHeight: 1.6 }}
              >
                {t('form.facilitatingـgoldـsales')} <br />
                <Box component="span" sx={{ color: GOLD_ACCENT }}>
                  {t('form.for_you')}
                </Box>
              </Typography>

              <Typography
                component="p"
                sx={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.8, fontWeight: 300, m: 0 }}
              >
                {t('form.description')}
              </Typography>
            </Box>

            <Box
              component="ul"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                m: 0,
                p: 0,
                listStyle: 'none',
              }}
            >
              {galleriesSignupFeatures.map((text) => (
                <Box
                  key={text.en}
                  component="li"
                  sx={{ display: 'flex', gap: 2, alignItems: 'center' }}
                >
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      bgcolor: alpha(GOLD_ACCENT, 0.2),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: GOLD_ACCENT }} />
                  </Box>

                  <Typography
                    component="p"
                    sx={{ fontSize: '0.85rem', color: '#e0e0e0', lineHeight: 1.5, m: 0 }}
                  >
                    {text.fa}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                mt: 2,
                p: 2,
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.06)',
                borderLeft: `3px solid ${GOLD_ACCENT}`,
              }}
            >
              <Typography component="p" sx={{ fontSize: '0.75rem', opacity: 0.7, m: 0 }}>
                {t('form.members')}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* RIGHT SIDE */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{
            flex: { xs: '1 1 auto', lg: '1 1 62%' },
            bgcolor: 'white',
            p: { xs: 3, sm: 4, md: 5 },
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <Box sx={{ mb: 2 }}>
            <Typography component="h3" sx={{ fontSize: '1.1rem', fontWeight: 800, color: '#111' }}>
              {t('help_form')}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5 }}>
              <Box sx={{ flex: 1 }}>
                <CustomTextField
                  id="fullname"
                  value={fullname}
                  setValue={setFullname}
                  title={t('form.fullname')}
                  hasStar
                  validate={(v) => !!trim(String(v))}
                />
              </Box>

              <Box sx={{ flex: 1 }}>
                <CustomTextField
                  id="phone"
                  value={phone}
                  setValue={(val) => setPhone(persianToEnglishNumber(val))}
                  title={t('form.phone')}
                  hasStar
                  validate={(v) => MOBILE_RE.test(String(v).trim())}
                />
              </Box>
            </Box>

            <Box>
              <CustomTextField
                id="galleryName"
                value={galleryName}
                setValue={setGalleryName}
                title={t('form.gallery_name')}
                validate={(v) => !v || NAME_RE.test(String(v).trim())}
                hasStar={false}
              />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5 }}>
              <Box sx={{ flex: 1 }}>
                <ProvinceSelect value={province} setValue={setProvince} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <CitySelect value={city} setValue={setCity} province={province?.name || null} />
              </Box>
            </Box>
          </Box>

          <Box sx={{ mt: 'auto', pt: 4, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              type="submit"
              disabled={!isValid || loading}
              sx={{
                width: { xs: '100%', sm: 'auto' },
                px: 5,
                borderRadius: '12px',
                bgcolor: '#111',
                color: 'white',
                fontWeight: 700,
                fontSize: '1rem',
                boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                '&:hover': {
                  bgcolor: '#333',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                },
                '&.Mui-disabled': {
                  bgcolor: '#F2F2F2',
                  color: '#A0A0A0',
                },
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : t('form.confirm_button')}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default GalleriesSignup;
