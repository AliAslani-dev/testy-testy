import RootLayout from './layout';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { Box, Typography, Button, Container } from '@mui/material';
import { getServerText } from '@/lib/i18n/getServerText';

function NotFoundContent() {
  const { t } = getServerText('notFound');

  return (
    <Box
      dir="rtl"
      sx={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        bgcolor: '#f2f3f6',
        px: 3,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            p: 5,
            borderRadius: 4,
            bgcolor: 'white',
            boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
          }}
        >
          <SearchOffIcon sx={{ fontSize: 80, color: '#d4af37' }} />

          <Typography variant="h4" sx={{ fontWeight: 800, color: '#2d2d2d' }}>
            {t('global_title')}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {t('global_description')}
          </Typography>

          <Button
            component="a"
            href="/"
            variant="contained"
            size="large"
            sx={{
              bgcolor: '#b8860b',
              color: 'white',
              px: 4,
              py: 1.5,
              borderRadius: '12px',
              fontWeight: 700,
              boxShadow: 0,
              '&:hover': {
                bgcolor: '#9a6e08',
                boxShadow: 0,
              },
            }}
          >
            {t('global_btn')}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default function GlobalNotFound() {
  return (
    <RootLayout>
      <NotFoundContent />
    </RootLayout>
  );
}