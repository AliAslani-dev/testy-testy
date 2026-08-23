

import { Box, Typography, Avatar, Divider, Button, Stack } from '@mui/material';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { tPD } from '@/utils';
import {
  infoCardStyles,
  avatarStyles,
  infoContentStyles,
  infoNameStyles,
  infoManagementStyles,
  infoDescriptionStyles,
  infoAddressStyles,
  infoDividerStyles,
  infoActionStackStyles,
  callSellerLabelStyles,
  callSellerPhoneStyles,
  followButtonStyles,
} from '../styles';

interface WholesalerInfoProps {
  provider: {
    bucketName: string;
    fullName: string;
    description: string;
    address: string;
    logo: string;
    sellerMobile: string;
    id: number;
  };
  onFollowClick: () => void;
  t: (key: string) => string;
}

export default function WholesalerInfo({ provider, onFollowClick, t }: WholesalerInfoProps) {
  return (
    <Box sx={infoCardStyles}>
      <Avatar src={provider.logo} sx={avatarStyles} />

      <Box sx={infoContentStyles}>
        <Typography variant="h3" sx={infoNameStyles}>
          {provider.bucketName}
        </Typography>
        <Typography variant="h5" sx={infoManagementStyles}>
          {t('management')}: {provider.fullName}
        </Typography>
        <Typography variant="body1" sx={infoDescriptionStyles}>
          {provider.description}
        </Typography>
        <Typography variant="body2" sx={infoAddressStyles}>
          📍 {provider.address}
        </Typography>
      </Box>

      <Divider orientation="vertical" flexItem sx={infoDividerStyles} />

      <Stack direction="column" alignItems="center" spacing={4} sx={infoActionStackStyles}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" sx={callSellerLabelStyles}>
            {t('call_serller')}
          </Typography>
          <Typography variant="h5" sx={callSellerPhoneStyles}>
            {tPD(provider.sellerMobile)}
          </Typography>
        </Box>
        <Button
          variant="contained"
          fullWidth
          startIcon={<PersonAddAlt1Icon sx={{ ml: 1, mr: 0 }} />}
          onClick={onFollowClick}
          sx={followButtonStyles}
        >
          {t('follow_for_buy')}
        </Button>
      </Stack>
    </Box>
  );
}