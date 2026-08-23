'use client';

import Link from 'next/link';
import Image from 'next/image';
import useText from '@/hooks/useText';
import React, { useState } from 'react';
import { Close } from '@mui/icons-material';
import MenuIcon from '@mui/icons-material/Menu';
import PersonIcon from '@mui/icons-material/Person';
import { useNotification } from '@/hooks/useNotification';
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Typography,
  useMediaQuery,
  useTheme,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Divider,
} from '@mui/material';
import { useRegisterDialog } from '@/hooks/useRegisterDialog';
import RegisterDialog from '../register';
import { useLang } from '@/hooks/LanContext';
import { MAIN_COLOR } from '@/constants';

const itemSx = {
  color: 'text.primary',
  textDecoration: 'none',
  '&:visited': { color: 'text.primary' },
  '&:hover': {
    backgroundColor: 'action.hover',
    textDecoration: 'none',
  },
};

const Header: React.FC = () => {
  const theme = useTheme();
  const { lang } = useLang();
  const { t } = useText('navbar', lang);
  const { showNotification } = useNotification();
  const { openRegisterDialog, setOpenRegisterDialog } = useRegisterDialog();

  const isLessThanSm = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });
  const isLessThanMd = useMediaQuery(theme.breakpoints.down('md'), { noSsr: true });
  const isLessThanLg = useMediaQuery(theme.breakpoints.down('lg'), { noSsr: true });

  const [open, setOpen] = useState(false);

  const handleSignupClick = () => {
    setOpenRegisterDialog(true);
    // showNotification(t('register_information'), 'info');
  };

  return (
    <Box component="header" sx={{ width: '100%' }}>
      <RegisterDialog open={openRegisterDialog} onClose={() => setOpenRegisterDialog(false)} />
      {isLessThanLg ? (
        <>
          <AppBar
            position="fixed"
            sx={{
              backgroundColor: '#f2f3f6',
              color: 'black',
              boxShadow: 'none',
              width: '100%',
              zIndex: 1200,
              top: 0,
              left: 0,
              right: 0,
            }}
          >
            <Toolbar disableGutters component="nav" aria-label="ناوبری اصلی">
              <Box
                sx={{
                  width: '100%',
                  height: '64px',
                  minHeight: '64px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginInline: { xs: '8px', sm: '24px', md: '30px', lg: '8px' },
                  borderBottom: '1px solid rgb(177, 177, 177)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <IconButton
                    aria-label="باز کردن منو"
                    onClick={() => setOpen(true)}
                    sx={{ color: 'inherit' }}
                  >
                    <MenuIcon />
                  </IconButton>

                  <Link href="/" aria-label="صفحه اصلی زرهاب">
                    <Image
                      src="/logos/ZarHubFaIcon.png"
                      alt="لوگوی زرهاب"
                      width={84}
                      height={37}
                      style={{ marginRight: '4px', marginTop: '8px' }}
                      priority
                    />
                  </Link>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Button
                    component="a"
                    href="https://admin.zarhub.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: MAIN_COLOR,
                      padding: { xs: '6px 6px', sm: '6px 12px', md: '6px 12px', lg: '6px 12px' },
                      borderRadius: '8px',
                      textDecoration: 'none',
                    }}
                    aria-label="ورود به پنل مدیریت"
                  >
                    {!isLessThanSm && (
                      <PersonIcon sx={{ width: '22px', height: '22px' }} aria-hidden="true" />
                    )}
                    <Typography
                      component="span"
                      variant="caption"
                      sx={{ fontSize: '14px', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      {!isLessThanSm ? t('login_desktop') : t('login')}
                    </Typography>
                  </Button>

                  <Button
                    onClick={handleSignupClick}
                    sx={{
                      backgroundColor: MAIN_COLOR,
                      color: 'white',
                      padding: { xs: '6px 6px', sm: '6px 12px', md: '6px 12px', lg: '6px 12px' },
                      borderRadius: '8px',
                    }}
                    aria-label="ثبت بنکداری"
                  >
                    <Typography
                      component="span"
                      variant="caption"
                      marginInline="4px"
                      fontFamily="IranYekan"
                      sx={{ fontSize: '14px' }}
                    >
                      {!isLessThanSm ? t('signup_desktop') : t('signup')}
                    </Typography>
                  </Button>
                </Box>
              </Box>
            </Toolbar>
          </AppBar>

          <Toolbar />

          <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
            <Box sx={{ minWidth: 320 }} role="presentation" onKeyDown={() => setOpen(false)}>
              <List aria-label="منوی دسترسی‌ها">
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginInline: '16px',
                  }}
                >
                  <Typography fontFamily="IranYekan">{t('access')}</Typography>
                  <IconButton aria-label="بستن منو" onClick={() => setOpen(false)}>
                    <Close />
                  </IconButton>
                </Box>

                <Divider />

                <Link href="/" passHref legacyBehavior>
                  <ListItem component="a" sx={itemSx} onClick={() => setOpen(false)}>
                    <ListItemText primary={t('main')} sx={{ textAlign: 'right' }} />
                  </ListItem>
                </Link>

                <Link href="/stores" passHref legacyBehavior>
                  <ListItem component="a" sx={itemSx} onClick={() => setOpen(false)}>
                    <ListItemText primary={t('stores')} sx={{ textAlign: 'right' }} />
                  </ListItem>
                </Link>

                <Link href="/tags" passHref legacyBehavior>
                  <ListItem component="a" sx={itemSx} onClick={() => setOpen(false)}>
                    <ListItemText primary={t('tags')} sx={{ textAlign: 'right' }} />
                  </ListItem>
                </Link>

                <Link href="/wholesalers" passHref legacyBehavior>
                  <ListItem component="a" sx={itemSx} onClick={() => setOpen(false)}>
                    <ListItemText primary={t('wholesalers')} sx={{ textAlign: 'right' }} />
                  </ListItem>
                </Link>

                <Link href="/galleries" passHref legacyBehavior>
                  <ListItem component="a" sx={itemSx} onClick={() => setOpen(false)}>
                    <ListItemText primary={t('galleries')} sx={{ textAlign: 'right' }} />
                  </ListItem>
                </Link>

                <Link href="/how" passHref legacyBehavior>
                  <ListItem component="a" sx={itemSx} onClick={() => setOpen(false)}>
                    <ListItemText primary={t('how_works')} sx={{ textAlign: 'right' }} />
                  </ListItem>
                </Link>
              </List>
            </Box>
          </Drawer>
        </>
      ) : (
        <AppBar
          position="fixed"
          sx={{
            backgroundColor: '#f2f3f6',
            color: 'black',
            boxShadow: 'none',
            alignItems: 'center',
            paddingTop: '20px',
          }}
        >
          <Toolbar
            component="nav"
            aria-label="ناوبری اصلی"
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0',
              width: '1200px',
              borderBottom: '1px solid rgb(177, 177, 177)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Link
                href="/"
                aria-label="صفحه اصلی زرهاب"
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Image
                  src="/logos/ZarHubFaIcon.png"
                  alt="لوگوی زرهاب"
                  width={110}
                  height={47}
                  style={{ marginLeft: '16px' }}
                  priority
                />
              </Link>

              <Link
                href="/"
                style={{ textDecoration: 'none', color: 'inherit', marginInline: '16px' }}
              >
                <Typography
                  component="span"
                  fontFamily="IranYekan"
                  variant="body1"
                  sx={{
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      color: MAIN_COLOR,
                    },
                  }}
                >
                  {t('main')}
                </Typography>
              </Link>

              <Link
                href="/stores"
                style={{ textDecoration: 'none', color: 'inherit', marginInline: '16px' }}
              >
                <Typography
                  component="span"
                  fontFamily="IranYekan"
                  variant="body1"
                  sx={{
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      color: MAIN_COLOR,
                    },
                  }}
                >
                  {t('stores')}
                </Typography>
              </Link>

              <Link
                href="/tags"
                style={{ textDecoration: 'none', color: 'inherit', marginInline: '16px' }}
              >
                <Typography
                  component="span"
                  fontFamily="IranYekan"
                  variant="body1"
                  sx={{
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      color: MAIN_COLOR,
                    },
                  }}
                >
                  {t('tags')}
                </Typography>
              </Link>

              <Link
                href="/wholesalers"
                style={{ textDecoration: 'none', color: 'inherit', marginInline: '16px' }}
              >
                <Typography
                  component="span"
                  fontFamily="IranYekan"
                  variant="body1"
                  sx={{
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      color: MAIN_COLOR,
                    },
                  }}
                >
                  {t('wholesalers')}
                </Typography>
              </Link>

              <Link
                href="/galleries"
                style={{ textDecoration: 'none', color: 'inherit', marginInline: '16px' }}
              >
                <Typography
                  component="span"
                  fontFamily="IranYekan"
                  variant="body1"
                  sx={{
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      color: MAIN_COLOR,
                    },
                  }}
                >
                  {t('galleries')}
                </Typography>
              </Link>

              <Link
                href="/how"
                style={{ textDecoration: 'none', color: 'inherit', marginInline: '16px' }}
              >
                <Typography
                  component="span"
                  fontFamily="IranYekan"
                  variant="body1"
                  sx={{
                    transition: 'color 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      color: MAIN_COLOR,
                    },
                  }}
                >
                  {t('how_works')}
                </Typography>
              </Link>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              <Button
                component="a"
                href="https://admin.zarhub.net"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: MAIN_COLOR,
                  padding: '6px 12px',
                  borderRadius: '8px',
                  marginInline: '16px',
                  textDecoration: 'none',
                }}
                aria-label="ورود به پنل مدیریت"
              >
                <PersonIcon sx={{ width: '22px', height: '22px' }} aria-hidden="true" />
                <Typography
                  component="span"
                  variant="caption"
                  sx={{ fontSize: '14px', fontWeight: 700, textDecoration: 'underline' }}
                >
                  {t('login_desktop')}
                </Typography>
              </Button>

              <Button
                onClick={handleSignupClick}
                sx={{
                  backgroundColor: MAIN_COLOR,
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '8px',
                }}
                aria-label="ثبت فروشگاه"
              >
                <Typography
                  component="span"
                  variant="caption"
                  marginInline="4px"
                  fontFamily="IranYekan"
                  sx={{ fontSize: '14px' }}
                >
                  {t('signup_desktop')}
                </Typography>
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
      )}
    </Box>
  );
};

export default Header;
