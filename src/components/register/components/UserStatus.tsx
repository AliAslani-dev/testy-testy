'use client';

import { RegisterData } from '..';
import useText from '@/hooks/useText';
import { LoadingButton } from '@mui/lab';
import { getRandomInt, persianToEnglishNumber } from '@/utils';
import { CityDTO, ProvinceDTO } from '@/api/public/dto';
import { MAIN_COLOR, MOBILE_RE, NATIONAL_CODE_RE } from '@/constants';
import { useNotification } from '@/hooks/useNotification';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import CustomTextField from '@/components/shared/custom-text-field';
import { FunctionComponent, useMemo, useState, useRef } from 'react';
import { Box, Button, Typography, Link as MuiLink } from '@mui/material';
import OTPInput, { OTPInputHandle } from '@/components/shared/one-time-password-input';
import { userStatusCall, validateUserCall, getProvinces, getCities } from '@/api/public/service';
import JDate from 'jalali-date';
import { useLang } from '@/hooks/LanContext';

interface UserStatusRegisterDialogProps {
  handleNext: () => void;
  startTimer: () => void;
  resetMainTimer: () => void;
  data: RegisterData;
}

const UserStatusRegisterDialog: FunctionComponent<UserStatusRegisterDialogProps> = ({
  handleNext,
  startTimer,
  resetMainTimer,
  data,
}) => {
  const { lang } = useLang();
  const { t } = useText('register', lang);
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState<boolean>(false);

  const {
    mobile,
    setMobile,
    nationalCode,
    setNationalCode,
    otp,
    setOtp,
    userStatusResult,
    setUserStatusResult,

    // Step 2 Setters
    setName,
    setSellerMobile,
    setSellerFullName,
    setFullName,
    setRefererName,
    setBirthDate,
    setProvince,
    setCity,
    setAddress,
    setDescription,

    // Step 3 Setters
    setLogoImage,
    setShowcaseImage,
    setBusinessLicense,
    setBusinessLicenseImage,

    // Step 4 Setters
    setSignedContract,

    resendTimer,
    startResendTimer,
    jumpToStep,
    handleAuthError,
  } = data;

  const otpRef = useRef<OTPInputHandle>(null);

  const canResend = resendTimer === 0;

  const formIsValid = useMemo(() => {
    const mobileIsOk = MOBILE_RE.test(mobile);
    const nationalCodeIsOk = nationalCode.length === 0 || NATIONAL_CODE_RE.test(nationalCode);
    return mobileIsOk && nationalCodeIsOk;
  }, [mobile, nationalCode]);

  const onButtonClick = async () => {
    if (loading) return;
    setLoading(true);

    if (userStatusResult === 'register') {
      try {
        const _otpCode = otp.join('');
        const otpCode = Number(_otpCode);

        if (isNaN(otpCode) || otpCode < 1000) {
          showNotification('کد تایید معتبر نیست', 'error');
          return;
        }
        const res = await validateUserCall(mobile, nationalCode, otpCode);

        if (res.fullName) setFullName(res.fullName);
        if (res.bucketName) setName(res.bucketName);
        if (res.sellerMobile) setSellerMobile(res.sellerMobile);
        if (res.sellerFullName) setSellerFullName(res.sellerFullName);
        if (res.refererName) setRefererName(res.refererName);
        if (res.address) setAddress(res.address);
        if (res.description) setDescription(res.description);
        if (res.birhDate) {
          const spilitedDate = res.birhDate.split('-');
          const georgianDate = JDate.toGregorian(spilitedDate[0], spilitedDate[1], spilitedDate[2]);
          setBirthDate(georgianDate);
        }

        if (res.province) {
          try {
            const [provincesRes, citiesRes] = await Promise.all([
              getProvinces(),
              getCities(res.province),
            ]);

            const provinces: ProvinceDTO[] = Array.isArray(provincesRes) ? provincesRes : [];
            const provinceMap = new Map<string, ProvinceDTO>(provinces.map((m) => [m.name, m]));
            const p = provinceMap.get(res.province ?? '');
            setProvince({
              id: p?.id ?? getRandomInt(),
              name: res.province,
              slug: '',
              telPrefix: '',
            });

            const cities: CityDTO[] = Array.isArray(citiesRes) ? citiesRes : [];
            const cityMap = new Map<string, CityDTO>(cities.map((m) => [m.name, m]));
            const c = cityMap.get(res.city ?? 0);
            setCity({
              id: c?.id ?? getRandomInt(),
              name: res.city,
              slug: '',
              telPrefix: '',
            });
          } catch (locError) {
            console.error('Failed to restore location data', locError);
          }
        }

        // --- Step 3 ---
        if (res.logo) setLogoImage(res.logo);
        if (res.showcase) setShowcaseImage(res.showcase);
        if (res.businessLicense) setBusinessLicense(res.businessLicense as 0 | 1);
        if (res.businessLicense_image) setBusinessLicenseImage(res.businessLicense_image);

        // --- Step 4 ---
        if (res.signedContract) setSignedContract(res.signedContract as 0 | 1);

        // --- Navigation Logic ---
        const isStep2Complete = !!(res.fullName && res.sellerFullName && res.address);
        const isStep3Complete = !!res.logo;
        const isStep4Complete = res.signedContract === 1;

        if (!isStep2Complete) {
          handleNext();
        } else if (!isStep3Complete) {
          jumpToStep('AdditionalInformation');
        } else if (!isStep4Complete) {
          jumpToStep('Contract');
        } else {
          jumpToStep('Domain');
        }
      } catch (error: any) {
        if (error?.response?.status === 401) {
          // handleAuthError();
          showNotification(error?.response?.data.description.fa, 'error');
        } else {
          showNotification(t('validate_user_error_notification'), 'error');
        }
      } finally {
        setLoading(false);
      }
    } else {
      await handleUserStatusCall();
    }
  };

  const handleUserStatusCall = async () => {
    try {
      const userStatusResponse = await userStatusCall(mobile, nationalCode);
      setUserStatusResult(userStatusResponse.data.user_status);

      if (userStatusResponse.data.user_status === 'register') {
        startTimer();
        startResendTimer();

        setTimeout(() => {
          otpRef.current?.focusFirstInput();
        }, 100);
      }
    } catch (error: any) {
      if (error?.response?.status === 402) {
        const status = error?.response?.data?.data?.user_status;
        setUserStatusResult(status);
        showNotification(t('user_status_pre_code_is_valid_notification'), 'warning');

        // 👇 Mirror the normal flow exactly
        if (status === 'register') {
          startTimer();
          startResendTimer();
          setTimeout(() => {
            otpRef.current?.focusFirstInput();
          }, 100);
        }
      } else {
        showNotification(t('user_status_error_notification'), 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend || loading) return;

    setLoading(true);
    try {
      await userStatusCall(mobile, nationalCode);

      startResendTimer();
      resetMainTimer();

      showNotification(t('otp_resent_success'), 'success');

      setTimeout(() => {
        otpRef.current?.focusFirstInput();
      }, 100);
    } catch (e) {
      showNotification(t('otp_resent_error'), 'error');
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
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'column' }, gap: '20px' }}>
          <CustomTextField
            id="mobile"
            value={mobile}
            setValue={(val) => setMobile(persianToEnglishNumber(val))}
            title={t('mobile')}
            validate={(v) => MOBILE_RE.test(String(v).trim())}
            disabled={userStatusResult === 'register'}
            hasStar
          />
          <CustomTextField
            id="nationalCode"
            value={nationalCode}
            setValue={setNationalCode}
            title={t('national_code')}
            disabled={userStatusResult === 'register'}
            validate={(v) => v.length === 0 || NATIONAL_CODE_RE.test(String(v).trim())}
          />
        </Box>

        {userStatusResult === 'login' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: 400, textAlign: 'center' }}>
              {t('user_had_registered')}
            </Typography>
            <Button
              component="a"
              href="https://admin.zarhub.net"
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              sx={{
                width: '100%',
                height: '40px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                boxShadow: '0',
                marginTop: '24px',
                color: 'black',
                backgroundColor: 'white',
                border: `1px solid ${MAIN_COLOR}`,
                ':hover': { boxShadow: 0, color: 'white', backgroundColor: MAIN_COLOR },
              }}
            >
              {t(`login_admin_button`)}
            </Button>
          </Box>
        )}

        {userStatusResult === 'register' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <OTPInput ref={otpRef} value={otp} onChange={setOtp} />

            {/* Resend link */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '24px',
              }}
            >
              {canResend ? (
                <MuiLink
                  component="button"
                  onClick={handleResend}
                  underline="none"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#B8860B',
                    cursor: 'pointer',
                    '&:hover': { color: '#946c09' },
                  }}
                >
                  <RefreshRoundedIcon sx={{ fontSize: 16 }} />
                  {t('try_again_otp')}
                </MuiLink>
              ) : (
                <Typography sx={{ fontSize: '13px', color: 'text.secondary', fontWeight: 500 }}>
                  {t('try_again_in')} {`00:${resendTimer.toString().padStart(2, '0')}`}
                </Typography>
              )}
            </Box>
          </Box>
        )}
      </Box>

      <LoadingButton
        onClick={onButtonClick}
        variant="contained"
        disabled={
          !formIsValid || loading || (userStatusResult === 'register' && otp.join('').length < 4)
        }
        sx={{
          width: '100%',
          height: '48px',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 600,
          boxShadow: '0',
          marginTop: '24px',
          backgroundColor: MAIN_COLOR,
          transition: 'all 0.3s ease',
          ':hover': {
            backgroundColor: '#9B7209',
            boxShadow: 0,
          },
        }}
        loading={loading}
      >
        {t(`${userStatusResult}_button`)}
      </LoadingButton>
    </Box>
  );
};

export default UserStatusRegisterDialog;
