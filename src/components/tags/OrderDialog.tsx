'use client';

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';
import LaunchIcon from '@mui/icons-material/Launch';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';

interface OrderDialogProps {
  open: boolean;
  onClose: () => void;
  handleOpenZarplusRegisterDialog: () => void;
  wholesalerId: string | number;
}

export default function OrderDialog({
  open,
  onClose,
  handleOpenZarplusRegisterDialog,
  wholesalerId,
}: OrderDialogProps) {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const { lang } = useLang();
  const { t } = useText('tags', lang);

  const isRtl = lang === 'Fa';

  const features = [t('order_feature_1'), t('order_feature_2'), t('order_feature_3')];

  const handleLoginRedirect = () => {
    window.open('https://admin.zar.plus/', '_blank', 'noopener,noreferrer');
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      dir={isRtl ? 'rtl' : 'ltr'}
      PaperProps={{
        sx: {
          borderRadius: 4,

          maxWidth: '550px',

          width: {
            xs: '95%',
            sm: '100%',
          },

          margin: {
            xs: 1,
            sm: 4,
          },

          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        sx={{
          m: 0,

          p: {
            xs: 2,
            sm: 3,
          },

          fontWeight: 900,

          fontSize: {
            xs: '1.1rem',
            sm: '1.3rem',
          },

          color: '#0f172a',

          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',

          gap: 2,
        }}
      >
        {t('order_dialog_title')}

        <IconButton
          onClick={onClose}
          aria-label={t('close_dialog')}
          sx={{
            color: '#999',
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent
        data-wholesaler-id={wholesalerId}
        sx={{
          p: {
            xs: 2,
            sm: 3,
          },

          pt: '0 !important',
        }}
      >
        <Typography
          variant="body1"
          sx={{
            lineHeight: 1.8,

            color: '#334155',

            textAlign: 'justify',

            mb: 2.5,

            fontSize: {
              xs: '0.9rem',
              sm: '1rem',
            },
          }}
        >
          {t('order_dialog_intro_1')}{' '}
          <Box
            component="span"
            sx={{
              fontWeight: 900,
              color: '#A67C00',
            }}
          >
            {t('zarplus')}
          </Box>{' '}
          {t('order_dialog_intro_2')}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',

            gap: 1.5,

            mb: 3,
          }}
        >
          {features.map((feature, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',

                alignItems: 'flex-start',

                gap: 1.5,
              }}
            >
              <CheckCircleOutlineIcon
                sx={{
                  color: '#A67C00',

                  fontSize: '1.2rem',

                  mt: 0.3,
                }}
              />

              <Typography
                sx={{
                  color: '#0f172a',

                  fontWeight: 600,

                  fontSize: {
                    xs: '0.85rem',
                    sm: '0.95rem',
                  },

                  lineHeight: 1.6,
                }}
              >
                {feature}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            p: 2,

            borderRadius: '14px',

            background:
              'linear-gradient(180deg, rgba(166,124,0,0.06) 0%, rgba(255,255,255,0.78) 100%)',

            border: '1px dashed rgba(166,124,0,0.35)',

            display: 'flex',

            alignItems: 'flex-start',

            gap: 1.5,
          }}
        >
          <CardGiftcardIcon
            sx={{
              color: '#A67C00',
              mt: 0.5,
            }}
          />

          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 900,

                color: '#A67C00',

                mb: 0.5,
              }}
            >
              {t('order_free_month_title')}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: '#475569',

                lineHeight: 1.7,

                fontSize: '0.85rem',
              }}
            >
              {t('order_free_month_description')}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          p: {
            xs: 2,
            sm: 3,
          },

          pt: 0,
        }}
      >
        <Box
          sx={{
            display: 'flex',

            flexDirection: {
              xs: 'column',
              sm: 'row',
            },

            gap: 1.5,

            width: '100%',
          }}
        >
          <Button
            variant="contained"
            fullWidth
            size={isMobile ? 'medium' : 'large'}
            onClick={handleOpenZarplusRegisterDialog}
            sx={{
              bgcolor: '#A67C00',

              color: 'white',

              borderRadius: 3,

              fontWeight: 600,

              fontSize: {
                xs: '0.95rem',
                sm: '1.05rem',
              },

              boxShadow: '0 4px 14px rgba(166, 124, 0, 0.25)',

              '&:hover': {
                bgcolor: '#8c6800',

                boxShadow: '0 6px 20px rgba(166, 124, 0, 0.4)',
              },
            }}
          >
            {t('zarplus_register')}
          </Button>

          <Button
            variant="outlined"
            fullWidth
            size={isMobile ? 'medium' : 'large'}
            endIcon={
              <LaunchIcon
                sx={{
                  ...(isRtl && {
                    mr: 1,
                    ml: 0,
                    transform: 'scaleX(-1)',
                  }),
                }}
              />
            }
            onClick={handleLoginRedirect}
            sx={{
              color: '#A67C00',

              borderColor: '#A67C00',

              borderRadius: 3,

              fontWeight: 600,

              fontSize: {
                xs: '0.95rem',
                sm: '1.05rem',
              },

              borderWidth: 2,

              '&:hover': {
                borderColor: '#8c6800',

                bgcolor: 'rgba(166, 124, 0, 0.04)',

                borderWidth: 2,
              },
            }}
          >
            {t('zarplus_member')}
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
}
