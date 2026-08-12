'use client';

import Image from 'next/image';
import theme from '@/styles/Theme';
import useText from '@/hooks/useText';
import Slide from '@mui/material/Slide';
import SX from '@/components/register/styles';
import CloseIcon from '@mui/icons-material/Close';
import DomainRegisterDialog from './components/Domain';
import { CityDTO, ProvinceDTO } from '@/api/public/dto';
import { useNotification } from '@/hooks/useNotification';
import ContractRegisterDialog from './components/Contract';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import UserStatusRegisterDialog from './components/UserStatus';
import StoreRoundedIcon from '@mui/icons-material/StoreRounded';
import InformationRegisterDialog from './components/Information';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import NoteAddRoundedIcon from '@mui/icons-material/NoteAddRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import AdditionalInformationRegisterDialog from './components/AdditionalInformation';
import AccessTimeFilledRoundedIcon from '@mui/icons-material/AccessTimeFilledRounded';
import { FunctionComponent, useState, useMemo, useEffect, Dispatch, SetStateAction } from 'react';
import {
  Box,
  Dialog,
  IconButton,
  DialogContent,
  useMediaQuery,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  stepConnectorClasses,
  StepIconProps,
  styled,
} from '@mui/material';
import { useLang } from '@/hooks/LanContext';
import { MAIN_COLOR } from '@/constants';

interface RegisterDialogProps {
  open: boolean;
  onClose: () => void;
}

export type StepType =
  | 'UserStatus'
  | 'Information'
  | 'AdditionalInformation'
  | 'Contract'
  | 'Domain';
export type DomainStatus = 'idle' | 'checking' | 'ok' | 'duplicate' | 'error';

export interface RegisterData {
  // Step 1
  mobile: string;
  setMobile: Dispatch<SetStateAction<string>>;
  nationalCode: string;
  setNationalCode: Dispatch<SetStateAction<string>>;
  otp: string[];
  setOtp: Dispatch<SetStateAction<string[]>>;
  userStatusResult: 'login' | 'register' | 'none';
  setUserStatusResult: Dispatch<SetStateAction<'login' | 'register' | 'none'>>;

  // Step 2
  name: string;
  setName: Dispatch<SetStateAction<string>>;
  sellerMobile: string;
  setSellerMobile: Dispatch<SetStateAction<string>>;
  sellerFullName: string;
  setSellerFullName: Dispatch<SetStateAction<string>>;
  fullName: string;
  setFullName: Dispatch<SetStateAction<string>>;
  birthDate: Date | undefined;
  setBirthDate: Dispatch<SetStateAction<Date | undefined>>;
  refererName: string;
  setRefererName: Dispatch<SetStateAction<string>>;
  province: ProvinceDTO | null;
  setProvince: Dispatch<SetStateAction<ProvinceDTO | null>>;
  city: CityDTO | null;
  setCity: Dispatch<SetStateAction<CityDTO | null>>;
  address: string;
  setAddress: Dispatch<SetStateAction<string>>;
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;

  // Step 3
  logoImage: string;
  setLogoImage: Dispatch<SetStateAction<string>>;
  logo: File | null;
  setLogo: Dispatch<SetStateAction<File | null>>;
  showcaseImage: string;
  setShowcaseImage: Dispatch<SetStateAction<string>>;
  showcase: File | null;
  setShowcase: Dispatch<SetStateAction<File | null>>;
  businessLicense: 0 | 1;
  setBusinessLicense: Dispatch<SetStateAction<0 | 1>>;
  businessLicenseImage: string;
  setBusinessLicenseImage: Dispatch<SetStateAction<string>>;
  businessLicenseImageFile: File | null;
  setBusinessLicenseImageFile: Dispatch<SetStateAction<File | null>>;

  // Step 4
  signedContract: 0 | 1;
  setSignedContract: Dispatch<SetStateAction<0 | 1>>;

  // Step 5
  domainPrefix: string;
  setDomainPrefix: Dispatch<SetStateAction<string>>;
  domainStatus: DomainStatus;
  setDomainStatus: Dispatch<SetStateAction<DomainStatus>>;
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  password: string;
  setPassword: Dispatch<SetStateAction<string>>;

  // Global State
  isFinished: boolean;
  setIsFinished: Dispatch<SetStateAction<boolean>>;

  // Utils
  jumpToStep: (step: StepType) => void;
  resendTimer: number;
  startResendTimer: () => void;
  handleAuthError: () => void;
}

const activeGradient = 'linear-gradient(136deg,rgb(231, 187, 98) 0%,rgb(186, 128, 13) 100%)';
const accessibleColor = 'rgb(228, 182, 74)';
const lockedColor = '#eaeaf0';
const timerColor = '#B8860B';
const headerTitleColor = '#333';

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 19,
    left: 'calc(50% + 20px)',
    right: 'calc(-50% + 20px)',
    [theme.breakpoints.down('sm')]: { top: 15 },
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: { background: activeGradient },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: { background: activeGradient },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 2,
    border: 0,
    backgroundColor: lockedColor,
    borderRadius: 1,
    ...theme.applyStyles('dark', { backgroundColor: theme.palette.grey[800] }),
  },
}));

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme, ownerState }) => ({
  backgroundColor: '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 40,
  height: 40,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'default',
  transition: 'all 0.3s ease',
  [theme.breakpoints.down('sm')]: { width: 32, height: 32 },
  ...(ownerState.completed && {
    backgroundColor: accessibleColor,
    color: 'black',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': { backgroundColor: '#9B7209', color: 'white' },
  }),
  ...(ownerState.active && {
    backgroundColor: MAIN_COLOR,
    backgroundImage: 'none',
    color: 'white',
    boxShadow: '0 0px 10px 0 rgba(202, 151, 11, 0.42)',
    transform: 'scale(1.1)',
    border: '1px solid #d4af37',
  }),
  '& .MuiSvgIcon-root': {
    fontSize: '1.2rem',
    [theme.breakpoints.down('sm')]: { fontSize: '1rem' },
  },
  ...theme.applyStyles('dark', { backgroundColor: theme.palette.grey[700] }),
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className, icon } = props;
  const icons: { [index: string]: React.ReactElement<unknown> } = {
    1: <PersonRoundedIcon />,
    2: <StoreRoundedIcon />,
    3: <NoteAddRoundedIcon />,
    4: <FactCheckRoundedIcon />,
    5: <DnsRoundedIcon />,
  };
  return (
    <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
      {icons[String(icon)]}
    </ColorlibStepIconRoot>
  );
}

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const RegisterDialog: FunctionComponent<RegisterDialogProps> = ({ open, onClose }) => {
  const { lang } = useLang();
  const { t } = useText('register', lang);
  const { showNotification } = useNotification();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isLessThanLg = useMediaQuery(theme.breakpoints.down('lg'));

  // Step 1
  const [mobile, setMobile] = useState<string>('');
  const [nationalCode, setNationalCode] = useState<string>('');
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [userStatusResult, setUserStatusResult] = useState<'login' | 'register' | 'none'>('none');

  // Step 2
  const [name, setName] = useState<string>('');
  const [sellerMobile, setSellerMobile] = useState<string>('');
  const [sellerFullName, setSellerFullName] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [refererName, setRefererName] = useState<string>('');
  const [birthDate, setBirthDate] = useState<Date | undefined>(undefined);
  const [province, setProvince] = useState<ProvinceDTO | null>(null);
  const [city, setCity] = useState<CityDTO | null>(null);
  const [address, setAddress] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  // Step 3
  const [logoImage, setLogoImage] = useState<string>('');
  const [logo, setLogo] = useState<File | null>(null);
  const [showcaseImage, setShowcaseImage] = useState<string>('');
  const [showcase, setShowcase] = useState<File | null>(null);
  const [businessLicense, setBusinessLicense] = useState<0 | 1>(0);
  const [businessLicenseImage, setBusinessLicenseImage] = useState<string>('');
  const [businessLicenseImageFile, setBusinessLicenseImageFile] = useState<File | null>(null);

  // Step 4
  const [signedContract, setSignedContract] = useState<0 | 1>(0);

  // Step 5
  const [domainPrefix, setDomainPrefix] = useState<string>('');
  const [domainStatus, setDomainStatus] = useState<DomainStatus>('idle');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const [activeStep, setActiveStep] = useState<StepType>('UserStatus');
  const [maxStepReached, setMaxStepReached] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const [timeLeft, setTimeLeft] = useState(600);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [isResendTimerActive, setIsResendTimerActive] = useState(false);

  const resetAllState = () => {
    // Step 1
    setMobile('');
    setNationalCode('');
    setOtp(['', '', '', '']);
    setUserStatusResult('none');

    // Step 2
    setName('');
    setSellerMobile('');
    setSellerFullName('');
    setFullName('');
    setRefererName('');
    setBirthDate(new Date());
    setProvince(null);
    setCity(null);
    setAddress('');
    setDescription('');

    // Step 3
    setLogoImage('');
    setLogo(null);
    setShowcaseImage('');
    setShowcase(null);
    setBusinessLicense(0);
    setBusinessLicenseImage('');
    setBusinessLicenseImageFile(null);

    // Step 4
    setSignedContract(0);

    // Step 5
    setDomainPrefix('');
    setDomainStatus('idle');
    setEmail('');
    setPassword('');

    // Global
    setIsFinished(false);

    // Navigation
    setActiveStep('UserStatus');
    setMaxStepReached(0);

    // Timers
    setTimeLeft(600);
    setIsTimerRunning(false);
    setResendTimer(30);
    setIsResendTimerActive(false);
  };

  const handleCloseDialog = () => {
    onClose();

    setTimeout(() => {
      resetAllState();
    }, 300);
  };

  const handleAuthError = () => {
    showNotification(t('auth_error_message'), 'error');

    setOtp(['', '', '', '']);
    setUserStatusResult('none');
    setName('');
    setSellerMobile('');
    setSellerFullName('');
    setFullName('');
    setRefererName('');
    setBirthDate(new Date());
    setProvince(null);
    setCity(null);
    setAddress('');
    setDescription('');
    setLogo(null);
    setShowcase(null);
    setBusinessLicense(0);
    setSignedContract(0);
    setDomainPrefix('');

    setActiveStep('UserStatus');
    setMaxStepReached(0);

    setIsTimerRunning(false);
    setTimeLeft(600);
    setIsResendTimerActive(false);
  };

  const stepsList = useMemo(
    () => [
      { key: 'UserStatus', label: 'احراز هویت' },
      { key: 'Information', label: 'اطلاعات فروشگاه' },
      { key: 'AdditionalInformation', label: 'اطلاعات تکمیلی' },
      { key: 'Contract', label: 'مشاهده قرارداد' },
      { key: 'Domain', label: 'انتخاب دامنه' },
    ],
    [],
  );

  const activeStepIndex = stepsList.findIndex((s) => s.key === activeStep);

  const startTimer = () => {
    if (!isTimerRunning) setIsTimerRunning(true);
  };
  const resetTimer = () => {
    setTimeLeft(600);
    setIsTimerRunning(true);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) setIsTimerRunning(false);
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const startResendTimer = () => {
    setResendTimer(30);
    setIsResendTimerActive(true);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResendTimerActive && resendTimer > 0) {
      interval = setInterval(() => setResendTimer((prev) => prev - 1), 1000);
    } else if (resendTimer === 0) setIsResendTimerActive(false);
    return () => clearInterval(interval);
  }, [isResendTimerActive, resendTimer]);

  const handleStepClick = (index: number) => {
    if (isFinished) return;

    if (index <= maxStepReached) {
      setActiveStep(stepsList[index].key as StepType);
    }
  };

  const handleNext = () => {
    const nextIndex = activeStepIndex + 1;
    if (nextIndex < stepsList.length) {
      setActiveStep(stepsList[nextIndex].key as StepType);
      if (nextIndex > maxStepReached) setMaxStepReached(nextIndex);
    }
  };

  const jumpToStep = (step: StepType) => {
    const targetIndex = stepsList.findIndex((s) => s.key === step);
    if (targetIndex !== -1) {
      if (targetIndex > maxStepReached) {
        setMaxStepReached(targetIndex);
      }
      setActiveStep(step);
    }
  };

  const showTimer = isTimerRunning;

  const registerData: RegisterData = {
    mobile,
    setMobile,
    nationalCode,
    setNationalCode,
    otp,
    setOtp,
    userStatusResult,
    setUserStatusResult,
    resendTimer,
    startResendTimer,
    // Step 2
    name,
    setName,
    sellerMobile,
    setSellerMobile,
    sellerFullName,
    setSellerFullName,
    fullName,
    setFullName,
    refererName,
    setRefererName,
    birthDate,
    setBirthDate,
    province,
    setProvince,
    city,
    setCity,
    address,
    setAddress,
    description,
    setDescription,
    // Step 3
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
    // Step 4
    signedContract,
    setSignedContract,
    // Step 5
    domainPrefix,
    setDomainPrefix,
    domainStatus,
    setDomainStatus,
    email,
    setEmail,
    password,
    setPassword,
    isFinished,
    setIsFinished,

    jumpToStep,
    handleAuthError,
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 'UserStatus':
        return (
          <UserStatusRegisterDialog
            handleNext={handleNext}
            startTimer={startTimer}
            resetMainTimer={resetTimer}
            data={registerData}
          />
        );
      case 'Information':
        return <InformationRegisterDialog handleNext={handleNext} data={registerData} />;
      case 'AdditionalInformation':
        return <AdditionalInformationRegisterDialog handleNext={handleNext} data={registerData} />;
      case 'Contract':
        return <ContractRegisterDialog handleNext={handleNext} data={registerData} />;
      case 'Domain':
        return <DomainRegisterDialog data={registerData} />;
      default:
        return null;
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleCloseDialog}
      fullWidth
      maxWidth={false}
      fullScreen={isMobile}
      slots={isMobile ? { transition: Slide } : undefined}
      slotProps={isMobile ? { transition: { direction: 'up' } } : undefined}
      sx={{ ...SX.dialog, ...(isMobile && SX.bottom_sheet_dialog) }}
    >
      <DialogContent sx={SX.dialog_content}>
        <Box sx={SX.inputs_container}>
          <Box
            sx={{
              width: '100%',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
              direction: 'rtl',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: headerTitleColor,
                  fontSize: { xs: '1rem', sm: '1.2rem' },
                  display: 'inline-block',
                  lineHeight: 1.2,
                  pb: 0.5,
                }}
              >
                {t('main_title')}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, height: '100%' }}>
              {showTimer && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    color: timerColor,
                    bgcolor: '#fafafa',
                    border: `1px solid ${lockedColor}`,
                    height: '24px',
                    px: 1,
                    borderRadius: '20px',
                  }}
                >
                  <AccessTimeFilledRoundedIcon sx={{ fontSize: 14 }} />
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '12px', pt: 0.2 }}
                  >
                    {formatTime(timeLeft)}
                  </Typography>
                </Box>
              )}
              {isLessThanLg && (
                <IconButton
                  onClick={handleCloseDialog}
                  size="small"
                  sx={{
                    color: 'text.secondary',
                    bgcolor: '#f5f5f5',
                    width: '32px',
                    height: '32px',
                    transition: 'all 0.3s ease',
                    '&:hover': { bgcolor: '#eee' },
                  }}
                >
                  <CloseIcon fontSize="small" sx={{ fontSize: '1rem' }} />
                </IconButton>
              )}
            </Box>
          </Box>

          <Box
            sx={{
              width: '100%',
              pb: 2.5,
              direction: 'rtl',
              borderRadius: '20px',
            }}
          >
            <Stepper
              alternativeLabel
              activeStep={activeStepIndex}
              connector={<ColorlibConnector />}
            >
              {stepsList.map((step, index) => {
                const isActive = index === activeStepIndex;
                const isAccessible = index <= maxStepReached;
                return (
                  <Step key={step.key} completed={isAccessible}>
                    <StepLabel
                      StepIconComponent={ColorlibStepIcon}
                      onClick={() => handleStepClick(index)}
                      sx={{
                        cursor: isAccessible ? 'pointer' : 'default',
                        '& .MuiStepLabel-label': {
                          mt: 1,
                          fontSize: { xs: '0.65rem', sm: '0.75rem' },
                          fontWeight: isActive ? 900 : 400,
                          color: isActive ? 'text.primary' : 'text.secondary',
                        },
                      }}
                    >
                      {step.label}
                    </StepLabel>
                  </Step>
                );
              })}
            </Stepper>
          </Box>

          {renderStepContent()}
        </Box>

        {!isLessThanLg && (
          <Box sx={SX.image_container}>
            <IconButton sx={SX.close_icon} onClick={handleCloseDialog}>
              <CloseIcon />
            </IconButton>
            <Image
              src={`/images/SignupImage.jpeg`}
              alt="register"
              width={400}
              height={600}
              style={{ objectFit: 'cover', height: '100%', width: '100%' }}
            />
            <Box sx={SX.image_fader} />
            <Box sx={SX.image_content}>
              <Typography sx={SX.image_content_title}>{t('zarhub')}</Typography>
              <Typography sx={SX.image_content_description}>{t('zarhub_description')}</Typography>
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default RegisterDialog;
