'use client';

import { RegisterData } from '..';
import useText from '@/hooks/useText';
import { LoadingButton } from '@mui/lab';
import { useLang } from '@/hooks/LanContext';
import { setDomainCall } from '@/api/public/service';
import { useNotification } from '@/hooks/useNotification';
import { FunctionComponent, useState, useMemo } from 'react';
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded';
import { Box, Typography, InputAdornment } from '@mui/material';
import CustomTextField from '@/components/shared/custom-text-field';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { MAIN_COLOR } from '@/constants';

interface DomainRegisterDialogProps {
  data: RegisterData;
}

const DomainRegisterDialog: FunctionComponent<DomainRegisterDialogProps> = ({ data }) => {
  const { lang } = useLang();
  const { t } = useText('register', lang);
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState<boolean>(false);

  const {
    mobile,
    nationalCode,
    otp,
    domainPrefix,
    setDomainPrefix,
    domainStatus,
    setDomainStatus,
    handleAuthError,

    email,
    setEmail,
    password,
    setPassword,

    isFinished,
    setIsFinished,
  } = data;

  const formIsValid = useMemo(() => {
    return domainPrefix.length >= 3 && /^[a-zA-Z0-9-]+$/.test(domainPrefix);
  }, [domainPrefix]);

  const handleDomainChange = (val: string) => {
    setDomainPrefix(val);
    if (domainStatus !== 'idle') setDomainStatus('idle');
  };

  const onButtonClick = async () => {
    if (loading) return;
    setLoading(true);
    setDomainStatus('checking');

    try {
      const codeNumber = Number(otp.join(''));

      const response = await setDomainCall(mobile, nationalCode, codeNumber, domainPrefix);
      setDomainStatus('ok');
      showNotification(t('register_success'), 'success');

      if (response?.username) setEmail(response.username);
      if (response?.password) setPassword(response.password);

      setIsFinished(true);
    } catch (error: any) {
      const response = error?.response;

      // --- 401 ERROR HANDLING ---
      if (response?.status === 401) {
        const description = response?.data?.description;

        // Condition 1: Invalid OTP (Timeout) -> Reset App
        if (description?.en === 'The code entered is invalid') {
          handleAuthError();
        }
        // Condition 2: Domain Duplicate / Other Validation -> Just Notify
        else {
          const message = description?.fa || t('domain_duplicate_error');
          showNotification(message, 'error');
          setDomainStatus('duplicate');
        }
      } else {
        setDomainStatus('error');
        const msg = response?.data?.description?.fa || t('domain_error');
        showNotification(msg, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: { xs: 'calc(100% - 60px)', md: 'calc(100% - 100px)' },
        height: 'calc(100% - 210px)',
        paddingX: { xs: '30px', md: '50px' },
        justifyContent: 'space-between',
      }}
    >
      {!isFinished && (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1, pt: 2 }}>
          <Box sx={{ textAlign: 'center', mb: 1 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              {t('domain_title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('domain_description')}
            </Typography>
          </Box>

          <CustomTextField
            id="domainPrefix"
            value={domainPrefix}
            setValue={handleDomainChange}
            title={t('domain_label')}
            hasStar
            helperText={
              domainStatus === 'duplicate'
                ? t('domain_duplicate_error')
                : domainStatus === 'error'
                  ? t('domain_error')
                  : t('domain_hint')
            }
            error={domainStatus === 'duplicate' || domainStatus === 'error'}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography sx={{ color: 'text.disabled', direction: 'ltr', ml: 1 }}>
                    zarhub.net/
                  </Typography>
                </InputAdornment>
              ),
              endAdornment: (
                <>
                  {domainStatus === 'ok' && <CheckCircleRoundedIcon color="success" />}
                  {(domainStatus === 'duplicate' || domainStatus === 'error') && (
                    <ErrorRoundedIcon color="error" />
                  )}
                  {(domainStatus === 'idle' || domainStatus === 'checking') && (
                    <LanguageRoundedIcon color="disabled" />
                  )}
                </>
              ),
              sx: {
                direction: 'ltr',
                '& input': { textAlign: 'left' },
              },
            }}
          />
        </Box>
      )}

      {isFinished && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={{ textAlign: 'center' }}>
            <CheckCircleRoundedIcon sx={{ fontSize: 60, color: '#2e7d32', mb: 1 }} />
            <Typography variant="h6" fontWeight={600} color="success.main">
              {t('register_completed')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {t('register_save_info_warning')}
            </Typography>
          </Box>

          {/* Info Box */}
          <Box
            sx={{
              bgcolor: '#FFF8E1',
              border: '1px solid #FFECB3',
              borderRadius: '12px',
              p: 2,
              display: 'flex',
              flexDirection: 'row',
              gap: 2,
            }}
          >
            <CustomTextField
              id="email"
              value={email}
              setValue={() => {}}
              title={t('email')}
              disabled={false}
              InputProps={{
                readOnly: true,
                sx: {
                  bgcolor: 'white',
                  direction: 'ltr',
                  '& input': { textAlign: 'center', fontWeight: 'bold' },
                },
              }}
            />
            <CustomTextField
              id="password"
              value={password}
              setValue={() => {}}
              title={t('password')}
              disabled={false}
              InputProps={{
                readOnly: true,
                sx: {
                  bgcolor: 'white',
                  direction: 'ltr',
                  '& input': { textAlign: 'center', fontWeight: 'bold' },
                },
              }}
            />
          </Box>
        </Box>
      )}

      {!isFinished ? (
        <LoadingButton
          onClick={onButtonClick}
          variant="contained"
          disabled={!formIsValid || loading}
          sx={{
            width: '100%',
            height: '48px',
            minHeight: '48px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 600,
            boxShadow: '0',
            marginTop: '16px',
            backgroundColor: MAIN_COLOR,
            transition: 'all 0.3s ease',
            ':hover': {
              backgroundColor: '#9B7209',
              boxShadow: 0,
            },
          }}
          loading={loading}
        >
          {t('finish_button')}
        </LoadingButton>
      ) : (
        <LoadingButton
          component="a"
          href="https://admin.zarhub.net"
          target="_blank"
          sx={{
            width: '100%',
            height: '48px',
            minHeight: '48px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 600,
            boxShadow: '0',
            marginTop: '16px',
            color: 'white',
            backgroundColor: MAIN_COLOR,
            transition: 'all 0.3s ease',
            ':hover': {
              backgroundColor: '#9B7209',
              boxShadow: 0,
            },
          }}
        >
          {t('login_admin_button')}
        </LoadingButton>
      )}
    </Box>
  );
};

export default DomainRegisterDialog;
