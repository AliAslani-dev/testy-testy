'use client';

import { RegisterData } from '../';
import useText from '@/hooks/useText';
import { MOBILE_RE } from '@/constants';
import { LoadingButton } from '@mui/lab';
import { Box, styled } from '@mui/material';
import { useLang } from '@/hooks/LanContext';
import { persianToEnglishNumber } from '@/utils';
import { useNotification } from '@/hooks/useNotification';
import { FunctionComponent, useState, useMemo } from 'react';
import { completeInformationCall } from '@/api/zarplus/service';
import CustomTextField from '@/components/shared/custom-text-field';
import { CitySelect, ProvinceSelect } from '@/components/wholesalers/components/signup/select';

const ScrollBox = styled(Box)({
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: 0,
    height: 0,
  },
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
});

const trim = (v: string | null | undefined) => (v ?? '').trim();

interface InformationRegisterDialogProps {
  handleNext: () => void;
  data: RegisterData;
}

const InformationRegisterDialog: FunctionComponent<InformationRegisterDialogProps> = ({
  handleNext,
  data,
}) => {
  const { lang } = useLang();
  const { t } = useText('zarplusRegister', lang);
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState<boolean>(false);

  const {
    otp,
    mobile,
    nationalCode,
    name,
    setName,
    fullName,
    setFullName,
    sellerMobile,
    setSellerMobile,
    sellerFullName,
    setSellerFullName,
    refererName,
    setRefererName,
    province,
    setProvince,
    city,
    setCity,
    address,
    setAddress,
    description,
    setDescription,
    handleAuthError,
  } = data;

  const formIsValid = useMemo(() => {
    return (
      !!trim(name) &&
      !!trim(fullName) &&
      !!trim(sellerFullName) &&
      MOBILE_RE.test(sellerMobile) &&
      !!trim(refererName) &&
      province !== null &&
      city !== null &&
      !!trim(address) &&
      !!trim(description)
    );
  }, [
    name,
    fullName,
    sellerFullName,
    sellerMobile,
    refererName,
    province,
    city,
    address,
    description,
  ]);

  const onButtonClick = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const codeNumber = Number(otp.join(''));

      await completeInformationCall(
        codeNumber,
        name,
        null,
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
        null,
        null,
        null,
      );

      handleNext();
    } catch (error: any) {
      if (error?.response?.status === 401) {
        handleAuthError();
      } else {
        showNotification(t('complete_info_error'), 'error');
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
        height: { xs: 'calc(100% - 110px)', md: 'calc(100% - 210px)' },
        overflow: 'hidden',
        width: { xs: 'calc(100% - 40px)', md: 'calc(100% - 100px)' },
        paddingX: { xs: '20px', md: '50px' },
        pb: 2,
      }}
    >
      <ScrollBox
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          pr: { xs: 0, md: 1 },
          pb: 1,
        }}
      >
        <CustomTextField
          id="name"
          value={name}
          setValue={setName}
          title={t('name')}
          validate={(v) => !!trim(String(v))}
          hasStar
        />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: '20px' }}>
          <CustomTextField
            id="fullName"
            value={fullName}
            setValue={setFullName}
            title={t('full_name')}
            hasStar
            validate={(v) => !!trim(String(v))}
          />
          <CustomTextField
            id="mobile"
            value={mobile}
            setValue={() => {}}
            title={t('mobile')}
            disabled={true}
            hasStar
            validate={(v) => MOBILE_RE.test(String(v).trim())}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: '20px' }}>
          <CustomTextField
            id="nationalCode"
            value={nationalCode}
            setValue={() => {}}
            title={t('national_code')}
            disabled={true}
            hasStar
            validate={(v) => !!trim(String(v))}
          />
          <CustomTextField
            id="refererName"
            value={refererName}
            setValue={setRefererName}
            title={t('referer_name')}
            hasStar
            validate={(v) => !!trim(String(v))}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: '20px' }}>
          <CustomTextField
            id="sellerFullName"
            value={sellerFullName}
            setValue={setSellerFullName}
            title={t('seller_full_name')}
            hasStar
            validate={(v) => !!trim(String(v))}
          />
          <CustomTextField
            id="sellerMobile"
            value={sellerMobile}
            setValue={(val) => setSellerMobile(persianToEnglishNumber(val))}
            title={t('seller_mobile')}
            validate={(v) => MOBILE_RE.test(String(v).trim())}
            hasStar
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: '20px' }}>
          <Box sx={{ width: '100%' }}>
            <ProvinceSelect
              value={province}
              setValue={(p) => {
                setProvince(p);
                setCity(null);
              }}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <CitySelect
              value={city}
              setValue={setCity}
              province={province ? province.name : null}
            />
          </Box>
        </Box>

        <CustomTextField
          id="address"
          value={address}
          setValue={setAddress}
          title={t('address')}
          rows={2}
          hasStar
          validate={(v) => !!trim(String(v))}
        />

        <CustomTextField
          id="description"
          value={description}
          setValue={setDescription}
          title={t('description')}
          rows={3}
          hasStar
          validate={(v) => !!trim(String(v))}
        />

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
            backgroundColor: '#A67C00',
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

export default InformationRegisterDialog;
