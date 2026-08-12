'use client';

import { RegisterData } from '..';
import useText from '@/hooks/useText';
import { LoadingButton } from '@mui/lab';
import { FunctionComponent, useState } from 'react';
import { signContractCall } from '@/api/public/service';
import { useNotification } from '@/hooks/useNotification';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import { Box, Checkbox, FormControlLabel, Typography, styled } from '@mui/material';
import { useLang } from '@/hooks/LanContext';
import { MAIN_COLOR } from '@/constants';

const PdfContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  width: '100%',
  backgroundColor: '#f5f5f5',
  border: '1px solid #e0e0e0',
  borderRadius: '12px',
  overflow: 'hidden',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '300px',
}));

interface ContractRegisterDialogProps {
  handleNext: () => void;
  data: RegisterData;
}

const ContractRegisterDialog: FunctionComponent<ContractRegisterDialogProps> = ({
  handleNext,
  data,
}) => {
  const { lang } = useLang();
  const { t } = useText('register', lang);
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState<boolean>(false);

  const { signedContract, setSignedContract, mobile, nationalCode, otp, handleAuthError } = data;

  const onButtonClick = async () => {
    if (signedContract === 1) {
      if (loading) return;
      setLoading(true);

      try {
        const _codeNumber = otp.join('');
        const codeNumber = Number(_codeNumber);
        await signContractCall(mobile, nationalCode, codeNumber, 1);

        handleNext();
      } catch (error: any) {
        if (error?.response?.status === 401) {
          handleAuthError();
        } else {
          showNotification(t('contract_error'), 'error');
        }
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSignedContract(event.target.checked ? 1 : 0);
  };

  const contractPdfUrl = '/files/terms_and_conditions.pdf';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: { xs: 'calc(100% - 110px)', md: 'calc(100% - 210px)' },
        overflow: 'hidden',
        width: { xs: 'calc(100% - 40px)', md: 'calc(100% - 100px)' },
        paddingX: { xs: '20px', md: '50px' },
        pb: 4,
      }}
    >
      <PdfContainer>
        <object
          data={contractPdfUrl}
          type="application/pdf"
          width="100%"
          height="100%"
          style={{ borderRadius: '12px' }}
        >
          <Box sx={{ textAlign: 'center', p: 3 }}>
            <DescriptionRoundedIcon sx={{ fontSize: 48, color: '#ccc', mb: 1 }} />
            <Typography variant="body2" color="text.secondary">
              {t('contract_pdf_not_supported')}
            </Typography>
            <Typography
              component="a"
              href={contractPdfUrl}
              target="_blank"
              sx={{
                color: MAIN_COLOR,
                textDecoration: 'none',
                fontWeight: 600,
                mt: 1,
                display: 'block',
              }}
            >
              {t('contract_download')}
            </Typography>
          </Box>
        </object>
      </PdfContainer>

      <Box sx={{ mt: 0.25 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={signedContract === 1}
              onChange={handleCheckboxChange}
              sx={{
                color: '#ccc',
                '&.Mui-checked': {
                  color: MAIN_COLOR,
                },
              }}
            />
          }
          label={
            <Typography sx={{ fontSize: '14px', fontWeight: 500, userSelect: 'none' }}>
              {t('contract_accept_label')}
            </Typography>
          }
        />
      </Box>

      <LoadingButton
        onClick={onButtonClick}
        variant="contained"
        disabled={signedContract !== 1}
        sx={{
          width: '100%',
          height: '48px',
          minHeight: '48px',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 600,
          boxShadow: '0',
          marginTop: '8px',
          backgroundColor: MAIN_COLOR,
          transition: 'all 0.3s ease',
          ':hover': {
            backgroundColor: '#9B7209',
            boxShadow: 0,
          },
        }}
        loading={loading}
      >
        {t('next_step_button')}
      </LoadingButton>
    </Box>
  );
};

export default ContractRegisterDialog;
