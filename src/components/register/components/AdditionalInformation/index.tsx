'use client';

import SX from './styles';
import { RegisterData } from '../..';
import useText from '@/hooks/useText';
import { LoadingButton } from '@mui/lab';
import { useNotification } from '@/hooks/useNotification';
import { FunctionComponent, useState, useMemo } from 'react';
import { completeInformationCall } from '@/api/public/service';
import ImageUploader from '@/components/shared/image-uploader';
import { Box, MenuItem, Select, styled, Typography } from '@mui/material';
import JDate from 'jalali-date';
import { useLang } from '@/hooks/LanContext';
import { MAIN_COLOR } from '@/constants';

const ScrollBox = styled(Box)({
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: 0,
    height: 0,
  },
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
});

interface AdditionalInformationRegisterDialogProps {
  handleNext: () => void;
  data: RegisterData;
}

const AdditionalInformationRegisterDialog: FunctionComponent<
  AdditionalInformationRegisterDialogProps
> = ({ handleNext, data }) => {
  const { lang } = useLang();
  const { t } = useText('register', lang);
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState<boolean>(false);

  const {
    otp,
    logoImage,
    setLogoImage,
    logo,
    setLogo,
    showcaseImage,
    setShowcaseImage,
    showcase,
    setShowcase,
    businessLicense,
    setBusinessLicense,
    businessLicenseImage,
    setBusinessLicenseImage,
    businessLicenseImageFile,
    setBusinessLicenseImageFile,

    name,
    sellerMobile,
    sellerFullName,
    fullName,
    mobile,
    nationalCode,
    birthDate,
    refererName,
    province,
    city,
    address,
    description,

    handleAuthError,
  } = data;

  const formIsValid = useMemo(() => {
    const licenseOk = businessLicense === 0 ? true : !!businessLicenseImageFile;
    return licenseOk;
  }, [businessLicense, businessLicenseImageFile]);

  const onButtonClick = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const codeNumber = Number(otp.join(''));

      let finalLogo = logo;

      if (!finalLogo) {
        try {
          const response = await fetch('/images/ZarHubLogo.jpg');
          const blob = await response.blob();
          finalLogo = new File([blob], 'ZarHubLogo.jpg', { type: blob.type });
        } catch (error: any) {
          if (error?.response?.status === 401) {
            handleAuthError();
          } else {
            showNotification(t('complete_info_error'), 'error');
          }
        }
      }

      let finalShowcase = showcase;

      if (!finalShowcase) {
        try {
          const response = await fetch('/images/ZarHubShowcase.jpg');
          const blob = await response.blob();
          finalShowcase = new File([blob], 'ZarHubShowcase.jpg', { type: blob.type });
        } catch (error: any) {
          if (error?.response?.status === 401) {
            handleAuthError();
          } else {
            showNotification(t('complete_info_error'), 'error');
          }
        }
      }

      let finalBirthDate: string | null = null;
      if (birthDate !== undefined) {
        const jalaliDate = JDate.toJalali(birthDate);
        finalBirthDate = `${jalaliDate[0]}-${jalaliDate[1]}-${jalaliDate[2]}`;
      }

      await completeInformationCall(
        codeNumber,
        name,
        finalLogo,
        sellerMobile,
        sellerFullName,
        fullName,
        mobile,
        nationalCode,
        refererName,
        province?.name || null,
        city?.name || null,
        address,
        description,
        finalShowcase,
        businessLicense,
        businessLicenseImageFile,
        finalBirthDate,
      );

      handleNext();
    } catch (error) {
      showNotification(t('complete_info_error'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: { xs: 'calc(100% - 110px)', md: 'calc(100% - 210px)' },
        overflow: 'hidden',
        width: { xs: 'calc(100% - 40px)', md: 'calc(100% - 100px)' },
        paddingX: { xs: '20px', md: '50px' },
        pb: 2,
      }}
    >
      <ScrollBox
        sx={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          pr: { xs: 0, md: 0 },
          pb: 1,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: '10px' }}>
          <Box sx={SX.uploader_wrapper}>
            <Box sx={SX.uploader_wrapper_header}>
              <Typography sx={SX.uploader_title}>{t('logo')}</Typography>
              {/* <Typography sx={SX.star}>*</Typography> */}
            </Box>
            <ImageUploader
              value={logo ?? undefined}
              onChange={(f) => {
                setLogo(f);
                if (f) setLogoImage('');
              }}
              defaultValueUrl={logoImage ?? undefined}
              height={200}
              maxFileSizeBytes={6 * 1024 * 1024}
              maxFileSizeBytesErrorMessage="سایز فایل انتخابی حداکثر ۶ مگابایت باشد."
              supportedSizeText="حجم فایل: حداکثر ۶ مگابایت"
            />
          </Box>
          <Box sx={SX.uploader_wrapper}>
            <Box sx={SX.uploader_wrapper_header}>
              <Typography sx={SX.uploader_title}>{t('showcase')}</Typography>
            </Box>
            <ImageUploader
              value={showcase ?? undefined}
              onChange={(f) => {
                setShowcase(f);
                if (f) setShowcaseImage('');
              }}
              defaultValueUrl={showcaseImage ?? undefined}
              height={200}
              maxFileSizeBytes={6 * 1024 * 1024}
              maxFileSizeBytesErrorMessage="سایز فایل انتخابی حداکثر ۶ مگابایت باشد."
              supportedSizeText="حجم فایل: حداکثر ۶ مگابایت"
            />
          </Box>
        </Box>

        <Box sx={SX.select}>
          <Typography sx={SX.select_title}>{t('business_license')}</Typography>
          <Select
            size="small"
            fullWidth
            labelId="business_license-label"
            id="businessLicense"
            value={businessLicense}
            sx={{
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#E7E6E6',
              },
            }}
            onChange={(e) => setBusinessLicense(e.target.value)}
          >
            <MenuItem value={0}>{t('no')}</MenuItem>
            <MenuItem value={1}>{t('yes')}</MenuItem>
          </Select>
        </Box>

        {businessLicense === 1 && (
          <Box sx={SX.uploader_wrapper}>
            <Box sx={SX.uploader_wrapper_header}>
              <Typography sx={SX.uploader_title}>{t('business_license_image')}</Typography>
            </Box>
            <ImageUploader
              value={businessLicenseImageFile ?? undefined}
              onChange={(f) => {
                setBusinessLicenseImageFile(f);
                if (f) setBusinessLicenseImage('');
              }}
              defaultValueUrl={businessLicenseImage ?? undefined}
              height={200}
            />
          </Box>
        )}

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
          {t(`next_step_button`)}
        </LoadingButton>
      </ScrollBox>
    </Box>
  );
};

export default AdditionalInformationRegisterDialog;
